"use client";

import { useState } from "react";
import { LayoutGrid } from "lucide-react";
import InteractivePlayground, { PlaygroundElement } from "@/components/InteractivePlayground";
import s from "../playground.module.css";

const COLS_PRESETS = ["1fr", "1fr 1fr", "1fr 1fr 1fr", "1fr 2fr 1fr", "repeat(4, 1fr)", "repeat(3, minmax(0,1fr))"] as const;
const ROWS_PRESETS = ["auto", "100px", "auto auto", "100px 100px", "1fr 1fr"] as const;
const JUSTIFY_OPTIONS = ["stretch", "start", "end", "center"] as const;
const ALIGN_OPTIONS = ["stretch", "start", "end", "center"] as const;

const COLORS = ["#6366f1", "#ec4899", "#14b8a6", "#f59e0b", "#ef4444", "#3b82f6"];

const DEFAULT_ELEMENTS: PlaygroundElement[] = COLORS.map((color, i) => ({
  id: `grid-${i + 1}`,
  type: "div",
  content: String(i + 1),
  styles: {
    minHeight: "56px",
    background: color + "10",
    border: `1px dashed ${color}`,
    borderRadius: "0px",
    display: "flex", alignItems: "center", justifyContent: "center",
    color, fontWeight: "700", fontFamily: "var(--font-mono)",
    width: "100%",
  },
}));

function BtnGroup({ label, value, options, onChange }: { label: string; value: string; options: readonly string[]; onChange: (v: string) => void }) {
  return (
    <div className={s.controlGroup}>
      <span className={s.label}>{label}</span>
      <div className={s.buttonGroup}>
        {options.map((o) => (
          <button key={o} className={`${s.optionBtn} ${value === o ? s.active : ""}`} onClick={() => onChange(o)}>{o}</button>
        ))}
      </div>
    </div>
  );
}

export default function GridPage() {
  const [cols, setCols] = useState("1fr 1fr 1fr");
  const [rows, setRows] = useState("auto");
  const [gap, setGap] = useState(12);
  const [justifyItems, setJustifyItems] = useState("stretch");
  const [alignItems, setAlignItems] = useState("stretch");

  const containerStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: cols,
    gridTemplateRows: rows,
    gap: `${gap}px`,
    justifyItems: justifyItems as "stretch" | "start" | "end" | "center",
    alignItems: alignItems as "stretch" | "start" | "end" | "center",
  };

  const containerCSS = `.container {
  display: grid;
  grid-template-columns: ${cols};
  grid-template-rows: ${rows};
  gap: ${gap}px;
  justify-items: ${justifyItems};
  align-items: ${alignItems};
}`;

  const controls = (
    <>
      <BtnGroup label="grid-template-columns" value={cols} options={COLS_PRESETS} onChange={setCols} />
      <BtnGroup label="grid-template-rows" value={rows} options={ROWS_PRESETS} onChange={setRows} />
      <div className={s.controlGroup}>
        <span className={s.label}>gap</span>
        <div className={s.rangeRow}>
          <input type="range" className={s.range} min={0} max={40} value={gap} onChange={(e) => setGap(+e.target.value)} />
          <span className={s.rangeValue}>{gap}px</span>
        </div>
      </div>
      <BtnGroup label="justify-items" value={justifyItems} options={JUSTIFY_OPTIONS} onChange={setJustifyItems} />
      <BtnGroup label="align-items" value={alignItems} options={ALIGN_OPTIONS} onChange={setAlignItems} />
    </>
  );

  return (
    <InteractivePlayground
      num="02"
      title="CSS Grid"
      description="Build two-dimensional layouts. Modify the grid template on the right, or click any element to inspect and style it."
      icon={<LayoutGrid size={20} />}
      containerLabel="Grid Container"
      containerControls={controls}
      containerStyle={containerStyle}
      containerCSS={containerCSS}
      defaultElements={DEFAULT_ELEMENTS}
    />
  );
}
