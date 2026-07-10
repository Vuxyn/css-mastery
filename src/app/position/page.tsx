"use client";

import { useState, useCallback, useEffect } from "react";
import { MapPin } from "lucide-react";
import InteractivePlayground, { PlaygroundElement } from "@/components/InteractivePlayground";
import s from "../playground.module.css";

const POSITIONS = ["static", "relative", "absolute", "fixed", "sticky"] as const;
type Position = typeof POSITIONS[number];

const DESCRIPTIONS: Record<Position, string> = {
  static: "Default position. Rendered in normal document flow. Ignores top, left, right, bottom.",
  relative: "Offset relative to its normal position. Neighbors are NOT affected by its shifts.",
  absolute: "Positioned relative to the nearest positioned ancestor (the container). Removed from normal flow.",
  fixed: "Positioned relative to the screen viewport. Stays in the exact same place during scroll.",
  sticky: "Behaves like relative until it hits a scroll threshold, then acts like fixed (try scrolling).",
};

const DEFAULT_ELEMENTS: PlaygroundElement[] = [
  {
    id: "sibling-a",
    type: "div",
    content: "Sibling A",
    styles: {
      width: "100%",
      height: "50px",
      background: "rgba(20,184,166,0.02)",
      border: "1px dashed #14b8a6",
      borderRadius: "0px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#14b8a6",
      fontFamily: "var(--font-mono)",
      fontSize: "0.75rem",
      flexShrink: "0",
    },
  },
  {
    id: "target-box",
    type: "div",
    content: "Target Box",
    styles: {
      position: "static",
      width: "110px",
      height: "72px",
      background: "rgba(99,102,241,0.02)",
      border: "1px dashed #6366f1",
      borderRadius: "0px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#6366f1",
      fontWeight: "700",
      fontFamily: "var(--font-mono)",
      fontSize: "0.85rem",
      flexShrink: "0",
    },
  },
  {
    id: "sibling-b",
    type: "div",
    content: "Sibling B",
    styles: {
      width: "100%",
      height: "50px",
      background: "rgba(236,72,153,0.02)",
      border: "1px dashed #ec4899",
      borderRadius: "0px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#ec4899",
      fontFamily: "var(--font-mono)",
      fontSize: "0.75rem",
      flexShrink: "0",
    },
  },
  {
    id: "scroll-helper",
    type: "div",
    content: "↓ Scroll container to see sticky behavior ↓",
    styles: {
      width: "100%",
      height: "250px",
      background: "rgba(255,255,255,0.01)",
      border: "1px dashed rgba(255,255,255,0.06)",
      borderRadius: "0px",
      display: "none",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--text-3)",
      fontFamily: "var(--font-mono)",
      fontSize: "0.72rem",
      flexShrink: "0",
    },
  },
];

