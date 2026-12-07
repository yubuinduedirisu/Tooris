"use client";
import { useState } from "react";
import Link from "next/link";

const PAGES: { href: string; group: string }[] = [
  { href: "/about", group: "Public" },
  { href: "/admin/add-school", group: "Management" },
  { href: "/admin", group: "Dashboards" },
  { href: "/admin/pre-registration", group: "Auth & Onboarding" },
  { href: "/admin/security", group: "Management" },
  { href: "/analytics", group: "Features" },
  { href: "/assignments", group: "School Core" },
  { href: "/audit", group: "Management" },
  { href: "/business", group: "Public" },
  { href: "/chat", group: "Features" },
  { href: "/co-pilot", group: "Features" },
  { href: "/compliance", group: "Management" },
  { href: "/consent", group: "Features" },
  { href: "/contact", group: "Features" },
  { href: "/courses/[id]", group: "School Core" },
  { href: "/courses", group: "School Core" },
  { href: "/create-institution", group: "Auth & Onboarding" },
  { href: "/dashboard/admin", group: "Dashboards" },
  { href: "/dashboard", group: "Dashboards" },
  { href: "/dashboard/parent", group: "Dashboards" },
  { href: "/dashboard/student", group: "Dashboards" },
  { href: "/dashboard/teacher", group: "Dashboards" },
  { href: "/enter", group: "Features" },
  { href: "/entry", group: "Public" },
  { href: "/face-one", group: "Auth & Onboarding" },
  { href: "/face-three", group: "Auth & Onboarding" },
  { href: "/face-two", group: "Auth & Onboarding" },
  { href: "/features", group: "Features" },
  { href: "/first-board", group: "Features" },
  { href: "/gateway", group: "Features" },
  { href: "/group-voice", group: "Features" },
  { href: "/guardian", group: "Features" },
  { href: "/higher", group: "Features" },
  { href: "/institution", group: "Management" },
  { href: "/institutions", group: "Management" },
  { href: "/landing", group: "Public" },
  { href: "/languages", group: "Features" },
  { href: "/launch", group: "Public" },
  { href: "/library", group: "School Core" },
  { href: "/login", group: "Auth & Onboarding" },
  { href: "/login/pre-registration", group: "Auth & Onboarding" },
  { href: "/manage-roles", group: "Management" },
  { href: "/marketplace", group: "Features" },
  { href: "/my-courses", group: "School Core" },
  { href: "/offline", group: "Features" },
  { href: "/orders", group: "Management" },
  { href: "/owner-login", group: "Auth & Onboarding" },
  { href: "/owner", group: "Management" },
  { href: "/", group: "Public" },
  { href: "/parent-alerts", group: "Features" },
  { href: "/parent", group: "Features" },
  { href: "/payments", group: "Features" },
  { href: "/profile", group: "Features" },
  { href: "/quiz", group: "School Core" },
  { href: "/register/existing", group: "Auth & Onboarding" },
  { href: "/register/new", group: "Auth & Onboarding" },
  { href: "/register", group: "Auth & Onboarding" },
  { href: "/request-role", group: "Management" },
  { href: "/role", group: "Features" },
  { href: "/school", group: "Features" },
  { href: "/services", group: "Public" },
  { href: "/settings", group: "Features" },
  { href: "/staff", group: "School Core" },
  { href: "/student", group: "School Core" },
  { href: "/super", group: "Management" },
  { href: "/teacher", group: "School Core" },
  { href: "/vendor", group: "Management" },
  { href: "/voice", group: "Features" },
];

export default function AllFeatures() {
  const [q, setQ] = useState("");
  const filtered = PAGES.filter((p: any) => p.href.toLowerCase().includes(q.toLowerCase()) || p.group.toLowerCase().includes(q.toLowerCase()));
  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: 20 }}>
      <h1>All Features - {PAGES.length} Pages Verified</h1>
      <p>Stage 1 Audit: 68 pages, 111 APIs. APIs not listed - pages only. No /help.</p>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pages..." style={{ width: "100%", padding: 12, margin: "16px 0", fontSize: 16 }} />
      <div style={{ display: "grid", gap: 10 }}>
        {filtered.map((p: any) => (
          <Link key={p.href} href={p.href} data-n={p.href} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>{p.href} - {p.group}</Link>
        ))}
      </div>
      {filtered.length === 0 && <p>No pages found for {q}</p>}
    </main>
  );
}