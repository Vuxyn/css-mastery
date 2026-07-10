"use client";

import React, { useState, useEffect } from "react";
import { Copy, Check, ChevronDown, ChevronUp } from "lucide-react";

interface DocsPageProps {
  num: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  controls: React.ReactNode;
  preview: React.ReactNode;
  cssCode: string;
  htmlCode: string;
  previewStyle?: React.CSSProperties;
}

export default function DocsPage({
  num, title, description, icon,
  controls, preview, cssCode, htmlCode, previewStyle,
}: DocsPageProps) {
  const [codeLang, setCodeLang] = useState<"css" | "html">("css");
  const [codeOpen, setCodeOpen] = useState(false);
  const [codeHeight, setCodeHeight] = useState(200);
  const [isDragging, setIsDragging] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const newHeight = window.innerHeight - e.clientY;
      if (newHeight >= 80 && newHeight <= 500) {
        setCodeHeight(newHeight);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeLang === "css" ? cssCode : htmlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div style={{ display: "flex", flexDirection: "row", height: "100%", overflow: "hidden", background: "var(--bg)" }}>

      {/* Left Column: Header, Preview, and Code Panel */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
        
        {/* Page Header */}
        <div style={{
          padding: "10px 20px",
          borderBottom: "1px solid var(--border)",
          display: "flex", alignItems: "center", gap: 10,
          background: "var(--surface)", flexShrink: 0,
        }}>
          <span style={{ color: "var(--accent)", display: "flex", alignItems: "center", flexShrink: 0 }}>{icon}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
              <h1 style={{ margin: 0, fontSize: "1rem", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text-1)" }}>{title}</h1>
              <span style={{ fontSize: "0.55rem", fontFamily: "var(--font-mono)", color: "var(--text-3)", padding: "1px 4px", borderRadius: 4, border: "1px solid var(--border)" }}>{num}</span>
              <p style={{ margin: 0, fontSize: "0.72rem", color: "var(--text-2)", marginLeft: "4px" }}>{description}</p>
            </div>
          </div>
        </div>

        {/* Preview: dominant top-left panel */}
        <div
          id="docs-preview-panel"
          style={{
            flex: 1,
            background: "var(--bg)",
            backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            display: "flex",
            flexDirection: "column",
            overflow: "auto",
            position: "relative",
            ...previewStyle,
          }}
        >
          <div style={{ margin: "0 auto", padding: "24px", display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
            {preview}
          </div>
        </div>

        {/* Code Panel: collapsible bottom under preview only */}
        <div style={{
          borderTop: "1px solid var(--border)",
          background: "var(--surface)",
          flexShrink: 0,
          height: codeOpen ? codeHeight : 42,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          transition: isDragging ? "none" : "height 0.2s ease",
          position: "relative",
        }}>
          {codeOpen && (
            <div
              style={{
                position: "absolute",
                top: -3,
                left: 0,
                right: 0,
                height: "6px",
                cursor: "ns-resize",
                zIndex: 100,
              }}
              onMouseDown={handleMouseDown}
            />
          )}
          <div style={{
            display: "flex", alignItems: "center", height: 42,
            padding: "0 14px", borderBottom: codeOpen ? "1px solid var(--border)" : "none",
            flexShrink: 0, gap: 4,
          }}>
            {(["css", "html"] as const).map((lang) => (
              <button key={lang} onClick={() => setCodeLang(lang)} style={{
                padding: "5px 11px", fontSize: "0.72rem", fontFamily: "var(--font-mono)",
                border: "none", background: "none", cursor: "pointer",
                color: codeLang === lang ? "var(--text-1)" : "var(--text-3)",
                borderBottom: codeLang === lang ? "2px solid var(--accent)" : "2px solid transparent",
                transition: "color 0.12s ease",
              }}>{lang.toUpperCase()}</button>
            ))}
            <span style={{ flex: 1 }} />
            <button onClick={handleCopy} style={{
              display: "flex", alignItems: "center", gap: 4,
              padding: "3px 9px", borderRadius: 5,
              border: `1px solid ${copied ? "rgba(34,197,94,0.3)" : "var(--border)"}`,
              background: copied ? "rgba(34,197,94,0.08)" : "transparent",
              color: copied ? "#22c55e" : "var(--text-2)",
              fontSize: "0.68rem", cursor: "pointer",
            }}>
              {copied ? <><Check size={10} /> Copied!</> : <><Copy size={10} /> Copy</>}
            </button>
            <button onClick={() => setCodeOpen((o) => !o)} style={{
              display: "flex", alignItems: "center", gap: 4,
              padding: "3px 9px", borderRadius: 5,
              border: "1px solid var(--border)", background: "transparent",
              color: "var(--text-2)", fontSize: "0.68rem", cursor: "pointer",
            }}>
              {codeOpen ? <><ChevronDown size={10} /> Hide</> : <><ChevronUp size={10} /> Code</>}
            </button>
          </div>
          {codeOpen && (
            <div style={{ flex: 1, overflow: "auto", padding: "12px 18px", background: "#0d1117" }}>
              <pre style={{ margin: 0, fontFamily: "var(--font-mono)", fontSize: "0.78rem", lineHeight: 1.65, color: "#e6edf3", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                {codeLang === "css" ? cssCode : htmlCode}
              </pre>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Controls Sidebar */}
      <div style={{
        width: 300,
        minWidth: 300,
        borderLeft: "1px solid var(--border)",
        background: "var(--surface)",
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
        height: "100%",
        flexShrink: 0,
      }}>
        <div style={{
          padding: "8px 14px", borderBottom: "1px solid var(--border)",
          background: "var(--surface-2)",
          flexShrink: 0,
        }}>
          <span style={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-3)" }}>
            Controls
          </span>
        </div>
        <div style={{ padding: "14px", display: "flex", flexDirection: "column", gap: 12, flex: 1, overflowY: "auto" }}>
          {controls}
        </div>
      </div>

    </div>
  );
}
