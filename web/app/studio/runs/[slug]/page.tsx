import { notFound } from "next/navigation";
import { loadRun } from "@/lib/runs";
import Topbar from "../../topbar";
import RunLive from "./run-live";
import "./run.css";

export const dynamic = "force-dynamic";

export default async function RunPage({ params }: PageProps<"/studio/runs/[slug]">) {
  const { slug } = await params;
  const run = await loadRun(slug);
  if (!run) notFound();

  return (
    <>
      <Topbar trail={[{ label: "runs" }, { label: slug }]} />
      <div className="page">
        <div className="page-head">
          <div>
            <p className="label">
              <b>■</b> new deck
            </p>
            <h1>{run.title}</h1>
            <p>The engine works through the skill and stops whenever it needs your call.</p>
          </div>
        </div>
        <RunLive slug={slug} />
      </div>
    </>
  );
}
