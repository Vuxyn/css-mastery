"use client";

import { useState, useCallback, useEffect } from "react";

import { Square } from "lucide-react";
import InteractivePlayground, { PlaygroundElement } from "@/components/InteractivePlayground";
import s from "../playground.module.css";

const BORDER_STYLES = ["solid", "dashed", "dotted", "double", "groove", "ridge", "inset", "outset", "none"] as const;
type BorderStyle = typeof BORDER_STYLES[number];

const DEFAULT_ELEMENTS: PlaygroundElement[] = [
  {
    id: "border-box-1",
    type: "div",
    content: "Box",
    styles: {
      width: "200px", height: "140px",
      border: "3px solid #6366f1",
      borderRadius: "12px",
      background: "rgba(99,102,241,0.08)",
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#6366f1", fontWeight: "700", fontFamily: "var(--font-mono)",
      fontSize: "1rem",
    },
  },
];

export default function BorderPage() {
  const [elements, setElements] = useState<PlaygroundElement[]>(DEFAULT_ELEMENTS);
  const [selectedId, setSelectedId] = useState<string | null>("border-box-1");
  const [borderWidth, setBorderWidth] = useState(3);
  const [borderStyle, setBorderStyle] = useState<BorderStyle>("solid");
  const [borderColor, setBorderColor] = useState("#6366f1");
  const [borderRadius, setBorderRadius] = useState(12);
  const [individualRadius, setIndividualRadius] = useState(false);
  const [topLeft, setTopLeft] = useState(12);
  const [topRight, setTopRight] = useState(12);
  const [bottomRight, setBottomRight] = useState(12);
  const [bottomLeft, setBottomLeft] = useState(12);

  // Sync state when selected element or elements list change
  useEffect(() => {
    if (!selectedId) return;
    const el = elements.find((e) => e.id === selectedId);
    if (!el) return;

    const bwVal = parseInt(el.styles.borderWidth || "", 10);
    if (!isNaN(bwVal)) setBorderWidth(bwVal);

    if (el.styles.borderStyle) {
      setBorderStyle(el.styles.borderStyle as BorderStyle);
    }
    if (el.styles.borderColor) {
      setBorderColor(el.styles.borderColor);
    }

    const brStr = el.styles.borderRadius || "";
    const brParts = brStr.trim().split(/\s+/).filter(Boolean);
    if (brParts.length === 4) {
      setIndividualRadius(true);
      setTopLeft(parseInt(brParts[0], 10) || 0);
      setTopRight(parseInt(brParts[1], 10) || 0);
      setBottomRight(parseInt(brParts[2], 10) || 0);
      setBottomLeft(parseInt(brParts[3], 10) || 0);
    } else if (brParts.length === 1) {
      setIndividualRadius(false);
      const val = parseInt(brParts[0], 10);
      if (!isNaN(val)) setBorderRadius(val);
    }
  }, [selectedId, elements]);

  // Update the selected element's border styles
  const applyBorder = useCallback((
    w = borderWidth, st = borderStyle, c = borderColor,
    r = borderRadius, ir = individualRadius,
    tl = topLeft, tr = topRight, br2 = bottomRight, bl = bottomLeft
  ) => {
    const br = ir ? `${tl}px ${tr}px ${br2}px ${bl}px` : `${r}px`;
    if (!selectedId) return;
    setElements((prev) => prev.map((el) =>
      el.id === selectedId
        ? {
          ...el, styles: {
            ...el.styles,
            borderWidth: `${w}px`,
            borderStyle: st,
            borderColor: c,
            borderRadius: br,
            background: c + "12",
          },
        }
        : el
    ));
  }, [selectedId, borderWidth, borderStyle, borderColor, borderRadius, individualRadius, topLeft, topRight, bottomRight, bottomLeft]);

  const updateW = (v: number) => { setBorderWidth(v); applyBorder(v); };
  const updateSt = (v: BorderStyle) => { setBorderStyle(v); applyBorder(undefined, v); };
  const updateC = (v: string) => { setBorderColor(v); applyBorder(undefined, undefined, v); };
  const updateR = (v: number) => { setBorderRadius(v); applyBorder(undefined, undefined, undefined, v); };
  const updateTL = (v: number) => { setTopLeft(v); applyBorder(undefined, undefined, undefined, undefined, true, v); };
  const updateTR = (v: number) => { setTopRight(v); applyBorder(undefined, undefined, undefined, undefined, true, undefined, v); };
  const updateBR = (v: number) => { setBottomRight(v); applyBorder(undefined, undefined, undefined, undefined, true, undefined, undefined, v); };
  const updateBL = (v: number) => { setBottomLeft(v); applyBorder(undefined, undefined, undefined, undefined, true, undefined, undefined, undefined, v); };

  const br = individualRadius ? `${topLeft}px ${topRight}px ${bottomRight}px ${bottomLeft}px` : `${borderRadius}px`;
  const containerCSS = `.container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}`;

  const controls = selectedId ? (
    <>
      <div className={s.controlGroup}>
        <span className={s.label}>border-width</span>
        <div className={s.rangeRow}>
          <input type="range" className={s.range} min={0} max={20} value={borderWidth} onChange={(e) => updateW(+e.target.value)} />
          <span className={s.rangeValue}>{borderWidth}px</span>
        </div>
      </div>
      <div className={s.controlGroup}>
        <span className={s.label}>border-style</span>
        <div className={s.buttonGroup}>
          {BORDER_STYLES.map((st) => (
            <button key={st} className={`${s.optionBtn} ${borderStyle === st ? s.active : ""}`} onClick={() => updateSt(st)}>{st}</button>
          ))}
        </div>
      </div>
      <div className={s.controlGroup}>
        <span className={s.label}>border-color</span>
        <div className={s.colorRow}>
          <input type="color" className={s.colorInput} value={borderColor} onChange={(e) => updateC(e.target.value)} />
          <input type="text" className={s.colorText} value={borderColor} onChange={(e) => updateC(e.target.value)} />
        </div>
      </div>
      <div className={s.controlGroup}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className={s.label}>border-radius</span>
          <button className={`${s.optionBtn} ${individualRadius ? s.active : ""}`} onClick={() => { setIndividualRadius(!individualRadius); applyBorder(undefined, undefined, undefined, undefined, !individualRadius); }} style={{ fontSize: "0.7rem" }}>
            Per-corner {individualRadius ? "ON" : "OFF"}
          </button>
        </div>
        {!individualRadius ? (
          <div className={s.rangeRow}>
            <input type="range" className={s.range} min={0} max={100} value={borderRadius} onChange={(e) => updateR(+e.target.value)} />
            <span className={s.rangeValue}>{borderRadius}px</span>
          </div>
        ) : (
          [["top-left", topLeft, updateTL], ["top-right", topRight, updateTR], ["bottom-right", bottomRight, updateBR], ["bottom-left", bottomLeft, updateBL]].map(([lbl, val, setter]) => (
            <div className={s.controlGroup} key={lbl as string}>
              <span className={s.label}>{lbl as string}</span>
              <div className={s.rangeRow}>
                <input type="range" className={s.range} min={0} max={100} value={val as number} onChange={(e) => (setter as (v: number) => void)(+e.target.value)} />
                <span className={s.rangeValue}>{val as number}px</span>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  ) : (
    <p style={{ fontSize: "0.78rem", color: "var(--text-3)", margin: 0 }}>Select an element to apply border controls.</p>
  );

  return (
    <InteractivePlayground
      num="05"
      title="Borders & Radius"
      description="Control border width, style, color, and radius. Click an element to select it: controls apply to the selected element."
      icon={<Square size={20} />}
      containerLabel="Border"
      containerControls={controls}
      containerStyle={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, flexWrap: "wrap" }}
      containerCSS={containerCSS}
      controlledElements={elements}
      onElementsChange={setElements}
      controlledSelectedId={selectedId}
      onSelectedIdChange={setSelectedId}
    />
  );
}
