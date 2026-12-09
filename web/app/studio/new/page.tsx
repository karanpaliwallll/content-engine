import { promises as fs } from "node:fs";
import path from "node:path";
import { SKILL_DIR } from "@/lib/decks";
import { engineStatus } from "@/lib/engine";
import Topbar from "../topbar";
import NewDeck from "./new-deck";
import "./new.css";

export const dynamic = "force-dynamic";

async function ownerName() {
  try {
    const p = JSON.parse(await fs.readFile(path.join(SKILL_DIR, "state", "profile.json"), "utf8"));
    const name = p.owner ?? p.name;
    return typeof name === "string" ? name : undefined;
  } catch {
    return undefined;
  }
}

export default async function NewDeckPage() {
  const engine = await engineStatus();
  return (
    <>
      <Topbar trail={[{ label: "new deck" }]} />
      <div className="page">
        <div className="page-head">
          <div>
            <p className="label">
              <b>■</b> step 01 of 05
            </p>
            <h1>What are we posting about?</h1>
            <p>Give the engine what you already have. It only asks for what&apos;s missing.</p>
          </div>
        </div>
        <NewDeck owner={await ownerName()} engineReady={engine.ready} engineNote={engine.note} />
      </div>
    </>
  );
}
