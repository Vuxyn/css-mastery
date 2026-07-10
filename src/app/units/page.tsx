"use client";

import { useState, useEffect } from "react";
import { Ruler, RefreshCw } from "lucide-react";
import DocsPage from "@/components/DocsPage";
import s from "../playground.module.css";

const UNITS = ["px", "rem", "em", "%", "vw", "vh"] as const;
type Unit = typeof UNITS[number];

const UNIT_COLORS: Record<Unit, string> = {
  px: "#6366f1",
  rem: "#ec4899",
  em: "#f59e0b",
  "%": "#14b8a6",
  vw: "#3b82f6",
  vh: "#8b5cf6",
};

const gcd = (a: number, b: number): number => {
  return b === 0 ? a : gcd(b, a % b);
};

export default function UnitsPage() {
  // Tabs: units (Comparison), converter (PX to REM), ratio (Ratio Calculator), clamp (Fluid Typography)
  const [activeTab, setActiveTab] = useState<"units" | "converter" | "ratio" | "clamp">("units");
  
  // Device Selection (desktop, tablet, mobile)
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  
  // Unit Comparison States
  const [selectedUnits, setSelectedUnits] = useState<Unit[]>(["px", "rem", "%"]);
  const [pxValue, setPxValue] = useState(200);
  const [remValue, setRemValue] = useState(12);
  const [emValue, setEmValue] = useState(10);
  const [percentValue, setPercentValue] = useState(50);
  const [vwValue, setVwValue] = useState(30);
  const [vhValue, setVhValue] = useState(30);
  const [containerWidth, setContainerWidth] = useState(600);
  const [containerHeight, setContainerHeight] = useState(300);

  // PX to REM Converter States
  const [baseFont, setBaseFont] = useState(16);
  const [convPx, setConvPx] = useState(32);
  const [convRem, setConvRem] = useState(2);
  const [convActiveMode, setConvActiveMode] = useState<"px-to-rem" | "rem-to-px">("px-to-rem");

  // Ratio States
  const [ratioW, setRatioW] = useState(1920);
  const [ratioH, setRatioH] = useState(1080);
  const [targetWidth, setTargetWidth] = useState(400);

  // Fluid Typography States
  const [minView, setMinView] = useState(320);
  const [maxView, setMaxView] = useState(1200);
  const [minFont, setMinFont] = useState(16);
  const [maxFont, setMaxFont] = useState(24);
  const [testViewport, setTestViewport] = useState(768);

  // Convert PX to REM in real time when inputs change
  useEffect(() => {
    if (convActiveMode === "px-to-rem") {
      setConvRem(convPx / baseFont);
    }
  }, [convPx, baseFont, convActiveMode]);

  useEffect(() => {
    if (convActiveMode === "rem-to-px") {
      setConvPx(convRem * baseFont);
    }
  }, [convRem, baseFont, convActiveMode]);

  const toggleUnit = (unit: Unit) => {
    setSelectedUnits((prev) =>
      prev.includes(unit) ? prev.filter((u) => u !== unit) : [...prev, unit]
    );
  };

  const getWidth = (unit: Unit): string => {
    switch (unit) {
      case "px": return `${pxValue}px`;
      case "rem": return `${remValue}rem`;
      case "em": return `${emValue}em`;
      case "%": return `${percentValue}%`;
      case "vw": return `${vwValue}vw`;
      case "vh": return `${vhValue}vh`;
    }
  };

  const unitValues: Record<Unit, string> = {
    px: `${pxValue}px`,
    rem: `${remValue}rem`,
    em: `${emValue}em`,
    "%": `${percentValue}%`,
    vw: `${vwValue}vw`,
    vh: `${vhValue}vh`,
  };

  // GCD and Ratio logic
  const currentGcd = gcd(ratioW, ratioH);
  const simpleW = ratioW / (currentGcd || 1);
  const simpleH = ratioH / (currentGcd || 1);
  const aspectDecimal = ratioW / (ratioH || 1);
  const targetHeight = Math.round(targetWidth / (aspectDecimal || 1));

  // Fluid Typography clamp calculation
  const slope = (maxFont - minFont) / (maxView - minView || 1);
  const slopePercent = slope * 100;
  const intercept = minFont - minView * slope;
  
  const minRem = minFont / baseFont;
  const maxRem = maxFont / baseFont;
  const interceptRem = intercept / baseFont;
  
  const sign = interceptRem >= 0 ? "+" : "-";
  const absIntercept = Math.abs(interceptRem);
  const clampFormula = `clamp(${minRem.toFixed(3)}rem, ${interceptRem.toFixed(3)}rem ${sign} ${slopePercent.toFixed(3)}vw, ${maxRem.toFixed(3)}rem)`;

  // Dynamic font size for preview based on simulated viewport width
  const getSimulatedFontSize = () => {
    if (testViewport <= minView) return minFont;
    if (testViewport >= maxView) return maxFont;
    const currentSize = minFont + (testViewport - minView) * slope;
    return Math.round(currentSize);
  };

  // Generate dynamic CSS block
  const getCSSCode = () => {
    if (activeTab === "units") {
      return `.parent {\n  width: ${containerWidth}px;\n  height: ${containerHeight}px;\n  border: 2px dashed #3f3f46;\n}\n\n` + selectedUnits.map((u) =>
        `.box-${u.replace("%", "percent")} {\n  width: ${unitValues[u]};\n  /* ${u === "px" ? "Fixed pixels: always the same size" :
          u === "rem" ? "Relative to root font size (16px * value)" :
          u === "em" ? "Relative to parent font size" :
          u === "%" ? "Percentage of parent element width" :
          u === "vw" ? "Percentage of viewport width" :
          "Percentage of viewport height"} */\n}`
      ).join("\n\n");
    }
    if (activeTab === "converter") {
      return `/* Base font-size: ${baseFont}px */\n.text-element {\n  font-size: ${convRem.toFixed(3)}rem; /* Equivalent to ${convPx}px */\n}`;
    }
    if (activeTab === "ratio") {
      return `.aspect-box {\n  aspect-ratio: ${simpleW} / ${simpleH};\n  width: ${targetWidth}px;\n  height: ${targetHeight}px; /* Calculated height */\n}`;
    }
    return `/* Fluid typography: font scales between ${minFont}px and ${maxFont}px */\n.fluid-title {\n  font-size: ${clampFormula};\n}`;
  };

  // Generate HTML code
  const getHTMLCode = () => {
    if (activeTab === "units") {
      return `<div class="parent">\n` + selectedUnits.map((u) =>
        `  <div class="box-${u.replace("%", "percent")}">${u}</div>`
      ).join("\n") + `\n</div>`;
    }
    if (activeTab === "converter") {
      return `<p class="text-element">This text font size is ${convRem.toFixed(3)}rem (${convPx}px)</p>`;
    }
    if (activeTab === "ratio") {
      return `<div class="aspect-box">\n  Aspect Ratio: ${simpleW}:${simpleH}\n</div>`;
    }
    return `<h1 class="fluid-title">\n  Fluid Title Text\n</h1>`;
  };

  // Sidebar Controls Tab contents
  const controls = (
    <>
      {/* Tab Menu Header */}
      <div style={{
        display: "flex",
        background: "var(--surface-2)",
        borderRadius: "8px",
        padding: "3px",
        border: "1px solid var(--border)",
        marginBottom: "12px",
      }}>
        {(["units", "converter", "ratio", "clamp"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            style={{
              flex: 1,
              padding: "6px 2px",
              fontSize: "0.62rem",
              fontWeight: 700,
              borderRadius: "6px",
              border: "none",
              background: activeTab === t ? "var(--accent)" : "transparent",
              color: activeTab === t ? "white" : "var(--text-2)",
              cursor: "pointer",
              textTransform: "uppercase",
              letterSpacing: "0.02em",
              transition: "all 0.15s ease",
            }}
          >
            {t === "units" ? "Units" : t === "converter" ? "Convert" : t === "ratio" ? "Ratio" : "Clamp"}
          </button>
        ))}
      </div>

      {activeTab === "units" && (
        <>
          <div className={s.controlGroup}>
            <span className={s.label}>Select Units</span>
            <div className={s.buttonGroup} style={{ flexWrap: "wrap", gap: "4px" }}>
              {UNITS.map((u) => (
                <button
                  key={u}
                  className={`${s.optionBtn} ${selectedUnits.includes(u) ? s.active : ""}`}
                  onClick={() => toggleUnit(u)}
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: selectedUnits.includes(u) ? "white" : UNIT_COLORS[u],
                    fontSize: "0.72rem",
                    padding: "4px 8px",
                  }}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          {selectedUnits.includes("px") && (
            <div className={s.controlGroup}>
              <span className={s.label} style={{ color: UNIT_COLORS.px }}>px value</span>
              <div className={s.rangeRow}>
                <input type="range" className={s.range} min={10} max={500} value={pxValue}
                  onChange={(e) => setPxValue(+e.target.value)} />
                <span className={s.rangeValue} style={{ color: UNIT_COLORS.px }}>{pxValue}px</span>
              </div>
            </div>
          )}
          {selectedUnits.includes("rem") && (
            <div className={s.controlGroup}>
              <span className={s.label} style={{ color: UNIT_COLORS.rem }}>rem value</span>
              <div className={s.rangeRow}>
                <input type="range" className={s.range} min={1} max={30} value={remValue}
                  onChange={(e) => setRemValue(+e.target.value)} />
                <span className={s.rangeValue} style={{ color: UNIT_COLORS.rem }}>{remValue}rem</span>
              </div>
              <span style={{ fontSize: "0.72rem", color: "var(--text-3)" }}>= {remValue * 16}px (at 1rem=16px)</span>
            </div>
          )}
          {selectedUnits.includes("em") && (
            <div className={s.controlGroup}>
              <span className={s.label} style={{ color: UNIT_COLORS.em }}>em value</span>
              <div className={s.rangeRow}>
                <input type="range" className={s.range} min={1} max={30} value={emValue}
                  onChange={(e) => setEmValue(+e.target.value)} />
                <span className={s.rangeValue} style={{ color: UNIT_COLORS.em }}>{emValue}em</span>
              </div>
            </div>
          )}
          {selectedUnits.includes("%") && (
            <div className={s.controlGroup}>
              <span className={s.label} style={{ color: UNIT_COLORS["%"] }}>% value</span>
              <div className={s.rangeRow}>
                <input type="range" className={s.range} min={1} max={100} value={percentValue}
                  onChange={(e) => setPercentValue(+e.target.value)} />
                <span className={s.rangeValue} style={{ color: UNIT_COLORS["%"] }}>{percentValue}%</span>
              </div>
            </div>
          )}
          {selectedUnits.includes("vw") && (
            <div className={s.controlGroup}>
              <span className={s.label} style={{ color: UNIT_COLORS.vw }}>vw value</span>
              <div className={s.rangeRow}>
                <input type="range" className={s.range} min={1} max={100} value={vwValue}
                  onChange={(e) => setVwValue(+e.target.value)} />
                <span className={s.rangeValue} style={{ color: UNIT_COLORS.vw }}>{vwValue}vw</span>
              </div>
            </div>
          )}
          {selectedUnits.includes("vh") && (
            <div className={s.controlGroup}>
              <span className={s.label} style={{ color: UNIT_COLORS.vh }}>vh value</span>
              <div className={s.rangeRow}>
                <input type="range" className={s.range} min={1} max={100} value={vhValue}
                  onChange={(e) => setVhValue(+e.target.value)} />
                <span className={s.rangeValue} style={{ color: UNIT_COLORS.vh }}>{vhValue}vh</span>
              </div>
            </div>
          )}

          <div className={s.controlGroup}>
            <span className={s.label}>Container width (parent)</span>
            <div className={s.rangeRow}>
              <input type="range" className={s.range} min={200} max={800} value={containerWidth}
                onChange={(e) => setContainerWidth(+e.target.value)} />
              <span className={s.rangeValue}>{containerWidth}px</span>
            </div>
          </div>

          <div className={s.controlGroup}>
            <span className={s.label}>Container height (parent)</span>
            <div className={s.rangeRow}>
              <input type="range" className={s.range} min={100} max={600} value={containerHeight}
                onChange={(e) => setContainerHeight(+e.target.value)} />
              <span className={s.rangeValue}>{containerHeight}px</span>
            </div>
          </div>
        </>
      )}

      {activeTab === "converter" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div className={s.controlGroup}>
            <span className={s.label}>Base Font Size</span>
            <input
              type="number"
              value={baseFont}
              onChange={(e) => setBaseFont(Math.max(1, +e.target.value))}
              style={{
                background: "var(--surface-3)",
                border: "1px solid var(--border)",
                borderRadius: "6px",
                color: "var(--text-1)",
                padding: "6px 10px",
                fontSize: "0.82rem",
              }}
            />
          </div>

          <div className={s.controlGroup}>
            <span className={s.label}>PX Value</span>
            <input
              type="number"
              value={convPx}
              onFocus={() => setConvActiveMode("px-to-rem")}
              onChange={(e) => {
                setConvActiveMode("px-to-rem");
                setConvPx(+e.target.value);
              }}
              style={{
                background: "var(--surface-3)",
                border: convActiveMode === "px-to-rem" ? "1px solid var(--accent)" : "1px solid var(--border)",
                borderRadius: "6px",
                color: "var(--text-1)",
                padding: "6px 10px",
                fontSize: "0.82rem",
              }}
            />
          </div>

          <div className={s.controlGroup}>
            <span className={s.label}>REM / EM Value</span>
            <input
              type="number"
              step="0.05"
              value={convRem}
              onFocus={() => setConvActiveMode("rem-to-px")}
              onChange={(e) => {
                setConvActiveMode("rem-to-px");
                setConvRem(+e.target.value);
              }}
              style={{
                background: "var(--surface-3)",
                border: convActiveMode === "rem-to-px" ? "1px solid var(--accent)" : "1px solid var(--border)",
                borderRadius: "6px",
                color: "var(--text-1)",
                padding: "6px 10px",
                fontSize: "0.82rem",
              }}
            />
          </div>

          <div style={{
            padding: "10px",
            background: "var(--surface-2)",
            borderRadius: "6px",
            fontSize: "0.72rem",
            color: "var(--text-2)",
            lineHeight: "1.4",
            border: "1px dashed var(--border)",
          }}>
            <span style={{ fontWeight: 600, color: "var(--text-1)", display: "block", marginBottom: "4px" }}>Formula:</span>
            REM = PX / Base font-size
            <br />
            {convPx}px / {baseFont}px = {convRem.toFixed(3)}rem
          </div>
        </div>
      )}

      {activeTab === "ratio" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ display: "flex", gap: "6px" }}>
            <div className={s.controlGroup} style={{ flex: 1 }}>
              <span className={s.label}>Width (px)</span>
              <input
                type="number"
                value={ratioW}
                onChange={(e) => setRatioW(Math.max(1, +e.target.value))}
                style={{
                  background: "var(--surface-3)",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  color: "var(--text-1)",
                  padding: "6px",
                  fontSize: "0.82rem",
                  width: "100%",
                }}
              />
            </div>
            <div className={s.controlGroup} style={{ flex: 1 }}>
              <span className={s.label}>Height (px)</span>
              <input
                type="number"
                value={ratioH}
                onChange={(e) => setRatioH(Math.max(1, +e.target.value))}
                style={{
                  background: "var(--surface-3)",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  color: "var(--text-1)",
                  padding: "6px",
                  fontSize: "0.82rem",
                  width: "100%",
                }}
              />
            </div>
          </div>

          <div className={s.controlGroup}>
            <span className={s.label}>Target Width (px)</span>
            <div className={s.rangeRow}>
              <input
                type="range"
                className={s.range}
                min={100}
                max={600}
                value={targetWidth}
                onChange={(e) => setTargetWidth(+e.target.value)}
              />
              <span className={s.rangeValue}>{targetWidth}px</span>
            </div>
          </div>

          <div style={{
            padding: "10px",
            background: "var(--surface-2)",
            borderRadius: "6px",
            fontSize: "0.72rem",
            color: "var(--text-2)",
            lineHeight: "1.4",
            border: "1px dashed var(--border)",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}>
            <div>
              <span style={{ fontWeight: 600, color: "var(--text-1)" }}>Simplified Ratio:</span> {simpleW}:{simpleH}
            </div>
            <div>
              <span style={{ fontWeight: 600, color: "var(--text-1)" }}>Calculated Height:</span> {targetHeight}px
            </div>
            <div>
              <span style={{ fontWeight: 600, color: "var(--text-1)" }}>aspect-ratio:</span> {simpleW} / {simpleH}
            </div>
          </div>
        </div>
      )}

      {activeTab === "clamp" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ display: "flex", gap: "6px" }}>
            <div className={s.controlGroup} style={{ flex: 1 }}>
              <span className={s.label}>Min Viewport</span>
              <input
                type="number"
                value={minView}
                onChange={(e) => setMinView(Math.max(1, +e.target.value))}
                style={{
                  background: "var(--surface-3)",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  color: "var(--text-1)",
                  padding: "6px",
                  fontSize: "0.82rem",
                  width: "100%",
                }}
              />
            </div>
            <div className={s.controlGroup} style={{ flex: 1 }}>
              <span className={s.label}>Max Viewport</span>
              <input
                type="number"
                value={maxView}
                onChange={(e) => setMaxView(Math.max(1, +e.target.value))}
                style={{
                  background: "var(--surface-3)",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  color: "var(--text-1)",
                  padding: "6px",
                  fontSize: "0.82rem",
                  width: "100%",
                }}
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: "6px" }}>
            <div className={s.controlGroup} style={{ flex: 1 }}>
              <span className={s.label}>Min Font (px)</span>
              <input
                type="number"
                value={minFont}
                onChange={(e) => setMinFont(Math.max(1, +e.target.value))}
                style={{
                  background: "var(--surface-3)",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  color: "var(--text-1)",
                  padding: "6px",
                  fontSize: "0.82rem",
                  width: "100%",
                }}
              />
            </div>
            <div className={s.controlGroup} style={{ flex: 1 }}>
              <span className={s.label}>Max Font (px)</span>
              <input
                type="number"
                value={maxFont}
                onChange={(e) => setMaxFont(Math.max(1, +e.target.value))}
                style={{
                  background: "var(--surface-3)",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  color: "var(--text-1)",
                  padding: "6px",
                  fontSize: "0.82rem",
                  width: "100%",
                }}
              />
            </div>
          </div>

          <div className={s.controlGroup}>
            <span className={s.label}>Test Viewport Width (px)</span>
            <div className={s.rangeRow}>
              <input
                type="range"
                className={s.range}
                min={minView - 50}
                max={maxView + 50}
                value={testViewport}
                onChange={(e) => setTestViewport(+e.target.value)}
              />
              <span className={s.rangeValue}>{testViewport}px</span>
            </div>
          </div>

          <div style={{
            padding: "10px",
            background: "var(--surface-2)",
            borderRadius: "6px",
            fontSize: "0.7rem",
            color: "var(--text-2)",
            lineHeight: "1.45",
            border: "1px dashed var(--border)",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}>
            <div>
              <span style={{ fontWeight: 600, color: "var(--text-1)" }}>Slope:</span> {slopePercent.toFixed(3)}vw
            </div>
            <div>
              <span style={{ fontWeight: 600, color: "var(--text-1)" }}>Calculated Size:</span> {getSimulatedFontSize()}px
            </div>
            <div style={{ wordBreak: "break-all" }}>
              <span style={{ fontWeight: 600, color: "var(--text-1)", display: "block" }}>clamp formula:</span>
              <code style={{ color: "var(--accent)" }}>{clampFormula}</code>
            </div>
          </div>
        </div>
      )}
    </>
  );

  // Responsive device frame wrapper
  const renderDeviceFrame = (content: React.ReactNode) => {
    if (device === "desktop") {
      return (
        <div style={{ width: "100%", transition: "all 0.3s ease", display: "flex", justifyContent: "center" }}>
          {content}
        </div>
      );
    }

    const isMobile = device === "mobile";
    const frameWidth = `${containerWidth + 24}px`;
    const frameHeight = `${containerHeight + 48}px`;

    return (
      <div style={{
        width: frameWidth,
        height: frameHeight,
        border: "12px solid #18181b",
        borderRadius: isMobile ? "36px" : "20px",
        background: "#09090b",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.3s ease",
        margin: "12px auto",
      }}>
        {/* Notch */}
        {isMobile && (
          <div style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "120px",
            height: "18px",
            background: "#18181b",
            borderRadius: "0 0 12px 12px",
            zIndex: 100,
          }} />
        )}
        {/* Screen container */}
        <div style={{
          flex: 1,
          overflowY: "auto",
          padding: "24px 16px 16px",
          width: "100%",
          height: "100%",
          backgroundImage: "radial-gradient(rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}>
          <div style={{
            fontSize: "0.62rem",
            color: "var(--text-3)",
            fontFamily: "var(--font-mono)",
            textAlign: "center",
            marginBottom: "12px",
          }}>
            {isMobile 
              ? `Mobile View: ${containerWidth}px x ${containerHeight}px` 
              : `Tablet View: ${containerWidth}px x ${containerHeight}px`}
          </div>
          {content}
        </div>
      </div>
    );
  };

  // Preview elements switcher based on activeTab
  const getPreviewContent = () => {
    if (activeTab === "units") {
      return (
        <div style={{
          width: `${containerWidth}px`,
          height: `${containerHeight}px`,
          maxWidth: "100%",
          background: "var(--surface-2)",
          border: "2px dashed var(--border-2)",
          borderRadius: "12px",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          transition: "all 0.2s ease",
          overflowY: "auto",
        }}>
          <div style={{ fontSize: "0.7rem", color: "var(--text-3)", fontFamily: "var(--font-mono)", marginBottom: "4px" }}>
            parent: {containerWidth}px x {containerHeight}px
          </div>

          {selectedUnits.map((unit) => (
            <div key={unit} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <div style={{
                width: getWidth(unit),
                maxWidth: "100%",
                height: "44px",
                background: UNIT_COLORS[unit] + "25",
                border: `2px solid ${UNIT_COLORS[unit]}`,
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 12px",
                color: UNIT_COLORS[unit],
                fontFamily: "var(--font-mono)",
                fontWeight: 700,
                fontSize: "0.82rem",
                transition: "width 0.2s ease",
                overflow: "hidden",
                whiteSpace: "nowrap",
              }}>
                <span>{unit}</span>
                <span style={{ opacity: 0.7, fontSize: "0.72rem" }}>{unitValues[unit]}</span>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (activeTab === "converter") {
      // Visual diagram preview for PX -> REM conversion
      return (
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
          background: "var(--surface-2)",
          padding: "32px",
          borderRadius: "12px",
          border: "1px solid var(--border)",
          width: "100%",
          maxWidth: "600px",
        }}>
          <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-2)" }}>Visual Conversion Diagram</span>
          
          <div style={{ display: "flex", alignItems: "center", justifyItems: "center", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
            <div style={{
              background: UNIT_COLORS.px + "20",
              border: `2px solid ${UNIT_COLORS.px}`,
              borderRadius: "8px",
              padding: "16px 24px",
              textAlign: "center",
              minWidth: "100px",
            }}>
              <span style={{ fontSize: "0.72rem", color: "var(--text-3)", display: "block", fontFamily: "var(--font-mono)" }}>PIXELS</span>
              <span style={{ fontSize: "1.5rem", fontWeight: 800, color: UNIT_COLORS.px, fontFamily: "var(--font-mono)" }}>{convPx}px</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontSize: "0.62rem", color: "var(--text-3)", fontWeight: 700, fontFamily: "var(--font-mono)" }}>divide by base ({baseFont}px)</span>
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <div style={{ width: "24px", height: "2px", background: "var(--border-2)" }} />
                <div style={{ background: "var(--surface-3)", padding: "4px 8px", borderRadius: "50%", border: "1px solid var(--border)" }}>
                  <RefreshCw size={12} />
                </div>
                <div style={{ width: "24px", height: "2px", background: "var(--border-2)" }} />
              </div>
            </div>

            <div style={{
              background: UNIT_COLORS.rem + "20",
              border: `2px solid ${UNIT_COLORS.rem}`,
              borderRadius: "8px",
              padding: "16px 24px",
              textAlign: "center",
              minWidth: "100px",
            }}>
              <span style={{ fontSize: "0.72rem", color: "var(--text-3)", display: "block", fontFamily: "var(--font-mono)" }}>REMS</span>
              <span style={{ fontSize: "1.5rem", fontWeight: 800, color: UNIT_COLORS.rem, fontFamily: "var(--font-mono)" }}>{convRem.toFixed(3)}rem</span>
            </div>
          </div>

          <div style={{ fontSize: "0.78rem", color: "var(--text-2)", textAlign: "center", maxWidth: "400px", lineHeight: "1.5" }}>
            REMs are relative to root font-size. An element styled with <code style={{ color: UNIT_COLORS.rem }}>{convRem.toFixed(2)}rem</code> will render exactly at <code style={{ color: UNIT_COLORS.px }}>{convPx}px</code>.
          </div>
        </div>
      );
    }

    if (activeTab === "ratio") {
      // Live aspect-ratio scaling schematic preview
      return (
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
          background: "var(--surface-2)",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid var(--border)",
          width: "100%",
          maxWidth: "600px",
        }}>
          <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-2)" }}>Aspect Ratio Scaler Schematic</span>
          
          <div style={{
            position: "relative",
            width: `${targetWidth}px`,
            height: `${targetHeight}px`,
            background: "rgba(99, 102, 241, 0.08)",
            border: "2px dashed var(--accent)",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            transition: "all 0.2s ease",
            overflow: "hidden",
            boxShadow: "inset 0 0 20px rgba(99, 102, 241, 0.15)",
          }}>
            {/* Blueprint grid lines */}
            <div style={{ position: "absolute", inset: 0, borderLeft: "1px dashed rgba(99,102,241,0.06)", left: "50%" }} />
            <div style={{ position: "absolute", inset: 0, borderTop: "1px dashed rgba(99,102,241,0.06)", top: "50%" }} />
            
            <span style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--accent)", zIndex: 5, fontFamily: "var(--font-mono)" }}>
              {simpleW}:{simpleH}
            </span>
            <span style={{ fontSize: "0.68rem", color: "var(--text-3)", zIndex: 5, fontFamily: "var(--font-mono)", marginTop: "4px" }}>
              aspect-ratio: {simpleW} / {simpleH}
            </span>

            {/* Width and height labels */}
            <div style={{ position: "absolute", bottom: "4px", left: "50%", transform: "translateX(-50%)", fontSize: "0.65rem", fontFamily: "var(--font-mono)", color: "var(--text-2)", background: "var(--surface-3)", padding: "1px 5px", borderRadius: "3px" }}>
              w: {targetWidth}px
            </div>
            <div style={{ position: "absolute", right: "4px", top: "50%", transform: "translateY(-50%) rotate(90deg)", transformOrigin: "right center", fontSize: "0.65rem", fontFamily: "var(--font-mono)", color: "var(--text-2)", background: "var(--surface-3)", padding: "1px 5px", borderRadius: "3px", marginRight: "10px" }}>
              h: {targetHeight}px
            </div>
          </div>

          <span style={{ fontSize: "0.7rem", color: "var(--text-3)" }}>
            Drag target width range slider in sidebar to scale proportionally.
          </span>
        </div>
      );
    }

    if (activeTab === "clamp") {
      // Fluid Typography live clamp scaling simulator preview
      const currentFontSize = getSimulatedFontSize();
      return (
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          background: "var(--surface-2)",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid var(--border)",
          width: "100%",
          maxWidth: "600px",
        }}>
          <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-2)" }}>Fluid Typography Live Simulator</span>

          <div style={{
            width: "100%",
            padding: "16px",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            background: "var(--surface-3)",
            textAlign: "center",
          }}>
            <div style={{
              fontSize: "0.65rem",
              fontFamily: "var(--font-mono)",
              color: "var(--text-3)",
              marginBottom: "12px",
              display: "flex",
              justifyContent: "space-between",
            }}>
              <span>Simulated Viewport: {testViewport}px</span>
              <span>Rendered Font Size: {currentFontSize}px</span>
            </div>
            <h2 style={{
              margin: "20px 0",
              fontSize: `${currentFontSize}px`,
              fontWeight: 800,
              color: "white",
              lineHeight: "1.2",
              transition: "font-size 0.05s ease",
            }}>
              Fluid Responsive Text
            </h2>
          </div>

          <div style={{ fontSize: "0.74rem", color: "var(--text-2)", lineHeight: "1.5", textAlign: "left", width: "100%" }}>
            At viewports smaller than <code style={{ color: "var(--accent)" }}>{minView}px</code>, the text locks at <code style={{ color: "var(--accent)" }}>{minFont}px</code>.
            At viewports larger than <code style={{ color: "var(--accent)" }}>{maxView}px</code>, it locks at <code style={{ color: "var(--accent)" }}>{maxFont}px</code>.
            In between, it scales smoothly along the viewport width.
          </div>
        </div>
      );
    }

    return null;
  };

  const preview = (
    <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
      {getPreviewContent()}
    </div>
  );

  return (
    <DocsPage
      num="06"
      title="Responsive Units"
      description="Compare px, rem, em, %, vw, and vh side by side or calculate aspect ratios, conversions, and fluid clamp typography."
      icon={<Ruler size={20} />}
      controls={controls}
      preview={
        <div style={{ display: "flex", flexDirection: "column", width: "100%", alignItems: "center" }}>
          {/* Device Selection Bar */}
          {activeTab === "units" && (
            <div style={{
              display: "flex",
              gap: "8px",
              marginBottom: "16px",
              background: "var(--surface-2)",
              padding: "4px 8px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
            }}>
              {(["desktop", "tablet", "mobile"] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => {
                    setDevice(d);
                    if (d === "mobile") {
                      setContainerWidth(375);
                      setContainerHeight(540);
                    } else if (d === "tablet") {
                      setContainerWidth(768);
                      setContainerHeight(480);
                    } else {
                      setContainerWidth(800);
                      setContainerHeight(350);
                    }
                  }}
                  style={{
                    padding: "6px 12px",
                    fontSize: "0.75rem",
                    borderRadius: "6px",
                    border: "none",
                    background: device === d ? "var(--accent)" : "transparent",
                    color: device === d ? "white" : "var(--text-2)",
                    cursor: "pointer",
                    fontWeight: 600,
                    textTransform: "capitalize",
                    transition: "all 0.15s ease",
                  }}
                >
                  {d}
                </button>
              ))}
            </div>
          )}
          {activeTab === "units" ? renderDeviceFrame(preview) : preview}
        </div>
      }
      cssCode={getCSSCode()}
      htmlCode={getHTMLCode()}
    />
  );
}
