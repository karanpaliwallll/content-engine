#!/usr/bin/env node
// Generate an infographic image from a prompt file, with any supported image model.
// Model-agnostic: works from any agent that can run a shell command.
//
//   node imagegen.mjs --prompt-file <file> --out <png> [--aspect 16:9] [--provider gemini|openai]
//                     [--model <id>] [--transparent]
//
// Keys come from the environment, or from a .env file next to the prompt, in the deck folder,
// in the current folder or in the skill folder (all git-ignored):
//   GEMINI_API_KEY (or GOOGLE_API_KEY)   → Gemini image models
//   OPENAI_API_KEY                       → OpenAI GPT Image models
// Optional: CE_IMAGE_PROVIDER, CE_IMAGE_MODEL.
// Writes <out> and <out>.json (provider, model, prompt file, date). Never prints a key.
// Exit codes: 0 ok, 1 bad usage or API error, 3 no key available.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const SKILL = path.resolve(here, '..');

const DEFAULT_MODEL = { gemini: 'gemini-3-pro-image', openai: 'gpt-image-2' };
// OpenAI sizes per aspect (width and height divisible by 16).
const OPENAI_SIZE = {
  '16:9': '1536x864', '3:2': '1536x1024', '4:3': '1536x1152', '1:1': '1024x1024',
  '3:4': '1152x1536', '2:3': '1024x1536', '9:16': '864x1536',
};

function args(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const key = a.slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) out[key] = true;
    else { out[key] = next; i++; }
  }
  return out;
}

function loadEnv(dirs) {
  for (const dir of dirs) {
    const file = path.join(dir, '.env');
    if (!fs.existsSync(file)) continue;
    for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
      if (!m || process.env[m[1]]) continue;
      process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
    }
  }
}

async function gemini({ prompt, model, aspect }) {
  const key = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  const imageConfig = { aspectRatio: aspect };
  if (!/2\.5-flash-image/.test(model)) imageConfig.imageSize = '2K';
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseModalities: ['IMAGE'], imageConfig },
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Gemini ${res.status}: ${body?.error?.message || 'request failed'}`);
  const parts = body?.candidates?.[0]?.content?.parts || [];
  const img = parts.find((p) => p.inlineData?.data || p.inline_data?.data);
  if (!img) {
    const text = parts.map((p) => p.text).filter(Boolean).join(' ').slice(0, 300);
    throw new Error(`Gemini returned no image. ${text || body?.promptFeedback?.blockReason || ''}`);
  }
  return Buffer.from((img.inlineData || img.inline_data).data, 'base64');
}

async function openai({ prompt, model, aspect, transparent }) {
  const size = OPENAI_SIZE[aspect];
  if (!size) throw new Error(`No OpenAI size for aspect ${aspect}. Use one of: ${Object.keys(OPENAI_SIZE).join(', ')}`);
  const payload = { model, prompt, n: 1, size, output_format: 'png' };
  if (transparent) payload.background = 'transparent';
  const res = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${body?.error?.message || 'request failed'}`);
  const b64 = body?.data?.[0]?.b64_json;
  if (!b64) throw new Error('OpenAI returned no image.');
  return Buffer.from(b64, 'base64');
}

async function main() {
  const a = args(process.argv.slice(2));
  if (!a['prompt-file'] || !a.out) {
    console.error('Usage: node imagegen.mjs --prompt-file <file> --out <png> [--aspect 16:9] [--provider gemini|openai] [--model <id>] [--transparent]');
    process.exit(1);
  }
  const promptFile = path.resolve(a['prompt-file']);
  const out = path.resolve(a.out);
  const prompt = fs.readFileSync(promptFile, 'utf8').trim();
  const aspect = a.aspect || '16:9';

  loadEnv([path.dirname(promptFile), path.dirname(out), path.resolve(path.dirname(out), '..'),
    path.resolve(path.dirname(out), '../..'), process.cwd(), SKILL]);

  const has = {
    gemini: Boolean(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY),
    openai: Boolean(process.env.OPENAI_API_KEY),
  };
  const provider = a.provider || process.env.CE_IMAGE_PROVIDER || (has.gemini ? 'gemini' : has.openai ? 'openai' : null);
  if (!provider || !has[provider]) {
    console.error([
      provider ? `No API key for ${provider}.` : 'No image-model API key found.',
      `Add GEMINI_API_KEY or OPENAI_API_KEY to ${path.join(SKILL, '.env')} (git-ignored),`,
      'or use your agent\'s own image tool with this prompt file,',
      `or run the prompt in any image generator and save the result to ${out}.`,
    ].join('\n'));
    process.exit(3);
  }
  const model = a.model || process.env.CE_IMAGE_MODEL || DEFAULT_MODEL[provider];

  const started = Date.now();
  const png = provider === 'gemini'
    ? await gemini({ prompt, model, aspect })
    : await openai({ prompt, model, aspect, transparent: Boolean(a.transparent) });

  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, png);
  const record = {
    provider, model, aspect,
    prompt_file: path.relative(path.dirname(out), promptFile).replace(/\\/g, '/'),
    created: new Date().toISOString(),
    seconds: Math.round((Date.now() - started) / 1000),
  };
  fs.writeFileSync(`${out}.json`, JSON.stringify(record, null, 2) + '\n');
  console.log(JSON.stringify({ ok: true, out, ...record }, null, 2));
}

main().catch((err) => { console.error(err.message); process.exit(1); });
