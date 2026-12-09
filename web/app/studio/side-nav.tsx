"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

const ITEMS = [
  { href: "/studio", label: "Decks", key: "D" },
  { href: "/studio/new", label: "New deck", key: "N" },
  { href: "/studio/settings", label: "Settings", key: "S" },
];

export default function SideNav() {
  const path = usePathname();
  const router = useRouter();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      const item = ITEMS.find((i) => i.key.toLowerCase() === e.key.toLowerCase());
      if (item) router.push(item.href);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <nav className="side-nav">
      {ITEMS.map((item) => {
        const active =
          item.href === "/studio" ? path === "/studio" || path.startsWith("/studio/decks") : path.startsWith(item.href);
        return (
          <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}>
            {item.label}
            <kbd>{item.key}</kbd>
          </Link>
        );
      })}
    </nav>
  );
}
