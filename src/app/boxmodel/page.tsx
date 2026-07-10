"use client";

import { useState, useCallback, useEffect } from "react";
import { BoxSelect } from "lucide-react";
import InteractivePlayground, { PlaygroundElement } from "@/components/InteractivePlayground";
import s from "../playground.module.css";

const MARGIN_COLOR = "#f97316";
const BORDER_COLOR_VIZ = "#f59e0b";
const PADDING_COLOR = "#22c55e";
const CONTENT_COLOR = "#3b82f6";

const DEFAULT_ELEMENTS: PlaygroundElement[] = [
  {
    id: "boxmodel-el-1",
    type: "div",
    content: "Content",
    styles: {
      width: "160px",
      height: "80px",
      marginTop: "24px", marginRight: "24px", marginBottom: "24px", marginLeft: "24px",
      paddingTop: "20px", paddingRight: "20px", paddingBottom: "20px", paddingLeft: "20px",
      borderWidth: "4px", borderStyle: "solid", borderColor: "#f59e0b",
      background: "rgba(59,130,246,0.15)",
      color: "#3b82f6",
      fontWeight: "700",
      fontFamily: "var(--font-mono)",
      fontSize: "0.85rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
  },
];

interface SliderRowProps { label: string; value: number; setter: (v: number) => void; min?: number; max?: number; color?: string; }
function SliderRow({ label, value, setter, min = 0, max = 80, color }: SliderRowProps) {
  return (
    <div className={s.controlGroup}>
      <span className={s.label} style={color ? { color } : undefined}>{label}</span>
      <div className={s.rangeRow}>
        <input type="range" className={s.range} min={min} max={max} value={value} onChange={(e) => setter(+e.target.value)} />
        <span className={s.rangeValue}>{value}px</span>
      </div>
    </div>
  );
}

export default function BoxModelPage() {
  const [elements, setElements] = useState<PlaygroundElement[]>(DEFAULT_ELEMENTS);
  const [selectedId, setSelectedId] = useState<string | null>("boxmodel-el-1");

  const [marginTop, setMarginTop] = useState(24);
  const [marginRight, setMarginRight] = useState(24);
  const [marginBottom, setMarginBottom] = useState(24);
  const [marginLeft, setMarginLeft] = useState(24);
  const [paddingTop, setPaddingTop] = useState(20);
  const [paddingRight, setPaddingRight] = useState(20);
  const [paddingBottom, setPaddingBottom] = useState(20);
  const [paddingLeft, setPaddingLeft] = useState(20);
  const [borderWidth, setBorderWidth] = useState(4);
  const [borderStyle, setBorderStyle] = useState("solid");
  const [borderColor, setBorderColor] = useState("#f59e0b");
  const [contentWidth, setContentWidth] = useState(160);
  const [contentHeight, setContentHeight] = useState(80);
  const [linkMargin, setLinkMargin] = useState(true);
  const [linkPadding, setLinkPadding] = useState(true);

  // Helper to parse shorthand margins/paddings
  const parseSpacing = (
    shorthand: string | undefined,
    tVal: string | undefined,
    rVal: string | undefined,
    bVal: string | undefined,
    lVal: string | undefined
  ): [number, number, number, number] | null => {
    if (shorthand) {
      const parts = shorthand.trim().split(/\s+/).filter(Boolean);
      if (parts.length === 1) {
        const val = parseInt(parts[0], 10);
        if (!isNaN(val)) return [val, val, val, val];
      } else if (parts.length === 2) {
        const v = parseInt(parts[0], 10);
        const h = parseInt(parts[1], 10);
        if (!isNaN(v) && !isNaN(h)) return [v, h, v, h];
      } else if (parts.length === 3) {
        const t = parseInt(parts[0], 10);
        const h = parseInt(parts[1], 10);
        const b = parseInt(parts[2], 10);
        if (!isNaN(t) && !isNaN(h) && !isNaN(b)) return [t, h, b, h];
      } else if (parts.length === 4) {
        const t = parseInt(parts[0], 10);
        const r = parseInt(parts[1], 10);
        const b = parseInt(parts[2], 10);
        const l = parseInt(parts[3], 10);
        if (!isNaN(t) && !isNaN(r) && !isNaN(b) && !isNaN(l)) return [t, r, b, l];
      }
    }
    const t = parseInt(tVal || "", 10);
    const r = parseInt(rVal || "", 10);
    const b = parseInt(bVal || "", 10);
    const l = parseInt(lVal || "", 10);
    if (!isNaN(t) || !isNaN(r) || !isNaN(b) || !isNaN(l)) {
      return [isNaN(t) ? 0 : t, isNaN(r) ? 0 : r, isNaN(b) ? 0 : b, isNaN(l) ? 0 : l];
    }
    return null;
  };

  // Helper to parse border shorthand
  const parseBorderShorthand = (borderStr: string | undefined) => {
    if (!borderStr) return null;
    const parts = borderStr.trim().split(/\s+/).filter(Boolean);
    const res: { width?: number; style?: string; color?: string } = {};
    for (const part of parts) {
      if (part.endsWith("px") || /^\d+$/.test(part)) {
        res.width = parseInt(part, 10);
      } else if (["solid", "dashed", "dotted", "double", "none"].includes(part)) {
        res.style = part;
      } else if (part.startsWith("#") || part.startsWith("rgb") || part.startsWith("hsl") || part.length > 3) {
        res.color = part;
      }
    }
    return res;
  };

  // Sync controls state with the currently selected element
  useEffect(() => {
    if (!selectedId) return;
    const el = elements.find((e) => e.id === selectedId);
    if (!el) return;

    // Parse margin
    const mRes = parseSpacing(
      el.styles.margin,
      el.styles.marginTop,
      el.styles.marginRight,
      el.styles.marginBottom,
      el.styles.marginLeft
    );
    if (mRes) {
      setMarginTop(mRes[0]);
      setMarginRight(mRes[1]);
      setMarginBottom(mRes[2]);
      setMarginLeft(mRes[3]);
      setLinkMargin(mRes[0] === mRes[1] && mRes[1] === mRes[2] && mRes[2] === mRes[3]);
    }

    // Parse padding
    const pRes = parseSpacing(
      el.styles.padding,
      el.styles.paddingTop,
      el.styles.paddingRight,
      el.styles.paddingBottom,
      el.styles.paddingLeft
    );
    if (pRes) {
      setPaddingTop(pRes[0]);
      setPaddingRight(pRes[1]);
      setPaddingBottom(pRes[2]);
      setPaddingLeft(pRes[3]);
      setLinkPadding(pRes[0] === pRes[1] && pRes[1] === pRes[2] && pRes[2] === pRes[3]);
    }

    // Parse border width, style, color
    const bRes = parseBorderShorthand(el.styles.border);
    if (bRes) {
      if (bRes.width !== undefined) setBorderWidth(bRes.width);
      if (bRes.style !== undefined) setBorderStyle(bRes.style);
      if (bRes.color !== undefined) setBorderColor(bRes.color);
    } else {
      const bw = parseInt(el.styles.borderWidth || "", 10);
      if (!isNaN(bw)) setBorderWidth(bw);
      if (el.styles.borderStyle) setBorderStyle(el.styles.borderStyle);
      if (el.styles.borderColor) setBorderColor(el.styles.borderColor);
    }

    // Parse width and height
    const w = parseInt(el.styles.width || "", 10);
    const h = parseInt(el.styles.height || "", 10);
    if (!isNaN(w)) setContentWidth(w);
    if (!isNaN(h)) setContentHeight(h);
  }, [selectedId, elements]);


  const applyToSelected = useCallback((patch: Record<string, string>) => {
    setElements((prev) => prev.map((el) =>
      el.id === selectedId ? { ...el, styles: { ...el.styles, ...patch } } : el
    ));
  }, [selectedId]);

  const setMT = (v: number) => { setMarginTop(v); applyToSelected({ marginTop: `${v}px` }); };
  const setMR = (v: number) => { setMarginRight(v); applyToSelected({ marginRight: `${v}px` }); };
  const setMB = (v: number) => { setMarginBottom(v); applyToSelected({ marginBottom: `${v}px` }); };
  const setML = (v: number) => { setMarginLeft(v); applyToSelected({ marginLeft: `${v}px` }); };
  const setAllM = (v: number) => { setMarginTop(v); setMarginRight(v); setMarginBottom(v); setMarginLeft(v); applyToSelected({ marginTop: `${v}px`, marginRight: `${v}px`, marginBottom: `${v}px`, marginLeft: `${v}px` }); };

  const setPT = (v: number) => { setPaddingTop(v); applyToSelected({ paddingTop: `${v}px` }); };
  const setPR = (v: number) => { setPaddingRight(v); applyToSelected({ paddingRight: `${v}px` }); };
  const setPB = (v: number) => { setPaddingBottom(v); applyToSelected({ paddingBottom: `${v}px` }); };
  const setPL = (v: number) => { setPaddingLeft(v); applyToSelected({ paddingLeft: `${v}px` }); };
  const setAllP = (v: number) => { setPaddingTop(v); setPaddingRight(v); setPaddingBottom(v); setPaddingLeft(v); applyToSelected({ paddingTop: `${v}px`, paddingRight: `${v}px`, paddingBottom: `${v}px`, paddingLeft: `${v}px` }); };

  const setBW = (v: number) => { setBorderWidth(v); applyToSelected({ borderWidth: `${v}px` }); };
  const setBS = (v: string) => { setBorderStyle(v); applyToSelected({ borderStyle: v }); };
  const setBC = (v: string) => { setBorderColor(v); applyToSelected({ borderColor: v }); };
  const setCW = (v: number) => { setContentWidth(v); applyToSelected({ width: `${v}px` }); };
  const setCH = (v: number) => { setContentHeight(v); applyToSelected({ height: `${v}px` }); };

  const containerCSS = `.container {
  display: flex;
  align-items: center;
  justify-content: center;
}`;

  const selectedEl = elements.find((e) => e.id === selectedId);

  const controls = selectedEl ? (
    <>
      {/* Margin */}
      <div className={s.controlGroup}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className={s.sectionTitle} style={{ color: MARGIN_COLOR }}>Margin</span>
          <button className={`${s.optionBtn} ${linkMargin ? s.active : ""}`} onClick={() => setLinkMargin(!linkMargin)} style={{ fontSize: "0.68rem", padding: "2px 8px" }}>Link</button>
        </div>
        {linkMargin
          ? <SliderRow label="all sides" value={marginTop} setter={setAllM} />
          : <><SliderRow label="top" value={marginTop} setter={setMT} /><SliderRow label="right" value={marginRight} setter={setMR} /><SliderRow label="bottom" value={marginBottom} setter={setMB} /><SliderRow label="left" value={marginLeft} setter={setML} /></>
        }
      </div>
      {/* Border */}
      <div className={s.controlGroup}>
        <span className={s.sectionTitle} style={{ color: BORDER_COLOR_VIZ }}>Border</span>
        <SliderRow label="border-width" value={borderWidth} setter={setBW} max={20} />
        <div className={s.controlGroup}>
          <span className={s.label}>border-style</span>
          <div className={s.buttonGroup}>
            {["solid", "dashed", "dotted", "double"].map((st) => (
              <button key={st} className={`${s.optionBtn} ${borderStyle === st ? s.active : ""}`} onClick={() => setBS(st)}>{st}</button>
            ))}
          </div>
        </div>
        <div className={s.controlGroup}>
          <span className={s.label}>border-color</span>
          <div className={s.colorRow}>
            <input type="color" className={s.colorInput} value={borderColor} onChange={(e) => setBC(e.target.value)} />
            <input type="text" className={s.colorText} value={borderColor} onChange={(e) => setBC(e.target.value)} />
          </div>
        </div>
      </div>
      {/* Padding */}
      <div className={s.controlGroup}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className={s.sectionTitle} style={{ color: PADDING_COLOR }}>Padding</span>
          <button className={`${s.optionBtn} ${linkPadding ? s.active : ""}`} onClick={() => setLinkPadding(!linkPadding)} style={{ fontSize: "0.68rem", padding: "2px 8px" }}>Link</button>
        </div>
        {linkPadding
          ? <SliderRow label="all sides" value={paddingTop} setter={setAllP} />
          : <><SliderRow label="top" value={paddingTop} setter={setPT} /><SliderRow label="right" value={paddingRight} setter={setPR} /><SliderRow label="bottom" value={paddingBottom} setter={setPB} /><SliderRow label="left" value={paddingLeft} setter={setPL} /></>
        }
      </div>
      {/* Content */}
      <div className={s.controlGroup}>
        <span className={s.sectionTitle} style={{ color: CONTENT_COLOR }}>Content Size</span>
        <SliderRow label="width" value={contentWidth} setter={setCW} min={40} max={280} />
        <SliderRow label="height" value={contentHeight} setter={setCH} min={40} max={200} />
      </div>
      {/* Total size readout */}
      <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 12px", fontSize: "0.72rem", fontFamily: "var(--font-mono)", color: "var(--text-2)", display: "flex", flexDirection: "column", gap: 4 }}>
        <span style={{ color: "var(--text-1)", fontWeight: 600 }}>Total size (without margin)</span>
        <span>W: {contentWidth + paddingLeft + paddingRight + borderWidth * 2}px</span>
        <span>H: {contentHeight + paddingTop + paddingBottom + borderWidth * 2}px</span>
      </div>
    </>
  ) : (
    <p style={{ fontSize: "0.78rem", color: "var(--text-3)", margin: 0 }}>Select the box element to view box model controls.</p>
  );

  return (
    <InteractivePlayground
      num="04"
      title="Box Model"
      description="Every element is a box. Adjust margin, border, padding, and content size: click the element to see the controls."
      icon={<BoxSelect size={20} />}
      containerLabel="Box Model"
      containerControls={controls}
      containerStyle={{ display: "flex", alignItems: "center", justifyContent: "center" }}
      containerCSS={containerCSS}
      controlledElements={elements}
      onElementsChange={setElements}
      controlledSelectedId={selectedId}
      onSelectedIdChange={setSelectedId}
    />
  );
}
