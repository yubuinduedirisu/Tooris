"use client";
import Link from "next/link";
import { useState } from "react";
const LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/all-features" },
  { label: "Services", href: "/services" },
  { label: "Launch", href: "/launch" },
  { label: "Login", href: "/login" },
  { label: "Register", href: "/register" },
  { label: "Dashboard", href: "/dashboard" },
];
export default function MainNav() {
  const [open, setOpen] = useState(false);
  return (
    <header style={{ borderBottom: "1px solid #ddd", padding: "12px 16px", position: "sticky", top: 0, background: "#fff", zIndex: 50 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 1100, margin: "0 auto" }}>
        <Link href="/" style={{ fontWeight: 800, fontSize: 20 }}>TOORIS</Link>
        <nav style={{ display: "flex", gap: 16 }}>
          {LINKS.map(l => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <button onClick={() => setOpen(!open)} style={{ fontSize: 22 }}>☰</button>
      </div>
      {open && (
        <nav style={{ display: "flex", flexDirection: "column", gap: 12, padding: "12px 0" }}>
          {LINKS.map(l => <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
