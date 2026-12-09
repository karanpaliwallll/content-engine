import Link from "next/link";
import { engineStatus } from "@/lib/engine";
import SideNav from "./side-nav";
import "./studio.css";

export default async function StudioLayout({ children }: LayoutProps<"/studio">) {
  const engine = await engineStatus();

  return (
    <div className="shell">
      <aside className="side">
        <div className="side-top">
          <Link href="/" className="brand">
            <span className="dot" /> content_engine
          </Link>
        </div>
        <SideNav />
        <div className="side-foot">
          <p className="label">Engine</p>
          <div className="engine-line" style={{ marginTop: 8 }}>
            <span className={engine.ready ? "dot" : "dot dot--off"} />
            {engine.agent}
            {engine.version ? ` ${engine.version}` : ""}
          </div>
          <p>{engine.ready ? "Signed in, ready" : engine.installed ? "Not signed in" : "Not found"}</p>
        </div>
      </aside>
      <div className="main">{children}</div>
    </div>
  );
}
