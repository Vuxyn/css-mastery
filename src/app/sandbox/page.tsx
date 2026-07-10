"use client";

import { useState, useRef, useCallback } from "react";
import { Code2, Eye, RotateCcw, Copy, Check, Trophy, CheckCircle2, AlertCircle, X, BookOpen, ChevronRight, Lightbulb } from "lucide-react";

interface Challenge {
  id: string;
  name: string;
  difficulty: "Easy" | "Medium" | "Hard";
  description: string;
  instructions: string[];
  targetHtml: string;
  targetCss: string;
  hints: string[];
  validate: (html: string, css: string) => { success: boolean; errors: string[] };
}

const CHALLENGES: Challenge[] = [
  {
    id: "challenge-1",
    name: "Header Navigasi",
    difficulty: "Easy",
    description: "Buat header navigasi yang responsif menggunakan Flexbox. Logo harus berada di ujung kiri dan menu navigasi berada di ujung kanan.",
    instructions: [
      "Gunakan class '.header' sebagai kontainer utama dengan display: flex.",
      "Gunakan justify-content: space-between untuk memisahkan Logo dan Nav Links.",
      "Gunakan class '.nav-links' dengan display: flex dan gap: 16px.",
      "Berikan padding: 12px 24px dan background-color gelap (#1e1e24)."
    ],
    targetHtml: `<div class="header">
  <div class="logo">CSS Master</div>
  <div class="nav-links">
    <div class="link">Home</div>
    <div class="link">Features</div>
    <div class="link">Pricing</div>
  </div>
</div>`,
    targetCss: `.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #1e1e24;
  padding: 12px 24px;
  border-bottom: 1px solid #3f3f46;
}
.logo {
  font-weight: 800;
  color: #6366f1;
  font-size: 1.1rem;
}
.nav-links {
  display: flex;
  gap: 16px;
}
.link {
  font-size: 0.85rem;
  color: #a1a1aa;
  cursor: pointer;
  transition: color 0.2s;
}
.link:hover {
  color: white;
}`,
    hints: [
      "Ingat untuk menambahkan display: flex pada .header agar justify-content berfungsi.",
      "Nav links di kanan juga perlu display: flex agar berjejer horizontal."
    ],
    validate: (html, css) => {
      const errors: string[] = [];
      const cleanHtml = html.replace(/\s+/g, " ").toLowerCase();
      const cleanCss = css.replace(/\s+/g, " ").toLowerCase();
      if (!cleanHtml.includes('class="header"') && !cleanHtml.includes("class='header'"))
        errors.push("Kontainer utama harus memiliki class 'header'.");
      if (!cleanHtml.includes('class="logo"') && !cleanHtml.includes("class='logo'"))
        errors.push("Elemen logo harus memiliki class 'logo'.");
      if (!cleanHtml.includes('class="nav-links"') && !cleanHtml.includes("class='nav-links'"))
        errors.push("Elemen navigasi harus memiliki class 'nav-links'.");
      if (!cleanCss.includes("display: flex") && !cleanCss.includes("display:flex"))
        errors.push("Gunakan display: flex pada CSS Anda.");
      if (!cleanCss.includes("justify-content: space-between") && !cleanCss.includes("justify-content:space-between"))
        errors.push("Gunakan justify-content: space-between pada .header.");
      if (!cleanCss.includes("gap: 16px") && !cleanCss.includes("gap:16px"))
        errors.push("Gunakan gap: 16px pada .nav-links.");
      if (!cleanCss.includes("padding:") && !cleanCss.includes("padding-top:") && !cleanCss.includes("padding-bottom:"))
        errors.push("Tambahkan padding pada .header.");
      return { success: errors.length === 0, errors };
    }
  },
  {
    id: "challenge-2",
    name: "Kartu Profil",
    difficulty: "Medium",
    description: "Buat kartu profil dengan lebar 280px, padding 20px, border solid Indigo (#6366f1), dan posisikan tepat di tengah layar.",
    instructions: [
      "Buat .container dengan tinggi penuh (height: 100%) dan posisikan anaknya di tengah.",
      "Gunakan class '.card' dengan width: 280px dan border solid 2px warna #6366f1.",
      "Berikan padding: 20px di dalam .card.",
      "Tambahkan background-color gelap (#18181b) pada .card."
    ],
    targetHtml: `<div class="container">
  <div class="card">
    <div class="avatar"></div>
    <h3 class="name">Mahesa</h3>
    <p class="role">Frontend Developer</p>
  </div>
</div>`,
    targetCss: `.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}
.card {
  width: 280px;
  background-color: #18181b;
  border: 2px solid #6366f1;
  padding: 20px;
  text-align: center;
  border-radius: 12px;
}
.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #6366f1;
  margin: 0 auto 12px;
}
.name {
  font-weight: 700;
  color: white;
  margin-bottom: 4px;
}
.role {
  font-size: 0.8rem;
  color: #a1a1aa;
}`,
    hints: [
      "Untuk menengahkan kartu, gunakan display: flex, justify-content: center, dan align-items: center pada .container.",
      "Pastikan unit padding adalah px (misalnya padding: 20px)."
    ],
    validate: (html, css) => {
      const errors: string[] = [];
      const cleanHtml = html.replace(/\s+/g, " ").toLowerCase();
      const cleanCss = css.replace(/\s+/g, " ").toLowerCase();
      if (!cleanHtml.includes('class="card"') && !cleanHtml.includes("class='card'"))
        errors.push("Elemen kartu harus memiliki class 'card'.");
      if (!cleanCss.includes("width: 280px") && !cleanCss.includes("width:280px"))
        errors.push("Lebar .card harus diatur ke 280px.");
      if (!cleanCss.includes("padding: 20px") && !cleanCss.includes("padding:20px"))
        errors.push("Berikan padding: 20px pada .card.");
      if (!cleanCss.includes("#6366f1") && !cleanCss.includes("rgb(99, 102, 241)"))
        errors.push("Gunakan warna border #6366f1.");
      if (!cleanCss.includes("justify-content: center") || !cleanCss.includes("align-items: center"))
        errors.push("Gunakan justify-content: center dan align-items: center pada container.");
      return { success: errors.length === 0, errors };
    }
  },
  {
    id: "challenge-3",
    name: "Dashboard Grid",
    difficulty: "Hard",
    description: "Buat dashboard grid dengan 2 kolom. Item pertama (.hero) harus melintasi kedua kolom penuh, diikuti dua kartu kecil di bawahnya.",
    instructions: [
      "Gunakan class '.grid-container' sebagai kontainer utama dengan display: grid.",
      "Atur grid-template-columns: 1fr 1fr untuk 2 kolom sama lebar.",
      "Gunakan class '.hero' dan atur grid-column: span 2.",
      "Atur gap: 16px antar item grid."
    ],
    targetHtml: `<div class="grid-container">
  <div class="card hero">Hero Metric</div>
  <div class="card">Metric A</div>
  <div class="card">Metric B</div>
</div>`,
    targetCss: `.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  padding: 24px;
}
.card {
  background: #1e1e24;
  border: 1px solid #3f3f46;
  padding: 20px;
  border-radius: 8px;
  font-weight: 700;
  color: white;
  min-height: 80px;
}
.hero {
  grid-column: span 2;
  background: linear-gradient(135deg, #6366f1, #14b8a6);
}`,
    hints: [
      "Gunakan properti grid-template-columns: 1fr 1fr pada .grid-container.",
      "Untuk membuat .hero melintasi 2 kolom, gunakan grid-column: span 2."
    ],
    validate: (html, css) => {
      const errors: string[] = [];
      const cleanHtml = html.replace(/\s+/g, " ").toLowerCase();
      const cleanCss = css.replace(/\s+/g, " ").toLowerCase();
      if (!cleanHtml.includes('class="grid-container"') && !cleanHtml.includes("class='grid-container'"))
        errors.push("Kontainer grid harus memiliki class 'grid-container'.");
      if (!cleanHtml.includes("hero"))
        errors.push("Item pertama harus memiliki class 'hero'.");
      if (!cleanCss.includes("display: grid") && !cleanCss.includes("display:grid"))
        errors.push("Kontainer harus menggunakan display: grid.");
      if (!cleanCss.includes("grid-template-columns: 1fr 1fr") && !cleanCss.includes("grid-template-columns:repeat(2,1fr)") && !cleanCss.includes("grid-template-columns: repeat(2, 1fr)"))
        errors.push("Atur grid-template-columns ke 2 kolom sama lebar (1fr 1fr).");
      if (!cleanCss.includes("grid-column: span 2") && !cleanCss.includes("grid-column:span 2") && !cleanCss.includes("grid-column: 1 / 3") && !cleanCss.includes("grid-column:1 / 3"))
        errors.push("Atur grid-column: span 2 pada item .hero.");
      if (!cleanCss.includes("gap: 16px") && !cleanCss.includes("gap:16px"))
        errors.push("Tambahkan gap: 16px pada kontainer grid.");
      return { success: errors.length === 0, errors };
    }
  }
];

