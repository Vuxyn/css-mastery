"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  AlignJustify,
  LayoutGrid,
  MapPin,
  BoxSelect,
  Square,
  Ruler,
  Code2,
  ArrowRight,
} from "lucide-react";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );
}

const modules = [
  {
    id: "flexbox",
    num: "01",
    title: "Flexbox",
    description: "Align and distribute items along a single axis with powerful flex properties.",
    Icon: AlignJustify,
    color: "#6366f1",
  },
  {
    id: "grid",
    num: "02",
    title: "CSS Grid",
    description: "Build two-dimensional layouts with rows, columns, and named areas.",
    Icon: LayoutGrid,
    color: "#ec4899",
  },
  {
    id: "position",
    num: "03",
    title: "Positioning",
    description: "Place elements with static, relative, absolute, fixed, and sticky.",
    Icon: MapPin,
    color: "#14b8a6",
  },
  {
    id: "boxmodel",
    num: "04",
    title: "Box Model",
    description: "Visualize how margin, border, and padding wrap every element.",
    Icon: BoxSelect,
    color: "#f59e0b",
  },
  {
    id: "border",
    num: "05",
    title: "Borders & Radius",
    description: "Control border style, width, color, and border-radius per corner.",
    Icon: Square,
    color: "#ef4444",
  },
  {
    id: "units",
    num: "06",
    title: "Responsive Units",
    description: "Compare px, rem, em, %, vw, and vh units side by side.",
    Icon: Ruler,
    color: "#8b5cf6",
  },
];