export default function PositionPage() {
  const [elements, setElements] = useState<PlaygroundElement[]>(DEFAULT_ELEMENTS);
  const [selectedId, setSelectedId] = useState<string | null>("target-box");
  const [pos, setPos] = useState<Position>("static");
  const [top, setTop] = useState(20);
  const [left, setLeft] = useState(20);
  const [zIndex, setZIndex] = useState(1);

  const applyPosition = useCallback((
    positionVal = pos,
    topVal = top,
    leftVal = left,
    zIndexVal = zIndex
  ) => {
    if (!selectedId) return;
    setElements((prev) => prev.map((el) => {
      if (el.id === selectedId) {
        const stylePatch: Record<string, string> = { position: positionVal };
        if (positionVal !== "static") {
          stylePatch.top = `${topVal}px`;
          stylePatch.left = `${leftVal}px`;
          stylePatch.zIndex = String(zIndexVal);
        }
        const newStyles = { ...el.styles, ...stylePatch };
        if (positionVal === "static") {
          delete newStyles.top;
          delete newStyles.left;
          delete newStyles.zIndex;
        }
        return {
          ...el,
          styles: newStyles,
        };
      }
      return el;
    }));
  }, [selectedId, pos, top, left, zIndex]);


  // Sync state if selected element positioning styling changes externally (e.g. from modal)
  useEffect(() => {
    if (!selectedId) return;
    const el = elements.find((e) => e.id === selectedId);
    if (!el) return;

    if (el.styles.position) {
      setPos(el.styles.position as Position);
    }
    const tVal = parseInt(el.styles.top || "", 10);
    if (!isNaN(tVal)) setTop(tVal);
    const lVal = parseInt(el.styles.left || "", 10);
    if (!isNaN(lVal)) setLeft(lVal);
    const zVal = parseInt(el.styles.zIndex || "", 10);
    if (!isNaN(zVal)) setZIndex(zVal);
  }, [selectedId, elements]);

  // Show or hide the scroll helper spacing depending on whether position is 'sticky'
  useEffect(() => {
    setElements((prev) => prev.map((el) => {
      if (el.id === "scroll-helper") {
        return {
          ...el,
          styles: {
            ...el.styles,
            display: pos === "sticky" ? "flex" : "none",
          },
        };
      }
      return el;
    }));
  }, [pos]);

  const updatePos = (v: Position) => {
    setPos(v);
    applyPosition(v);
  };
  const updateTop = (v: number) => {
    setTop(v);
    applyPosition(undefined, v);
  };
  const updateLeft = (v: number) => {
    setLeft(v);
    applyPosition(undefined, undefined, v);
  };
  const updateZIndex = (v: number) => {
    setZIndex(v);
    applyPosition(undefined, undefined, undefined, v);
  };

  const isOffsetable = pos !== "static";

  const containerCSS = `.container {
  position: relative; /* Set containing block relative */
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 100%;
  overflow-y: auto; /* Required for sticky scroll demonstration */
  transform: translate(0, 0); /* Contain fixed positioning */
}`;

  const renderCanvasOverlay = (els: PlaygroundElement[], selId: string | null) => {
    // Only show guides if target-box is selected
    if (selId !== "target-box") return null;

    const target = els.find((el) => el.id === "target-box");
    if (!target) return null;

    const wStr = target.styles.width || "110px";
    const hStr = target.styles.height || "72px";
    const wVal = parseInt(wStr, 10) || 110;
    const hVal = parseInt(hStr, 10) || 72;

    const badgeStyle: React.CSSProperties = {
      position: "absolute",
      background: "var(--surface-3)",
      border: "1px solid var(--accent)",
      color: "var(--accent)",
      fontSize: "0.62rem",
      fontFamily: "var(--font-mono)",
      padding: "2px 6px",
      borderRadius: "4px",
      pointerEvents: "none",
      zIndex: 100,
      whiteSpace: "nowrap",
      boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
      transform: "translate(-50%, -50%)",
    };

    if (pos === "relative") {
      const origTop = 110;
      const origLeft = 24;

      const destTop = origTop + top;
      const destLeft = origLeft + left;

      return (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}>
          {/* Ghost Box Outline */}
          <div
            style={{
              position: "absolute",
              top: `${origTop}px`,
              left: `${origLeft}px`,
              width: `${wVal}px`,
              height: `${hVal}px`,
              border: "2px dashed rgba(99, 102, 241, 0.4)",
              background: "rgba(99, 102, 241, 0.03)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(99, 102, 241, 0.4)",
              fontSize: "0.65rem",
              fontFamily: "var(--font-mono)",
            }}
          >
            original slot
          </div>

          {/* Vertical Guideline (Top offset) */}
          {top !== 0 && (
            <>
              <div
                style={{
                  position: "absolute",
                  left: `${destLeft + wVal / 2}px`,
                  top: `${top > 0 ? origTop + hVal / 2 : destTop + hVal / 2}px`,
                  height: `${Math.abs(top)}px`,
                  width: "0px",
                  borderLeft: "1px dashed var(--accent)",
                }}
              />
              <span
                style={{
                  ...badgeStyle,
                  left: `${destLeft + wVal / 2}px`,
                  top: `${origTop + hVal / 2 + top / 2}px`,
                }}
              >
                top: {top}px
              </span>
            </>
          )}

          {/* Horizontal Guideline (Left offset) */}
          {left !== 0 && (
            <>
              <div
                style={{
                  position: "absolute",
                  top: `${destTop + hVal / 2}px`,
                  left: `${left > 0 ? origLeft + wVal / 2 : destLeft + wVal / 2}px`,
                  width: `${Math.abs(left)}px`,
                  height: "0px",
                  borderTop: "1px dashed var(--accent)",
                }}
              />
              <span
                style={{
                  ...badgeStyle,
                  left: `${origLeft + wVal / 2 + left / 2}px`,
                  top: `${destTop + hVal / 2}px`,
                }}
              >
                left: {left}px
              </span>
            </>
          )}
        </div>
      );
    }

    if (pos === "absolute" || pos === "fixed") {
      const destTop = top;
      const destLeft = left;

      return (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}>
          {/* Vertical offset to container top border */}
          {true && (
            <>
              <div
                style={{
                  position: "absolute",
                  left: `${destLeft + wVal / 2}px`,
                  top: `${destTop > 0 ? 0 : destTop}px`,
                  height: `${Math.abs(destTop)}px`,
                  width: "0px",
                  borderLeft: "1px dashed var(--accent)",
                }}
              />
              <span
                style={{
                  ...badgeStyle,
                  left: `${destLeft + wVal / 2}px`,
                  top: `${destTop / 2}px`,
                }}
              >
                top: {destTop}px
              </span>
            </>
          )}

          {/* Horizontal offset to container left border */}
          {true && (
            <>
              <div
                style={{
                  position: "absolute",
                  top: `${destTop + hVal / 2}px`,
                  left: `${destLeft > 0 ? 0 : destLeft}px`,
                  width: `${Math.abs(destLeft)}px`,
                  height: "0px",
                  borderTop: "1px dashed var(--accent)",
                }}
              />
              <span
                style={{
                  ...badgeStyle,
                  left: `${destLeft / 2}px`,
                  top: `${destTop + hVal / 2}px`,
                }}
              >
                left: {destLeft}px
              </span>
            </>
          )}
        </div>
      );
    }

    if (pos === "sticky") {
      return (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: `${top}px`,
              borderTop: "2px dashed #ec4899",
              opacity: 0.8,
            }}
          />
          <span
            style={{
              ...badgeStyle,
              borderColor: "#ec4899",
              color: "#ec4899",
              left: "120px",
              top: `${top}px`,
              transform: "translate(-50%, -100%) translateY(-4px)",
            }}
          >
            sticky scroll boundary (top: {top}px)
          </span>
        </div>
      );
    }

    return null;
  };

  const controls = (
    <>
      <div className={s.controlGroup}>
        <span className={s.label}>position</span>
        <div className={s.buttonGroup} style={{ flexWrap: "wrap", gap: "4px" }}>
          {POSITIONS.map((p) => (
            <button
              key={p}
              className={`${s.optionBtn} ${pos === p ? s.active : ""}`}
              onClick={() => updatePos(p)}
            >
              {p}
            </button>
          ))}
        </div>
        <div style={{
          marginTop: "8px",
          padding: "10px 12px",
          background: "var(--surface-2)",
          borderRadius: "8px",
          fontSize: "0.76rem",
          color: "var(--text-2)",
          lineHeight: "1.5",
        }}>
          {DESCRIPTIONS[pos]}
        </div>
      </div>

      {isOffsetable && (
        <>
          <div className={s.controlGroup}>
            <span className={s.label}>top</span>
            <div className={s.rangeRow}>
              <input
                type="range"
                className={s.range}
                min={-50}
                max={150}
                value={top}
                onChange={(e) => updateTop(+e.target.value)}
              />
              <span className={s.rangeValue}>{top}px</span>
            </div>
          </div>
          <div className={s.controlGroup}>
            <span className={s.label}>left</span>
            <div className={s.rangeRow}>
              <input
                type="range"
                className={s.range}
                min={-50}
                max={150}
                value={left}
                onChange={(e) => updateLeft(+e.target.value)}
              />
              <span className={s.rangeValue}>{left}px</span>
            </div>
          </div>
          <div className={s.controlGroup}>
            <span className={s.label}>z-index</span>
            <div className={s.rangeRow}>
              <input
                type="range"
                className={s.range}
                min={-1}
                max={10}
                value={zIndex}
                onChange={(e) => updateZIndex(+e.target.value)}
              />
              <span className={s.rangeValue}>{zIndex}</span>
            </div>
          </div>
        </>
      )}
    </>
  );

  return (
    <InteractivePlayground
      num="03"
      title="Positioning"
      description="Place elements precisely in flow or outside flow. Modify settings in the sidebar or click elements directly."
      icon={<MapPin size={20} />}
      containerLabel="Position"
      containerControls={controls}
      containerStyle={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        overflowY: "auto",
        maxHeight: "100%",
        padding: "48px 24px 24px 24px",
        transform: "translate(0, 0)", // Contains position: fixed inside the container!
      }}
      containerCSS={containerCSS}
      controlledElements={elements}
      onElementsChange={setElements}
      controlledSelectedId={selectedId}
      onSelectedIdChange={setSelectedId}
      canvasOverlay={renderCanvasOverlay}
    />
  );
}