const DEFAULT_HTML = ``;

const DEFAULT_CSS = ``;

function buildSrcDoc(html: string, css: string) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8"/>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 100%; height: 100%;
    background: #0f1115;
    background-image: radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px);
    background-size: 20px 20px;
    font-family: 'Inter', sans-serif;
    color: #f8fafc;
  }
  ${css}
</style>
</head>
<body>${html}</body>
</html>`;
}

function LineNumbers({ value }: { value: string }) {
  const lines = value.split("\n").length;
  return (
    <div style={{
      padding: "16px 0",
      minWidth: "36px",
      textAlign: "right",
      fontFamily: "var(--font-mono)",
      fontSize: "0.8rem",
      lineHeight: "1.6",
      color: "var(--text-3)",
      userSelect: "none",
      borderRight: "1px solid var(--border)",
      paddingRight: "12px",
      flexShrink: 0,
    }}>
      {Array.from({ length: lines }, (_, i) => (
        <div key={i + 1}>{i + 1}</div>
      ))}
    </div>
  );
}

const getCompletedSteps = (id: string, html: string, css: string): boolean[] => {
  const cleanHtml = html.replace(/\s+/g, " ").toLowerCase();
  const cleanCss = css.replace(/\s+/g, " ").toLowerCase();
  if (id === "challenge-1") {
    return [
      cleanHtml.includes('class="header"') || cleanHtml.includes("class='header'"),
      cleanCss.includes("justify-content: space-between") || cleanCss.includes("justify-content:space-between"),
      cleanCss.includes("gap: 16px") || cleanCss.includes("gap:16px"),
      cleanCss.includes("padding:") || cleanCss.includes("padding-top:") || cleanCss.includes("padding-bottom:")
    ];
  }
  if (id === "challenge-2") {
    return [
      cleanCss.includes("justify-content: center") && cleanCss.includes("align-items: center"),
      cleanCss.includes("width: 280px") || cleanCss.includes("width:280px"),
      cleanCss.includes("padding: 20px") || cleanCss.includes("padding:20px"),
      cleanCss.includes("#6366f1") || cleanCss.includes("rgb(99, 102, 241)")
    ];
  }
  if (id === "challenge-3") {
    return [
      cleanCss.includes("display: grid") || cleanCss.includes("display:grid"),
      cleanCss.includes("grid-template-columns: 1fr 1fr") || cleanCss.includes("grid-template-columns:repeat(2,1fr)") || cleanCss.includes("grid-template-columns: repeat(2, 1fr)"),
      cleanCss.includes("grid-column: span 2") || cleanCss.includes("grid-column:span 2") || cleanCss.includes("grid-column: 1 / 3") || cleanCss.includes("grid-column:1 / 3"),
      cleanCss.includes("gap: 16px") || cleanCss.includes("gap:16px")
    ];
  }
  return [];
};

const STARTER_HTML: Record<string, string> = {
  "challenge-1": ``,
  "challenge-2": ``,
  "challenge-3": ``,
};

const STARTER_CSS: Record<string, string> = {
  "challenge-1": ``,
  "challenge-2": ``,
  "challenge-3": ``,
};

export default function SandboxPage() {
  const [html, setHtml] = useState(DEFAULT_HTML);
  const [css, setCss] = useState(DEFAULT_CSS);
  const [activeEditor, setActiveEditor] = useState<"html" | "css">("html");
  const [srcDoc, setSrcDoc] = useState(() => buildSrcDoc(DEFAULT_HTML, DEFAULT_CSS));
  const [copied, setCopied] = useState<"html" | "css" | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Challenge States
  const [challengeId, setChallengeId] = useState<string | null>(null);
  const [successOverlay, setSuccessOverlay] = useState(false);
  const [showErrorAlert, setShowErrorAlert] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Floating panel states
  const [showGoalPanel, setShowGoalPanel] = useState(false);
  const [showHints, setShowHints] = useState(false);

  const activeChallenge = CHALLENGES.find((c) => c.id === challengeId) || null;
  const completedSteps = activeChallenge ? getCompletedSteps(activeChallenge.id, html, css) : [];
  const totalSteps = activeChallenge ? activeChallenge.instructions.length : 0;
  const doneCount = completedSteps.filter(Boolean).length;

  const updatePreview = useCallback((newHtml: string, newCss: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setSrcDoc(buildSrcDoc(newHtml, newCss));
    }, 400);
  }, []);

  const handleHtmlChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setHtml(val);
    updatePreview(val, css);
  };

  const handleCssChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setCss(val);
    updatePreview(html, val);
  };

  const handleChallengeChange = (id: string) => {
    const isChallenge = id !== "sandbox";
    setChallengeId(isChallenge ? id : null);
    setSuccessOverlay(false);
    setValidationErrors([]);
    setShowErrorAlert(false);
    setShowHints(false);

    if (!isChallenge) {
      setHtml(DEFAULT_HTML);
      setCss(DEFAULT_CSS);
      setSrcDoc(buildSrcDoc(DEFAULT_HTML, DEFAULT_CSS));
      setShowGoalPanel(false);
    } else {
      const startHtml = STARTER_HTML[id] || "";
      const startCss = STARTER_CSS[id] || "";
      setHtml(startHtml);
      setCss(startCss);
      setSrcDoc(buildSrcDoc(startHtml, startCss));
      setShowGoalPanel(true);
    }
  };

  const handleReset = () => {
    if (challengeId) {
      const startHtml = STARTER_HTML[challengeId] || "";
      const startCss = STARTER_CSS[challengeId] || "";
      setHtml(startHtml);
      setCss(startCss);
      setSrcDoc(buildSrcDoc(startHtml, startCss));
      setValidationErrors([]);
      setShowErrorAlert(false);
    } else {
      setHtml(DEFAULT_HTML);
      setCss(DEFAULT_CSS);
      setSrcDoc(buildSrcDoc(DEFAULT_HTML, DEFAULT_CSS));
    }
  };

  const handleSubmitValidation = () => {
    if (!activeChallenge) return;
    const res = activeChallenge.validate(html, css);
    if (res.success) {
      setSuccessOverlay(true);
      setValidationErrors([]);
      setShowErrorAlert(false);
    } else {
      setValidationErrors(res.errors);
      setShowErrorAlert(true);
    }
  };

  const handleCopy = (type: "html" | "css") => {
    navigator.clipboard.writeText(type === "html" ? html : css);
    setCopied(type);
    setTimeout(() => setCopied(null), 1500);
  };

  const applyEdit = (el: HTMLTextAreaElement, newVal: string, cursorPos: number) => {
    const isHtml = el.dataset.editor === "html";
    if (isHtml) { setHtml(newVal); updatePreview(newVal, css); }
    else { setCss(newVal); updatePreview(html, newVal); }
    requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = cursorPos; });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const val = el.value;

    if (e.key === "Tab") {
      e.preventDefault();
      if (e.shiftKey) {
        // Shift+Tab: dedent current line by 2 spaces
        const lineStart = val.lastIndexOf("\n", start - 1) + 1;
        const lineText = val.substring(lineStart, end);
        if (lineText.startsWith("  ")) {
          const newVal = val.substring(0, lineStart) + lineText.substring(2);
          applyEdit(el, newVal, Math.max(start - 2, lineStart));
        }
      } else {
        const newVal = val.substring(0, start) + "  " + val.substring(end);
        applyEdit(el, newVal, start + 2);
      }
      return;
    }

    if (e.key === "Enter") {
      e.preventDefault();
      // Find the current line's leading whitespace
      const lineStart = val.lastIndexOf("\n", start - 1) + 1;
      const lineText = val.substring(lineStart, start);
      const indentMatch = lineText.match(/^(\s*)/);
      let indent = indentMatch ? indentMatch[1] : "";

      // Only check the immediate character before and after cursor
      const charBefore = start > 0 ? val[start - 1] : "";
      const charAfter = end < val.length ? val[end] : "";

      // Extra indent after opening brace
      if (charBefore === "{") {
        indent += "  ";
      }

      // Split behavior only for immediately adjacent {} pairs
      if (charBefore === "{" && charAfter === "}") {
        const outerIndent = indentMatch ? indentMatch[1] : "";
        const newVal = val.substring(0, start) + "\n" + indent + "\n" + outerIndent + val.substring(end);
        applyEdit(el, newVal, start + 1 + indent.length);
        return;
      }

      const newVal = val.substring(0, start) + "\n" + indent + val.substring(end);
      applyEdit(el, newVal, start + 1 + indent.length);
      return;
    }

    // Auto-close brackets and tags
    const pairs: Record<string, string> = { "{": "}", "(": ")", "[": "]", '"': '"', "'": "'", "`": "`" };
    if (pairs[e.key] && start === end) {
      e.preventDefault();
      const closing = pairs[e.key];
      const newVal = val.substring(0, start) + e.key + closing + val.substring(end);
      applyEdit(el, newVal, start + 1);
      return;
    }

    // Skip over closing bracket if already there
    if ((e.key === "}" || e.key === ")" || e.key === "]" || e.key === '"' || e.key === "'" || e.key === "`") && val[start] === e.key) {
      e.preventDefault();
      requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = start + 1; });
      return;
    }

    // Backspace: remove matching pair
    if (e.key === "Backspace" && start === end && start > 0) {
      const before = val[start - 1];
      const after = val[start];
      if (pairs[before] && pairs[before] === after) {
        e.preventDefault();
        const newVal = val.substring(0, start - 1) + val.substring(start + 1);
        applyEdit(el, newVal, start - 1);
        return;
      }
    }
  };

  const baseTextareaStyle: React.CSSProperties = {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    resize: "none",
    fontFamily: "var(--font-mono)",
    fontSize: "0.82rem",
    lineHeight: "1.6",
    color: "var(--text-1)",
    padding: "16px",
    whiteSpace: "pre",
    overflowWrap: "normal",
    overflowX: "auto",
    minHeight: "100%",
  };

  const tabBtnStyle = (active: boolean): React.CSSProperties => ({
    padding: "8px 16px",
    fontSize: "0.82rem",
    fontWeight: 500,
    border: "none",
    background: "none",
    cursor: "pointer",
    color: active ? "var(--text-1)" : "var(--text-3)",
    borderBottom: active ? "2px solid var(--accent)" : "2px solid transparent",
    marginBottom: "-1px",
    transition: "color 0.15s ease",
  });

  const diffBadge = activeChallenge ? activeChallenge.difficulty : null;
  const diffColor = diffBadge === "Easy" ? "#22c55e" : diffBadge === "Medium" ? "#f59e0b" : "#ef4444";
  const diffBg = diffBadge === "Easy" ? "rgba(34,197,94,0.12)" : diffBadge === "Medium" ? "rgba(245,158,11,0.12)" : "rgba(239,68,68,0.12)";

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden", background: "var(--bg)" }}>

      {/* == LEFT: Editor Panel == */}
      <div style={{
        display: "flex", flexDirection: "column",
        width: activeChallenge ? "42%" : "50%",
        borderRight: "1px solid var(--border)",
        overflow: "hidden",
        transition: "width 0.2s ease",
      }}>

        {/* Header toolbar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 12px", height: "40px",
          borderBottom: "1px solid var(--border)", background: "var(--surface)", flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Code2 size={14} style={{ color: "var(--accent)" }} />
            <select
              value={challengeId || "sandbox"}
              onChange={(e) => handleChallengeChange(e.target.value)}
              style={{
                background: "var(--surface-2)", color: "var(--text-1)",
                border: "1px solid var(--border)", borderRadius: "6px",
                padding: "4px 8px", fontSize: "0.78rem", cursor: "pointer",
                outline: "none", fontWeight: 600, maxWidth: "220px",
              }}
            >
              <option value="sandbox">Sandbox Bebas</option>
              {CHALLENGES.map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.difficulty})</option>
              ))}
            </select>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            {activeChallenge && (
              <button
                onClick={() => setShowGoalPanel(true)}
                title="Lihat Soal"
                style={{
                  display: "flex", alignItems: "center", gap: "4px",
                  padding: "4px 8px", borderRadius: "6px",
                  border: "1px solid var(--border)", background: "var(--surface-2)",
                  color: "var(--accent)", fontSize: "0.74rem", cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                <BookOpen size={12} />
                Soal
              </button>
            )}
            <button
              onClick={handleReset}
              title="Reset kode"
              style={{
                display: "flex", alignItems: "center", gap: "4px",
                padding: "4px 8px", borderRadius: "6px",
                border: "1px solid var(--border)", background: "var(--surface-2)",
                color: "var(--text-2)", fontSize: "0.74rem", cursor: "pointer",
              }}
            >
              <RotateCcw size={11} />
              Reset
            </button>
          </div>
        </div>

        {/* Challenge progress bar (compact, inline) */}
        {activeChallenge && (
          <div style={{
            display: "flex", alignItems: "center", gap: "8px",
            padding: "6px 12px", borderBottom: "1px solid var(--border)",
            background: "var(--surface)", flexShrink: 0,
          }}>
            <span style={{ fontSize: "0.7rem", color: "var(--text-3)", fontWeight: 600, whiteSpace: "nowrap" }}>
              Progress
            </span>
            <div style={{
              flex: 1, height: "4px", borderRadius: "2px",
              background: "var(--surface-2)", overflow: "hidden",
            }}>
              <div style={{
                height: "100%", borderRadius: "2px",
                width: `${totalSteps > 0 ? (doneCount / totalSteps) * 100 : 0}%`,
                background: doneCount === totalSteps ? "#22c55e" : "var(--accent)",
                transition: "width 0.3s ease",
              }} />
            </div>
            <span style={{
              fontSize: "0.68rem", fontFamily: "var(--font-mono)",
              color: doneCount === totalSteps ? "#22c55e" : "var(--text-3)",
              fontWeight: 700, whiteSpace: "nowrap",
            }}>
              {doneCount}/{totalSteps}
            </span>

            {/* Submit button inline */}
            <button
              onClick={handleSubmitValidation}
              style={{
                padding: "4px 12px", borderRadius: "5px",
                background: doneCount === totalSteps ? "#22c55e" : "var(--accent)",
                color: "white", border: "none",
                fontSize: "0.72rem", fontWeight: 700, cursor: "pointer",
                transition: "background 0.15s ease",
                whiteSpace: "nowrap",
              }}
            >
              Submit
            </button>
          </div>
        )}

        {/* Error feedback bar */}
        {showErrorAlert && validationErrors.length > 0 && (
          <div style={{
            display: "flex", alignItems: "flex-start", gap: "8px",
            padding: "8px 12px", borderBottom: "1px solid var(--border)",
            background: "rgba(239, 68, 68, 0.06)", flexShrink: 0,
          }}>
            <AlertCircle size={13} style={{ color: "#ef4444", marginTop: "1px", flexShrink: 0 }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "2px", flex: 1 }}>
              {validationErrors.map((err, i) => (
                <span key={i} style={{ fontSize: "0.72rem", color: "#ef4444", lineHeight: 1.3 }}>{err}</span>
              ))}
            </div>
            <button onClick={() => setShowErrorAlert(false)} style={{
              background: "none", border: "none", color: "#ef4444", cursor: "pointer", padding: 0, flexShrink: 0,
            }}>
              <X size={12} />
            </button>
          </div>
        )}

        {/* Tab bar */}
        <div style={{
          display: "flex", alignItems: "center",
          borderBottom: "1px solid var(--border)", background: "var(--surface)", flexShrink: 0,
        }}>
          <button style={tabBtnStyle(activeEditor === "html")} onClick={() => setActiveEditor("html")}>
            <span style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: "#f59e0b", marginRight: 6 }} />
            HTML
          </button>
          <button style={tabBtnStyle(activeEditor === "css")} onClick={() => setActiveEditor("css")}>
            <span style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: "#6366f1", marginRight: 6 }} />
            CSS
          </button>
          <div style={{ flex: 1 }} />
          <button onClick={() => handleCopy(activeEditor)} style={{
            display: "flex", alignItems: "center", gap: "4px", padding: "3px 10px", marginRight: "8px",
            borderRadius: "5px", border: "1px solid var(--border)", background: "transparent",
            color: "var(--text-3)", fontSize: "0.7rem", cursor: "pointer",
          }}>
            {copied === activeEditor ? <><Check size={10} /> Copied</> : <><Copy size={10} /> Copy</>}
          </button>
        </div>

        {/* Code editor area */}
        <div style={{ display: "flex", flex: 1, overflow: "auto", background: "#0d1117" }}>
          <LineNumbers value={activeEditor === "html" ? html : css} />
          <textarea
            key={activeEditor}
            style={baseTextareaStyle}
            value={activeEditor === "html" ? html : css}
            onChange={activeEditor === "html" ? handleHtmlChange : handleCssChange}
            onKeyDown={handleKeyDown}
            data-editor={activeEditor}
            spellCheck={false}
            placeholder={activeEditor === "html" ? "Tulis HTML di sini..." : "Tulis CSS di sini..."}
          />
        </div>
      </div>

      {/* == RIGHT: Preview Panel == */}
      <div style={{ display: "flex", flexDirection: "column", flex: 1, overflow: "hidden", position: "relative" }}>

        {/* Preview header */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 12px", height: "40px",
          borderBottom: "1px solid var(--border)", background: "var(--surface)", flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Eye size={14} style={{ color: "var(--text-3)" }} />
            <span style={{ fontSize: "0.82rem", fontWeight: 500, color: "var(--text-2)" }}>
              {activeChallenge ? "Hasil Anda" : "Live Preview"}
            </span>
            <span style={{
              width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e",
              boxShadow: "0 0 6px #22c55e",
            }} />
          </div>

          {activeChallenge && (
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{
                fontSize: "0.64rem", fontWeight: 700, padding: "2px 8px", borderRadius: "4px",
                background: diffBg, color: diffColor, fontFamily: "var(--font-mono)",
              }}>
                {diffBadge}
              </span>
            </div>
          )}
        </div>

        {/* Full-size preview iframe */}
        <iframe
          srcDoc={srcDoc}
          title="Live Preview"
          style={{ flex: 1, border: "none", display: "block" }}
          sandbox="allow-scripts"
        />

        {/* Floating Goal Panel (dismissable overlay on preview) */}
        {activeChallenge && showGoalPanel && (
          <div style={{
            position: "absolute",
            top: "48px", right: "12px",
            width: "380px", maxHeight: "calc(100% - 60px)",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
            zIndex: 100,
            display: "flex", flexDirection: "column",
            overflow: "hidden",
          }}>
            {/* Panel header */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "12px 16px", borderBottom: "1px solid var(--border)",
              background: "var(--surface-2)", flexShrink: 0,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Trophy size={14} style={{ color: "var(--accent)" }} />
                <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-1)" }}>
                  {activeChallenge.name}
                </span>
              </div>
              <button
                onClick={() => setShowGoalPanel(false)}
                style={{
                  background: "none", border: "none", color: "var(--text-3)",
                  cursor: "pointer", padding: "2px", borderRadius: "4px",
                  display: "flex", alignItems: "center",
                }}
              >
                <X size={14} />
              </button>
            </div>

            {/* Scrollable content */}
            <div style={{ overflow: "auto", flex: 1, padding: "14px 16px", display: "flex", flexDirection: "column", gap: "14px" }}>

              {/* Description */}
              <p style={{ fontSize: "0.78rem", color: "var(--text-2)", margin: 0, lineHeight: 1.5 }}>
                {activeChallenge.description}
              </p>

              {/* Target preview */}
              <div style={{ borderRadius: "8px", border: "1px solid var(--border)", overflow: "hidden" }}>
                <div style={{
                  padding: "5px 10px", background: "var(--surface-2)",
                  borderBottom: "1px solid var(--border)",
                  fontSize: "0.68rem", color: "var(--text-3)", fontWeight: 600,
                }}>
                  Target Layout
                </div>
                <iframe
                  srcDoc={buildSrcDoc(activeChallenge.targetHtml, activeChallenge.targetCss)}
                  title="Target"
                  style={{ width: "100%", height: "140px", border: "none", background: "#0f1115", display: "block" }}
                  sandbox="allow-scripts"
                />
              </div>

              {/* Checklist */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-2)", marginBottom: "2px" }}>Kriteria</span>
                {activeChallenge.instructions.map((ins, idx) => (
                  <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                    <div style={{ marginTop: "2px", flexShrink: 0 }}>
                      {completedSteps[idx] ? (
                        <CheckCircle2 size={13} style={{ color: "#22c55e" }} />
                      ) : (
                        <div style={{
                          width: 13, height: 13, borderRadius: "50%",
                          border: "1.5px solid var(--border)", background: "transparent",
                        }} />
                      )}
                    </div>
                    <span style={{
                      fontSize: "0.74rem", lineHeight: 1.35,
                      color: completedSteps[idx] ? "var(--text-2)" : "var(--text-3)",
                      textDecoration: completedSteps[idx] ? "line-through" : "none",
                      transition: "all 0.15s ease",
                    }}>
                      {ins}
                    </span>
                  </div>
                ))}
              </div>

              {/* Hints (collapsible) */}
              {activeChallenge.hints.length > 0 && (
                <div>
                  <button
                    onClick={() => setShowHints(!showHints)}
                    style={{
                      display: "flex", alignItems: "center", gap: "6px",
                      background: "none", border: "none", color: "var(--text-3)",
                      fontSize: "0.72rem", cursor: "pointer", padding: 0, fontWeight: 600,
                    }}
                  >
                    <Lightbulb size={12} />
                    {showHints ? "Sembunyikan Petunjuk" : "Tampilkan Petunjuk"}
                    <ChevronRight size={11} style={{
                      transform: showHints ? "rotate(90deg)" : "rotate(0deg)",
                      transition: "transform 0.15s ease",
                    }} />
                  </button>
                  {showHints && (
                    <div style={{
                      marginTop: "8px", padding: "10px 12px",
                      background: "rgba(99, 102, 241, 0.06)",
                      borderRadius: "6px", border: "1px solid rgba(99, 102, 241, 0.12)",
                      display: "flex", flexDirection: "column", gap: "4px",
                    }}>
                      {activeChallenge.hints.map((h, i) => (
                        <span key={i} style={{ fontSize: "0.72rem", color: "var(--text-2)", lineHeight: 1.4 }}>
                          {i + 1}. {h}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* == SUCCESS OVERLAY == */}
      {successOverlay && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(15, 17, 23, 0.85)", backdropFilter: "blur(8px)",
          zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center",
          padding: "20px",
        }}>
          <div style={{
            background: "var(--surface)", border: "1px solid var(--border)",
            borderRadius: "16px", padding: "32px", maxWidth: "420px",
            width: "100%", textAlign: "center",
            boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
          }}>
            <div style={{
              width: "64px", height: "64px", borderRadius: "50%",
              background: "rgba(34, 197, 94, 0.1)", border: "2px solid #22c55e",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 20px", color: "#22c55e",
            }}>
              <Check size={32} />
            </div>
            <h2 style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--text-1)", marginBottom: "8px" }}>
              Tantangan Selesai!
            </h2>
            <p style={{ fontSize: "0.85rem", color: "var(--text-2)", marginBottom: "24px", lineHeight: "1.5" }}>
              Layout Anda telah memenuhi semua kriteria validasi dengan sempurna.
            </p>
            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <button
                onClick={() => {
                  setSuccessOverlay(false);
                  const idx = CHALLENGES.findIndex(c => c.id === challengeId);
                  if (idx !== -1 && idx < CHALLENGES.length - 1) {
                    handleChallengeChange(CHALLENGES[idx + 1].id);
                  } else {
                    handleChallengeChange("sandbox");
                  }
                }}
                style={{
                  padding: "10px 20px", background: "var(--accent)", color: "white",
                  border: "none", borderRadius: "8px",
                  fontSize: "0.85rem", fontWeight: 700, cursor: "pointer",
                }}
              >
                {challengeId === "challenge-3" ? "Kembali ke Sandbox" : "Tantangan Berikutnya"}
              </button>
              <button
                onClick={() => setSuccessOverlay(false)}
                style={{
                  padding: "10px 20px", background: "transparent",
                  color: "var(--text-2)", border: "1px solid var(--border)",
                  borderRadius: "8px", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer",
                }}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