export default function HomePage() {
  const mainRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!mainRef.current) return;
    const rect = mainRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mainRef.current.style.setProperty("--mouse-x", `${x}px`);
    mainRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--card-mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--card-mouse-y", `${y}px`);
  };

  return (
    <div
      ref={mainRef}
      onMouseMove={handleMouseMove}
      style={{
        minHeight: "100vh",
        background: "#09090b",
        color: "var(--text-1)",
        fontFamily: "var(--font-sans)",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* CSS Keyframes & Global Animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Grid Pattern Background */
        .grid-background {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
          background-size: 50px 50px;
          background-position: center;
        }

        /* Mouse spotlight effect overlay */
        .spotlight-overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          background: radial-gradient(
            550px circle at var(--mouse-x, 0px) var(--mouse-y, 0px),
            rgba(99, 102, 241, 0.07),
            transparent 80%
          );
        }

        .shimmer-text {
          background: linear-gradient(90deg, #6366f1 0%, #a855f7 25%, #c4b5fd 50%, #a855f7 75%, #6366f1 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3.5s linear infinite;
        }

        .logo-container:hover .logo-inner {
          transform: rotate(90deg);
        }
        .logo-inner {
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .module-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 16px;
          width: 100%;
        }

        .premium-card {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 24px;
          background: rgba(15, 15, 20, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 16px;
          text-decoration: none;
          color: inherit;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          animation: fadeUp 0.4s ease both;
        }

        /* Hover card outer border glow */
        .premium-card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 16px;
          padding: 1px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), transparent, var(--card-color, #6366f1));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0.2;
          transition: opacity 0.25s ease;
        }

        /* Card mouse spotlight glow */
        .premium-card::after {
          content: '';
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
          background: radial-gradient(
            160px circle at var(--card-mouse-x, 0px) var(--card-mouse-y, 0px),
            var(--card-color-dim, rgba(99, 102, 241, 0.15)),
            transparent 80%
          );
        }

        .premium-card:hover {
          background: rgba(22, 22, 28, 0.85);
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.08);
          box-shadow: 0 12px 30px -10px rgba(0, 0, 0, 0.6);
        }

        .premium-card:hover::before {
          opacity: 0.8;
        }

        .premium-card:hover::after {
          opacity: 1;
        }

        .premium-card:hover .icon-box {
          transform: scale(1.05) translateY(-2px);
          box-shadow: 0 0 15px -3px var(--card-color, #6366f1);
        }

        .premium-card:hover .arrow-icon {
          transform: translateX(4px);
          opacity: 1;
          color: var(--card-color);
        }

        .card-content-wrapper {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 16px;
          height: 100%;
        }

        .icon-box {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.25s ease;
        }

        .arrow-icon {
          transition: all 0.2s ease;
          opacity: 0.3;
          margin-left: auto;
        }
      `}} />

      {/* Grid Pattern and Interactive Spotlight Overlays */}
      <div className="grid-background" />
      <div className="spotlight-overlay" />

      {/* Main Content Layout Wrapper (Higher z-index so content remains interactive) */}
      <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", flex: 1 }}>
        
        {/* Topbar */}
        <header style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          height: "52px",
          borderBottom: "1px solid var(--border)",
          background: "rgba(9,9,11,0.8)",
          backdropFilter: "blur(12px)",
          display: "flex",
          alignItems: "center",
          padding: "0 32px",
          gap: "12px",
        }}>
          <Link href="/" className="logo-container" style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontWeight: 700,
            fontSize: "0.9rem",
            letterSpacing: "-0.02em",
            textDecoration: "none",
            color: "inherit",
          }}>
            <span style={{
              position: "relative",
              width: "26px",
              height: "26px",
              borderRadius: "8px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}>
              <div className="logo-inner" style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6"/>
                  <polyline points="8 6 2 12 8 18"/>
                </svg>
              </div>
            </span>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", fontWeight: 700 }}>
              CSS<span style={{ color: "var(--accent)" }}>Mastery</span>
            </span>
          </Link>
          <span style={{ flex: 1 }} />
          <a
            href="https://github.com/Vuxyn"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "0.78rem",
              color: "var(--text-3)",
              textDecoration: "none",
              padding: "5px 10px",
              borderRadius: "6px",
              border: "1px solid var(--border)",
              transition: "all 0.15s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.16)";
              e.currentTarget.style.color = "var(--text-2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "";
              e.currentTarget.style.color = "var(--text-3)";
            }}
          >
            <GithubIcon size={13} />
            Vuxyn
          </a>
          <Link href="/flexbox" style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "0.82rem",
            fontWeight: 500,
            color: "var(--text-1)",
            background: "var(--accent)",
            padding: "6px 14px",
            borderRadius: "7px",
            textDecoration: "none",
            transition: "opacity var(--t-fast)",
          }}>
            Get Started
            <ArrowRight size={13} />
          </Link>
        </header>

        {/* Hero */}
        <section style={{
          maxWidth: "720px",
          margin: "0 auto",
          padding: "88px 32px 64px",
          textAlign: "center",
          animation: "fadeUp 0.5s ease both",
        }}>
          <h1 style={{
            fontSize: "clamp(2rem, 5vw, 3.2rem)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
            margin: "0 0 16px",
            color: "var(--text-1)",
          }}>
            Learn CSS by <span className="shimmer-text">doing</span>, not reading.
          </h1>

          <p style={{
            fontSize: "1rem",
            color: "var(--text-2)",
            lineHeight: 1.7,
            margin: "0 auto 32px",
            maxWidth: "460px",
          }}>
            Interactive playgrounds for every core CSS concept.
            Tweak values, see results instantly, copy the generated code.
          </p>

          <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/flexbox" style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 22px",
              borderRadius: "9px",
              background: "var(--accent)",
              color: "white",
              fontWeight: 600,
              fontSize: "0.88rem",
              textDecoration: "none",
              transition: "opacity var(--t-fast)",
            }}>
              Start Learning
              <ArrowRight size={15} />
            </Link>
            <Link href="/sandbox" style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 22px",
              borderRadius: "9px",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              color: "var(--text-1)",
              fontWeight: 500,
              fontSize: "0.88rem",
              textDecoration: "none",
              transition: "border-color var(--t-fast)",
            }}>
              <Code2 size={15} />
              Open Sandbox
            </Link>
          </div>
        </section>

        {/* Modules - Modern Grid */}
        <section style={{
          maxWidth: "960px",
          margin: "0 auto",
          padding: "0 32px 80px",
          width: "100%",
          flex: 1,
        }}>
          <p style={{
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--text-3)",
            marginBottom: "20px",
          }}>
            {modules.length} interactive modules
          </p>

          <div className="module-grid">
            {modules.map(({ id, num, title, description, Icon, color }, idx) => (
              <Link
                key={id}
                href={`/${id}`}
                className="premium-card"
                onMouseMove={handleCardMouseMove}
                style={{
                  animationDelay: `${idx * 0.05}s`,
                  // @ts-ignore
                  "--card-color": color,
                  "--card-color-dim": color + "15",
                } as React.CSSProperties}
              >
                <div className="card-content-wrapper">
                  {/* Header row in card */}
                  <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
                    <span className="icon-box" style={{
                      background: color + "12",
                      border: `1px solid ${color}24`,
                    }}>
                      <Icon size={18} style={{ color }} />
                    </span>
                    <span style={{
                      fontSize: "0.68rem",
                      fontFamily: "var(--font-mono)",
                      color: "var(--text-3)",
                      marginLeft: "12px",
                      fontWeight: 600,
                    }}>
                      MODULE {num}
                    </span>
                  </div>

                  {/* Text info */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <h2 style={{
                      margin: 0,
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      color: "var(--text-1)",
                      letterSpacing: "-0.01em",
                    }}>
                      {title}
                    </h2>
                    <p style={{
                      margin: 0,
                      fontSize: "0.78rem",
                      color: "var(--text-2)",
                      lineHeight: 1.5,
                    }}>
                      {description}
                    </p>
                  </div>

                  {/* Arrow link */}
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    color: "var(--text-3)",
                    marginTop: "auto",
                    paddingTop: "12px",
                  }}>
                    <span>Explore</span>
                    <ArrowRight size={12} className="arrow-icon" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer style={{
          borderTop: "1px solid var(--border)",
          padding: "20px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: "0.76rem",
          color: "var(--text-3)",
          flexShrink: 0,
        }}>
          <span>
            Built by{" "}
            <a
              href="https://github.com/Vuxyn"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--text-2)",
                fontWeight: 600,
                textDecoration: "none",
                transition: "color 0.15s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "var(--accent)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-2)"; }}
            >
              Vuxyn
            </a>
          </span>
          <a
            href="https://github.com/Vuxyn"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              color: "var(--text-3)",
              textDecoration: "none",
              transition: "color 0.15s ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "var(--text-2)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-3)"; }}
          >
            <GithubIcon size={14} />
            <span>github.com/Vuxyn</span>
          </a>
        </footer>
      </div>
    </div>
  );
}
