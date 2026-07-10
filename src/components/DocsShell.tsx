"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlignJustify,
  LayoutGrid,
  MapPin,
  BoxSelect,
  Square,
  Ruler,
  Code2,
} from "lucide-react";
import React from "react";

const modules = [
  { id: "flexbox",  label: "Flexbox",          Icon: AlignJustify, num: "01" },
  { id: "grid",     label: "CSS Grid",          Icon: LayoutGrid,   num: "02" },
  { id: "position", label: "Positioning",       Icon: MapPin,       num: "03" },
  { id: "boxmodel", label: "Box Model",         Icon: BoxSelect,    num: "04" },
  { id: "border",   label: "Borders & Radius",  Icon: Square,       num: "05" },
  { id: "units",    label: "Responsive Units",  Icon: Ruler,        num: "06" },
  { id: "sandbox",  label: "Live Sandbox",      Icon: Code2,        num: "07" },
];

interface DocsShellProps {
  children: React.ReactNode;
}

export default function DocsShell({ children }: DocsShellProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  if (isHome) return <>{children}</>;

  const activeModule = modules.find((m) => pathname.startsWith(`/${m.id}`));

  return (
    <>

      <div style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        overflow: "hidden",
        background: "var(--bg)",
      }}>
        {/* ── Topbar ── */}
        <header style={{
          height: "var(--topbar-h)",
          minHeight: "var(--topbar-h)",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          gap: "16px",
          background: "var(--surface)",
          zIndex: 50,
          flexShrink: 0,
        }}>
          <Link href="/" style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none",
            color: "var(--text-1)",
            fontWeight: 700,
            fontSize: "0.9rem",
            letterSpacing: "-0.02em",
            flexShrink: 0,
          }}>
            CSS Mastery
          </Link>

          <span style={{ width: "1px", height: "18px", background: "var(--border-2)", flexShrink: 0 }} />

          {activeModule && (
            <span style={{ fontSize: "0.82rem", color: "var(--text-2)", display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ color: "var(--text-3)" }}>Docs</span>
              <span style={{ color: "var(--text-3)" }}>/</span>
              <activeModule.Icon size={13} style={{ color: "var(--accent)" }} />
              <span style={{ color: "var(--text-1)", fontWeight: 500 }}>{activeModule.label}</span>
            </span>
          )}

          <span style={{ flex: 1 }} />

          <span style={{
            fontSize: "0.7rem",
            padding: "3px 9px",
            borderRadius: "999px",
            border: "1px solid var(--border-2)",
            color: "var(--text-3)",
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.04em",
          }}>
            Interactive
          </span>
        </header>

        {/* ── Body: Nav + Content ── */}
        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
          {/* Left Nav Sidebar */}
          <nav style={{
            width: "var(--nav-w)",
            minWidth: "var(--nav-w)",
            borderRight: "1px solid var(--border)",
            background: "var(--surface)",
            overflowY: "auto",
            padding: "16px 12px",
            display: "flex",
            flexDirection: "column",
            gap: "2px",
            flexShrink: 0,
          }}>
            <p style={{
              fontSize: "0.65rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--text-3)",
              padding: "4px 8px",
              marginBottom: "6px",
              margin: "0 0 8px 0",
            }}>
              Modules
            </p>

            {modules.map(({ id, label, Icon, num }) => {
              const active = pathname.startsWith(`/${id}`);
              return (
                <Link
                  key={id}
                  href={`/${id}`}
                  className={`nav-link${active ? " active" : ""}`}
                >
                  <Icon
                    size={14}
                    style={{ color: active ? "var(--accent)" : "var(--text-3)", flexShrink: 0 }}
                  />
                  <span style={{ flex: 1 }}>{label}</span>
                  <span style={{
                    fontSize: "0.65rem",
                    fontFamily: "var(--font-mono)",
                    color: "var(--text-3)",
                  }}>
                    {num}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Main Content */}
          <main style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
