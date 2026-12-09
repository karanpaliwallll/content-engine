import Link from "next/link";

export default function Topbar({
  trail,
  action,
}: {
  trail: { label: string; href?: string }[];
  action?: React.ReactNode;
}) {
  return (
    <div className="topbar">
      <div className="crumbs">
        <Link href="/studio">studio</Link>
        {trail.map((t) => (
          <span key={t.label} style={{ color: "inherit" }}>
            {" / "}
            {t.href ? <Link href={t.href}>{t.label}</Link> : <span>{t.label}</span>}
          </span>
        ))}
      </div>
      {action}
    </div>
  );
}
