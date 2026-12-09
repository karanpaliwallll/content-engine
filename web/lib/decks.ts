import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";

/** Repo root: the folder that holds decks/ and skill/. Override with CONTENT_ENGINE_ROOT. */
export const ROOT = process.env.CONTENT_ENGINE_ROOT
  ? path.resolve(process.env.CONTENT_ENGINE_ROOT)
  : path.resolve(process.cwd(), "..");

export const DECKS_DIR = path.join(ROOT, "decks");
export const SKILL_DIR = path.join(ROOT, "skill");

export type Variant = {
  /** Design direction name, e.g. "Architect Monograph". */
  name: string;
  /** Sub-folder inside the deck folder, "" for the deck root. */
  folder: string;
  display?: string;
  text?: string;
  palette: string[];
  /** Named colours for showing the deck in its own look. */
  colors: { ground: string; ink: string; accent: string; dark: boolean };
  signature?: string;
  /** File paths relative to the deck folder. */
  pages: string[];
  pdf?: string;
};

export type Deck = {
  slug: string;
  title: string;
  /** 1 = real project, 2 = idea / explainer. */
  kind: "project" | "explainer";
  label?: string;
  /** The cover's subtitle line. */
  subtitle?: string;
  variants: Variant[];
  caption?: string;
  outline?: string;
  sources: string[];
  updatedAt: number;
};

type RawDirection = {
  name?: string;
  folder?: string;
  display?: string;
  text?: string;
  palette?: Record<string, string> | string[];
  signature?: string;
};

type RawSpec = {
  slug?: string;
  case?: number;
  label?: string;
  direction?: RawDirection;
  directions?: RawDirection[];
  pages?: { slots?: { title?: string; subtitle?: string } }[];
  sources?: string[];
};

const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/i;

async function exists(p: string) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function readText(p: string) {
  try {
    return await fs.readFile(p, "utf8");
  } catch {
    return undefined;
  }
}

async function listPages(dir: string, prefix: string) {
  try {
    const files = await fs.readdir(path.join(dir, "pages"));
    return files
      .filter((f) => /^page-\d+\.(png|jpe?g|webp)$/i.test(f))
      .sort()
      .map((f) => path.posix.join(prefix, "pages", f));
  } catch {
    return [];
  }
}

function paletteOf(p: RawDirection["palette"]): string[] {
  if (!p) return [];
  const colors = (Array.isArray(p) ? p : Object.values(p)).filter((c) => /^#[0-9a-f]{3,8}$/i.test(c));
  return [...new Set(colors.map((c) => c.toLowerCase()))];
}

const HEX = /^#[0-9a-f]{3,8}$/i;

function luminance(hex: string) {
  let h = hex.replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function colorsOf(p: RawDirection["palette"]): Variant["colors"] {
  const named: Record<string, string> = p && !Array.isArray(p) ? p : {};
  const list = paletteOf(p);
  const pick = (...keys: string[]) => keys.map((k) => named[k]).find((c) => c && HEX.test(c));
  const ground = pick("ground", "paper", "background", "bg") ?? list[0] ?? "#141414";
  const dark = luminance(ground) < 0.2;
  const ink = pick("ink", "text", "fg") ?? (dark ? "#fafafa" : "#111111");
  const accent = pick("accent") ?? ink;
  return { ground, ink, accent, dark };
}

function titleOf(spec: RawSpec, slug: string) {
  const raw = spec.pages?.[0]?.slots?.title;
  const t = (raw ?? slug.replace(/-/g, " ")).replace(/\s*\/\s*/g, " ").replace(/\.$/, "").trim();
  // Sentence-ish: keep the author's casing unless it is all caps or all lowercase.
  if (t === t.toUpperCase() || t === t.toLowerCase()) {
    return t.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  }
  return t;
}

async function variantOf(deckDir: string, d: RawDirection, folder: string): Promise<Variant> {
  const dir = path.join(deckDir, folder);
  const pdf = (await exists(path.join(dir, "deck.pdf"))) ? path.posix.join(folder, "deck.pdf") : undefined;
  return {
    name: d.name ?? "Untitled direction",
    folder,
    display: d.display,
    text: d.text,
    palette: paletteOf(d.palette),
    colors: colorsOf(d.palette),
    signature: d.signature,
    pages: await listPages(dir, folder),
    pdf,
  };
}

async function readDeck(slug: string): Promise<Deck | null> {
  if (!SLUG_RE.test(slug) || slug.startsWith("_")) return null;
  const deckDir = path.join(DECKS_DIR, slug);
  const specText = await readText(path.join(deckDir, "spec.json"));
  if (!specText) return null;

  let spec: RawSpec;
  try {
    spec = JSON.parse(specText);
  } catch {
    return null;
  }

  const raw = spec.directions?.length ? spec.directions : [spec.direction ?? {}];
  const variants = (
    await Promise.all(raw.map((d) => variantOf(deckDir, d, spec.directions?.length ? (d.folder ?? "") : "")))
  ).filter((v) => v.pages.length > 0);
  if (variants.length === 0) return null;

  const stat = await fs.stat(path.join(deckDir, variants[0].pages[0]));

  return {
    slug,
    title: titleOf(spec, slug),
    kind: spec.case === 1 ? "project" : "explainer",
    label: spec.label,
    subtitle: spec.pages?.[0]?.slots?.subtitle,
    variants,
    caption: await readText(path.join(deckDir, "caption.md")),
    outline: await readText(path.join(deckDir, "outline.md")),
    sources: (spec.sources ?? []).filter((s) => /^https?:\/\//.test(s)),
    updatedAt: stat.mtimeMs,
  };
}

export async function listDecks(): Promise<Deck[]> {
  let names: string[] = [];
  try {
    const entries = await fs.readdir(DECKS_DIR, { withFileTypes: true });
    names = entries.filter((e) => e.isDirectory()).map((e) => e.name);
  } catch {
    return [];
  }
  const decks = await Promise.all(names.map(readDeck));
  return decks.filter((d): d is Deck => d !== null).sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function getDeck(slug: string) {
  return readDeck(slug);
}

/** Absolute path of a file inside a deck folder, or null if it escapes the folder or is not a servable type. */
export function deckFilePath(slug: string, parts: string[]) {
  if (!SLUG_RE.test(slug) || slug.startsWith("_")) return null;
  const deckDir = path.join(DECKS_DIR, slug);
  const full = path.resolve(deckDir, ...parts);
  if (!full.startsWith(deckDir + path.sep)) return null;
  if (!/\.(png|jpe?g|webp|svg|pdf)$/i.test(full)) return null;
  return full;
}

export function fileUrl(slug: string, rel: string) {
  return `/api/decks/${slug}/file/${rel.split("/").map(encodeURIComponent).join("/")}`;
}
