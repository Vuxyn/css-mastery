"use client";

import { useState } from "react";
import { AlignJustify } from "lucide-react";
import InteractivePlayground, { PlaygroundElement } from "@/components/InteractivePlayground";
import s from "../playground.module.css";

const FLEX_DIRECTIONS = ["row", "row-reverse", "column", "column-reverse"] as const;
const JUSTIFY_CONTENT = ["flex-start", "flex-end", "center", "space-between", "space-around", "space-evenly"] as const;
const ALIGN_ITEMS = ["flex-start", "flex-end", "center", "stretch", "baseline"] as const;
const FLEX_WRAP = ["nowrap", "wrap", "wrap-reverse"] as const;
const ALIGN_CONTENT = ["flex-start", "flex-end", "center", "space-between", "space-around", "stretch"] as const;

type FlexDirection = typeof FLEX_DIRECTIONS[number];
type JustifyContent = typeof JUSTIFY_CONTENT[number];
type AlignItems = typeof ALIGN_ITEMS[number];
type FlexWrap = typeof FLEX_WRAP[number];
type AlignContent = typeof ALIGN_CONTENT[number];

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

const COLORS = ["#6366f1", "#ec4899", "#14b8a6", "#f59e0b"];

const DEFAULT_ELEMENTS: PlaygroundElement[] = COLORS.map((color, i) => ({
  id: `flex-${i + 1}`,
  type: "div",
  content: String(i + 1),
  styles: {
    width: "72px", height: "72px",
    background: color + "10",
    border: `1px dashed ${color}`,
    borderRadius: "0px",
    display: "flex", alignItems: "center", justifyContent: "center",
    color, fontWeight: "700", fontSize: "1.1rem",
    fontFamily: "var(--font-mono)", flexShrink: "0",
  },
}));

export default function FlexboxPage() {
  const [flexDirection, setFlexDirection] = useState<FlexDirection>("row");
  const [justifyContent, setJustifyContent] = useState<JustifyContent>("flex-start");
  const [alignItems, setAlignItems] = useState<AlignItems>("stretch");
  const [flexWrap, setFlexWrap] = useState<FlexWrap>("nowrap");
  const [alignContent, setAlignContent] = useState<AlignContent>("stretch");
  const [gap, setGap] = useState(12);

  const containerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection,
    justifyContent,
    alignItems,
    flexWrap,
    alignContent,
    gap: `${gap}px`,
  };

  const containerCSS = `.container {
  display: flex;
  flex-direction: ${flexDirection};
  justify-content: ${justifyContent};
  align-items: ${alignItems};
  flex-wrap: ${flexWrap};
  align-content: ${alignContent};
  gap: ${gap}px;
}`;

  const controls = (
    <>
      <BtnGroup label="flex-direction" value={flexDirection} options={FLEX_DIRECTIONS} onChange={(v) => setFlexDirection(v as FlexDirection)} />
      <BtnGroup label="justify-content" value={justifyContent} options={JUSTIFY_CONTENT} onChange={(v) => setJustifyContent(v as JustifyContent)} />
      <BtnGroup label="align-items" value={alignItems} options={ALIGN_ITEMS} onChange={(v) => setAlignItems(v as AlignItems)} />
      <BtnGroup label="flex-wrap" value={flexWrap} options={FLEX_WRAP} onChange={(v) => setFlexWrap(v as FlexWrap)} />
      <BtnGroup label="align-content" value={alignContent} options={ALIGN_CONTENT} onChange={(v) => setAlignContent(v as AlignContent)} />
      <div className={s.controlGroup}>
        <span className={s.label}>gap</span>
        <div className={s.rangeRow}>
          <input type="range" className={s.range} min={0} max={40} value={gap} onChange={(e) => setGap(+e.target.value)} />
          <span className={s.rangeValue}>{gap}px</span>
        </div>
      </div>
    </>
  );

  return (
    <InteractivePlayground
      num="01"
      title="Flexbox"
      description="Align and distribute items along a single axis. Modify container properties on the right, or click any element to inspect it."
      icon={<AlignJustify size={20} />}
      containerLabel="Flex Container"
      containerControls={controls}
      containerStyle={containerStyle}
      containerCSS={containerCSS}
      defaultElements={DEFAULT_ELEMENTS}
    />
  );
}
