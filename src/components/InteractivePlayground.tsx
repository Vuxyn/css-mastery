"use client";

import React, { useState, useCallback, useEffect } from "react";
import { Trash2, Plus, Copy, Check, ChevronDown, ChevronUp, MousePointerClick, X } from "lucide-react";

// ─── Types ────────────────────────────────────────────
export interface PlaygroundElement {
  id: string;
  type: "div" | "p" | "h2" | "button" | "span";
  content: string;
  styles: Record<string, string>;
  hoverStyles?: Record<string, string>;
  activeStyles?: Record<string, string>;
  children?: PlaygroundElement[];
}

// ─── Element Presets ──────────────────────────────────
const PRESETS: Record<string, { label: string; defaultContent: string; defaultStyles: Record<string, string> }> = {
  div: {
    label: "Div",
    defaultContent: "",
    defaultStyles: {
      width: "72px",
      height: "72px",
      background: "rgba(99, 102, 241, 0.01)",
      border: "1px dashed rgba(255, 255, 255, 0.06)",
      borderRadius: "0px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#6366f1",
      fontWeight: "700",
      fontFamily: "var(--font-mono)",
      fontSize: "1rem",
      flexShrink: "0",
    },
  },
  p: {
    label: "Text",
    defaultContent: "Hello world",
    defaultStyles: {
      padding: "6px 10px",
      color: "#a1a1aa",
      fontSize: "0.85rem",
      margin: "0",
      lineHeight: "1.5",
    },
  },
  h2: {
    label: "Heading",
    defaultContent: "Heading",
    defaultStyles: {
      fontSize: "1.2rem",
      fontWeight: "700",
      color: "#fafafa",
      margin: "0",
      letterSpacing: "-0.01em",
    },
  },
  button: {
    label: "Button",
    defaultContent: "Click me",
    defaultStyles: {
      padding: "6px 14px",
      background: "#6366f1",
      color: "white",
      borderRadius: "6px",
      border: "none",
      cursor: "default",
      fontSize: "0.8rem",
      fontWeight: "600",
      fontFamily: "inherit",
      flexShrink: "0",
    },
  },
  span: {
    label: "Badge",
    defaultContent: "Badge",
    defaultStyles: {
      padding: "3px 8px",
      background: "rgba(245,158,11,0.1)",
      color: "#f59e0b",
      borderRadius: "999px",
      border: "1px solid rgba(245,158,11,0.2)",
      fontSize: "0.72rem",
      fontWeight: "600",
      flexShrink: "0",
    },
  },
};

// ─── Property Groups ──────────────────────────────────
interface PropDef {
  key: string; label: string;
  type: "text" | "color" | "select" | "range";
  options?: string[]; min?: number; max?: number; step?: number;
  placeholder?: string;
}
interface PropGroup { label: string; props: PropDef[] }

const PROP_GROUPS: PropGroup[] = [
  {
    label: "Sizing", props: [
      { key: "width", label: "width", type: "text", placeholder: "80px / auto / 100%" },
      { key: "height", label: "height", type: "text", placeholder: "80px / auto" },
      { key: "minWidth", label: "min-width", type: "text", placeholder: "0 / 100px" },
      { key: "minHeight", label: "min-height", type: "text", placeholder: "0 / 100px" },
    ],
  },
  {
    label: "Spacing", props: [
      { key: "padding", label: "padding", type: "text", placeholder: "8px / 4px 12px" },
      { key: "margin", label: "margin", type: "text", placeholder: "0 / auto / 8px" },
      { key: "gap", label: "gap", type: "text", placeholder: "8px" },
    ],
  },
  {
    label: "Display", props: [
      { key: "display", label: "display", type: "select", options: ["", "block", "flex", "inline", "inline-flex", "grid", "inline-block", "none"] },
      { key: "flexDirection", label: "flex-direction", type: "select", options: ["", "row", "column", "row-reverse", "column-reverse"] },
      { key: "justifyContent", label: "justify-content", type: "select", options: ["", "flex-start", "flex-end", "center", "space-between", "space-around", "space-evenly"] },
      { key: "alignItems", label: "align-items", type: "select", options: ["", "flex-start", "flex-end", "center", "stretch", "baseline"] },
      { key: "flexShrink", label: "flex-shrink", type: "text", placeholder: "0 / 1" },
      { key: "flexGrow", label: "flex-grow", type: "text", placeholder: "0 / 1" },
    ],
  },
  {
    label: "Visual", props: [
      { key: "background", label: "background", type: "color" },
      { key: "color", label: "color", type: "color" },
      { key: "borderRadius", label: "border-radius", type: "text", placeholder: "8px / 50%" },
      { key: "opacity", label: "opacity", type: "range", min: 0, max: 1, step: 0.05 },
      { key: "boxShadow", label: "box-shadow", type: "text", placeholder: "0 4px 20px rgba(0,0,0,0.3)" },
    ],
  },
  {
    label: "Border", props: [
      { key: "border", label: "border", type: "text", placeholder: "2px solid #6366f1" },
      { key: "borderWidth", label: "border-width", type: "text", placeholder: "1px" },
      { key: "borderStyle", label: "border-style", type: "select", options: ["", "solid", "dashed", "dotted", "double", "none"] },
      { key: "borderColor", label: "border-color", type: "color" },
    ],
  },
  {
    label: "Typography", props: [
      { key: "fontSize", label: "font-size", type: "text", placeholder: "1rem / 16px" },
      { key: "fontWeight", label: "font-weight", type: "select", options: ["", "400", "500", "600", "700", "800"] },
      { key: "textAlign", label: "text-align", type: "select", options: ["", "left", "center", "right", "justify"] },
      { key: "lineHeight", label: "line-height", type: "text", placeholder: "1.5 / 1.6" },
      { key: "letterSpacing", label: "letter-spacing", type: "text", placeholder: "0 / -0.02em" },
    ],
  },
];

function camelToKebab(s: string) {
  return s.replace(/([A-Z])/g, (g) => `-${g[0].toLowerCase()}`);
}

function stylesToCSS(styles: Record<string, string>, indent = "  ") {
  return Object.entries(styles)
    .filter(([, v]) => v && v.trim() !== "")
    .map(([k, v]) => `${indent}${camelToKebab(k)}: ${v};`)
    .join("\n");
}

let _idCtr = 50;
function genId() { return `el-${++_idCtr}`; }

// Class map builder to generate clean class names (item-1, item-1-1, etc.)
function buildClassNameMap(elements: PlaygroundElement[]): Record<string, string> {
  const map: Record<string, string> = {};
  
  function traverse(el: PlaygroundElement, parentPrefix = "item", index = 1) {
    const currentName = `${parentPrefix}-${index}`;
    map[el.id] = currentName;
    if (el.children) {
      el.children.forEach((c, idx) => traverse(c, currentName, idx + 1));
    }
  }
  
  elements.forEach((el, idx) => traverse(el, "item", idx + 1));
  return map;
}

// ─── Component Props ──────────────────────────────────
export interface InteractivePlaygroundProps {
  num: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  containerLabel?: string;
  containerControls: React.ReactNode;
  containerStyle: React.CSSProperties;
  containerCSS: string;
  defaultElements?: PlaygroundElement[];
  // Controlled mode (border, boxmodel pages)
  controlledElements?: PlaygroundElement[];
  onElementsChange?: (els: PlaygroundElement[]) => void;
  controlledSelectedId?: string | null;
  onSelectedIdChange?: (id: string | null) => void;
  canvasOverlay?: (elements: PlaygroundElement[], selectedId: string | null) => React.ReactNode;
}

// ─── Property Field ───────────────────────────────────
function PropField({ def, value, onChange }: { def: PropDef; value: string; onChange: (v: string) => void }) {
  if (def.type === "text") {
    return (
      <div className="prop-row">
        <span className="prop-label">{def.label}</span>
        <input
          type="text"
          className="prop-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={(e) => e.target.select()}
          placeholder={def.placeholder}
        />
      </div>
    );
  }
  if (def.type === "color") {
    const hexVal = value.startsWith("#") ? value : "#6366f1";
    return (
      <div className="prop-row">
        <span className="prop-label">{def.label}</span>
        <input
          type="color"
          value={hexVal}
          onChange={(e) => onChange(e.target.value)}
          style={{ width: 24, height: 24, padding: 1, borderRadius: 5, border: "1px solid var(--border)", background: "var(--bg)", cursor: "pointer", flexShrink: 0 }}
        />
        <input
          type="text"
          className="prop-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={(e) => e.target.select()}
          placeholder="#hex / rgba(...)"
        />
      </div>
    );
  }
  if (def.type === "select") {
    return (
      <div className="prop-row">
        <span className="prop-label">{def.label}</span>
        <select className="prop-select" value={value} onChange={(e) => onChange(e.target.value)}>
          {def.options?.map((o) => <option key={o} value={o}>{o || "-"}</option>)}
        </select>
      </div>
    );
  }
  if (def.type === "range") {
    return (
      <div className="prop-row">
        <span className="prop-label">{def.label}</span>
        <input
          type="range"
          min={def.min ?? 0}
          max={def.max ?? 1}
          step={def.step ?? 0.05}
          value={value || String(def.max ?? 1)}
          onChange={(e) => onChange(e.target.value)}
          style={{ flex: 1, accentColor: "var(--accent)" }}
        />
        <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-2)", minWidth: 28, textAlign: "right" }}>
          {value || String(def.max ?? 1)}
        </span>
      </div>
    );
  }
  return null;
}

// ─── Section Header ───────────────────────────────────
function SectionHeader({ label, accent = false }: { label: string; accent?: boolean }) {
  return (
    <div style={{
      padding: "7px 14px",
      background: accent ? "var(--accent-dim)" : "var(--surface-3)",
      borderBottom: "1px solid var(--border)",
      borderTop: "1px solid var(--border)",
    }}>
      <span style={{
        fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.1em",
        textTransform: "uppercase", color: accent ? "var(--accent)" : "var(--text-3)",
      }}>
        {label}
      </span>
    </div>
  );
}

// ─── Recursive Element Canvas Renderer ───────────────────
interface RecursiveRenderProps {
  el: PlaygroundElement;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onDoubleClick: (id: string) => void;
  classNamesMap: Record<string, string>;
}

function RecursiveElement({ el, selectedId, onSelect, onDoubleClick, classNamesMap }: RecursiveRenderProps) {
  const isSelected = el.id === selectedId;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(el.id);
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDoubleClick(el.id);
  };

  const labelBadge = (
    <span className="canvas-el-label">
      &lt;{el.type}&gt;
    </span>
  );

  const className = `canvas-el ${isSelected ? "selected" : ""} ${classNamesMap[el.id] || ""}`;

  const elementProps = {
    className,
    style: {
      ...el.styles,
      border: el.styles.border || (el.type === "div" ? "1px dashed rgba(255, 255, 255, 0.12)" : undefined),
      background: el.styles.background || (el.type === "div" ? "rgba(99, 102, 241, 0.02)" : undefined),
    } as React.CSSProperties,
    onClick: handleClick,
    onDoubleClick: handleDoubleClick,
  };

  const childrenContent = el.children && el.children.length > 0 ? (
    el.children.map((child) => (
      <RecursiveElement key={child.id} el={child} selectedId={selectedId} onSelect={onSelect} onDoubleClick={onDoubleClick} classNamesMap={classNamesMap} />
    ))
  ) : (
    el.content
  );

  return React.createElement(el.type, elementProps, labelBadge, childrenContent);
}

// Helper to recursively find and update nested elements
function updateNestedElement(
  elements: PlaygroundElement[],
  id: string,
  updater: (el: PlaygroundElement) => PlaygroundElement
): PlaygroundElement[] {
  return elements.map((el) => {
    if (el.id === id) {
      return updater(el);
    }
    if (el.children) {
      return {
        ...el,
        children: updateNestedElement(el.children, id, updater),
      };
    }
    return el;
  });
}

// Helper to recursively delete nested elements
function deleteNestedElement(
  elements: PlaygroundElement[],
  id: string
): PlaygroundElement[] {
  return elements
    .filter((el) => el.id !== id)
    .map((el) => {
      if (el.children) {
        return {
          ...el,
          children: deleteNestedElement(el.children, id),
        };
      }
      return el;
    });
}

// Helper to find a specific element in the tree
function findElementById(elements: PlaygroundElement[], id: string | null): PlaygroundElement | null {
  if (!id) return null;
  for (const el of elements) {
    if (el.id === id) return el;
    if (el.children) {
      const found = findElementById(el.children, id);
      if (found) return found;
    }
  }
  return null;
}

// ─── Main Component ───────────────────────────────────
export default function InteractivePlayground({
  num, title, description, icon,
  containerLabel = "Container",
  containerControls, containerStyle, containerCSS,
  defaultElements = [],
  controlledElements, onElementsChange,
  controlledSelectedId, onSelectedIdChange,
  canvasOverlay,
}: InteractivePlaygroundProps) {
  // Uncontrolled state
  const [_elements, _setElements] = useState<PlaygroundElement[]>(defaultElements);
  const [_selectedId, _setSelectedId] = useState<string | null>(null);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [activeState, setActiveState] = useState<"normal" | "hover" | "active">("normal");
  const [codeOpen, setCodeOpen] = useState(true);
  const [codeHeight, setCodeHeight] = useState(220);
  const [isDragging, setIsDragging] = useState(false);
  const [codeLang, setCodeLang] = useState<"css" | "html">("css");
  const [copied, setCopied] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(
    Object.fromEntries(PROP_GROUPS.map((g) => [g.label, true]))
  );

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

  // Controlled / uncontrolled merge
  const isControlled = controlledElements !== undefined;
  const elements = isControlled ? controlledElements! : _elements;
  const selectedId = isControlled ? (controlledSelectedId ?? null) : _selectedId;

  const setElements = useCallback((updater: PlaygroundElement[] | ((p: PlaygroundElement[]) => PlaygroundElement[])) => {
    const next = typeof updater === "function" ? updater(elements) : updater;
    if (isControlled) onElementsChange?.(next);
    else _setElements(next);
  }, [elements, isControlled, onElementsChange]);

  const setSelectedId = useCallback((id: string | null) => {
    if (isControlled) onSelectedIdChange?.(id);
    else _setSelectedId(id);
  }, [isControlled, onSelectedIdChange]);

  const selectedEl = findElementById(elements, selectedId);

  // Element operations
  const addElement = (type: string) => {
    const preset = PRESETS[type];
    const newEl: PlaygroundElement = {
      id: genId(),
      type: type as PlaygroundElement["type"],
      content: preset.defaultContent,
      styles: { ...preset.defaultStyles },
      children: [],
    };

    if (selectedId) {
      let foundAndAdded = false;

      const addInside = (list: PlaygroundElement[]): PlaygroundElement[] => {
        return list.map((el) => {
          if (el.id === selectedId) {
            if (el.type === "div") {
              foundAndAdded = true;
              return {
                ...el,
                children: [...(el.children || []), newEl],
              };
            }
          }
          if (el.children) {
            return {
              ...el,
              children: addInside(el.children),
            };
          }
          return el;
        });
      };

      const updated = addInside(elements);
      if (foundAndAdded) {
        setElements(updated);
        setSelectedId(newEl.id);
        return;
      }
    }

    setElements([...elements, newEl]);
    setSelectedId(newEl.id);
  };

  const deleteEl = (id: string) => {
    setElements((p) => deleteNestedElement(p, id));
    if (selectedId === id) setSelectedId(null);
    setIsInspectorOpen(false);
  };

  const updateStyle = (id: string, key: string, val: string) => {
    setElements((p) => updateNestedElement(p, id, (e) => {
      if (activeState === "hover") {
        return {
          ...e,
          hoverStyles: { ...(e.hoverStyles || {}), [key]: val },
        };
      }
      if (activeState === "active") {
        return {
          ...e,
          activeStyles: { ...(e.activeStyles || {}), [key]: val },
        };
      }
      return {
        ...e,
        styles: { ...e.styles, [key]: val },
      };
    }));
  };

  const updateContent = (id: string, content: string) => {
    setElements((p) => updateNestedElement(p, id, (e) => ({
      ...e,
      content,
    })));
  };

  // Class Names mapping (item-1, item-1-1, etc.)
  const classNamesMap = buildClassNameMap(elements);

  const getStyleVal = (key: string) => {
    if (!selectedEl) return "";
    if (activeState === "hover") return (selectedEl.hoverStyles && selectedEl.hoverStyles[key]) || "";
    if (activeState === "active") return (selectedEl.activeStyles && selectedEl.activeStyles[key]) || "";
    return selectedEl.styles[key] || "";
  };

  // Code generation
  const generatedCSS = [
    containerCSS,
    ...Object.keys(classNamesMap).map((id) => {
      const el = findElementById(elements, id);
      if (!el) return "";
      
      const normalStr = stylesToCSS(el.styles);
      const hoverStr = el.hoverStyles ? stylesToCSS(el.hoverStyles) : "";
      const activeStr = el.activeStyles ? stylesToCSS(el.activeStyles) : "";
      
      let cssBlock = normalStr ? `.${classNamesMap[id]} {\n${normalStr}\n}` : "";
      if (hoverStr) {
        cssBlock += `\n\n.${classNamesMap[id]}:hover {\n${hoverStr}\n}`;
      }
      if (activeStr) {
        cssBlock += `\n\n.${classNamesMap[id]}:active {\n${activeStr}\n}`;
      }
      return cssBlock;
    }).filter(Boolean),
  ].join("\n\n");

  const canvasOverlayCSS = Object.keys(classNamesMap).map((id) => {
    const el = findElementById(elements, id);
    if (!el) return "";
    
    // Add !important to hover and active rules so they override inline styles in the canvas
    const hoverStr = el.hoverStyles ? stylesToCSS(el.hoverStyles).replace(/;\s*$/gm, " !important;") : "";
    const activeStr = el.activeStyles ? stylesToCSS(el.activeStyles).replace(/;\s*$/gm, " !important;") : "";
    
    let cssBlock = "";
    if (hoverStr) {
      cssBlock += `.${classNamesMap[id]}:hover {\n${hoverStr}\n}\n`;
    }
    if (activeStr) {
      cssBlock += `.${classNamesMap[id]}:active {\n${activeStr}\n}\n`;
    }
    return cssBlock;
  }).filter(Boolean).join("\n");

  const recursiveHTML = (el: PlaygroundElement, indent = "  "): string => {
    const className = classNamesMap[el.id] || el.id;
    if (el.children && el.children.length > 0) {
      const inner = el.children.map((c) => recursiveHTML(c, indent + "  ")).join("\n");
      return `${indent}<${el.type} class="${className}">\n${inner}\n${indent}</${el.type}>`;
    }
    return `${indent}<${el.type} class="${className}">${el.content}</${el.type}>`;
  };

  const generatedHTML = [
    `<div class="container">`,
    ...elements.map((el) => recursiveHTML(el)),
    `</div>`,
  ].join("\n");

  const handleCopy = () => {
    navigator.clipboard.writeText(codeLang === "css" ? generatedCSS : generatedHTML);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const toggleGroup = (label: string) =>
    setExpandedGroups((p) => ({ ...p, [label]: !p[label] }));

  // Independent renderer for selected element in modal preview
  const renderIsolatedPreview = (el: PlaygroundElement): React.ReactNode => {
    const elStyle = {
      ...el.styles,
      border: el.styles.border || (el.type === "div" ? "1.5px dashed rgba(255, 255, 255, 0.25)" : undefined),
      background: el.styles.background || (el.type === "div" ? "rgba(99, 102, 241, 0.05)" : undefined),
    } as React.CSSProperties;

    const childrenNodes = el.children && el.children.length > 0 ? (
      el.children.map((child) => (
        <div key={child.id} style={{
          ...child.styles,
          border: child.styles.border || (child.type === "div" ? "1px dashed rgba(255,255,255,0.15)" : undefined),
          background: child.styles.background || (child.type === "div" ? "rgba(255,255,255,0.02)" : undefined),
        } as React.CSSProperties}>
          {child.children && child.children.length > 0 ? child.children.map(gc => renderIsolatedPreview(gc)) : child.content}
        </div>
      ))
    ) : (
      el.content
    );

    return React.createElement(el.type, { style: elStyle }, childrenNodes);
  };

  // ─── Render ──────────────────────────────────────────
  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden", background: "var(--bg)" }}>

      {/* ── Left Column: Header, Toolbar, Canvas, and Code Panel ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
        
        {/* Page Header */}
        <div style={{
          padding: "10px 20px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: "var(--surface)",
          flexShrink: 0,
        }}>
          <span style={{ color: "var(--accent)", display: "flex", alignItems: "center", flexShrink: 0 }}>{icon}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
              <h1 style={{ margin: 0, fontSize: "1rem", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text-1)" }}>{title}</h1>
              <span style={{ fontSize: "0.55rem", fontFamily: "var(--font-mono)", color: "var(--text-3)", padding: "1px 4px", borderRadius: 4, border: "1px solid var(--border)" }}>{num}</span>
              <p style={{ margin: 0, fontSize: "0.72rem", color: "var(--text-2)", marginLeft: "4px" }}>{description}</p>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          padding: "4px 16px",
          borderBottom: "1px solid var(--border)",
          background: "var(--surface)",
          flexShrink: 0,
          flexWrap: "wrap",
        }}>
          <span style={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-3)", marginRight: 2, flexShrink: 0 }}>
            Add Element
          </span>
          {Object.entries(PRESETS).map(([type, preset]) => (
            <button
              key={type}
              onClick={() => addElement(type)}
              style={{
                display: "flex", alignItems: "center", gap: 4,
                padding: "4px 9px", borderRadius: 6,
                border: "1px solid var(--border)", background: "var(--surface-2)",
                color: "var(--text-2)", fontSize: "0.72rem",
                fontFamily: "var(--font-mono)", cursor: "pointer",
                transition: "all 0.12s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--accent)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--text-1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--text-2)";
              }}
            >
              <Plus size={10} />{preset.label}
            </button>
          ))}
          <span style={{ flex: 1 }} />
          <span style={{ fontSize: "0.68rem", color: "var(--text-3)", fontFamily: "var(--font-mono)" }}>
            {selectedId && selectedEl && selectedEl.type === "div" 
              ? `Nesting inside selected Div (${classNamesMap[selectedId] || selectedId})` 
              : "Adding at root level"}
          </span>
        </div>

        {/* Canvas */}
        <div
          style={{
            flex: 1,
            overflow: "auto",
            background: "var(--bg)",
            backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            position: "relative",
          }}
          onClick={() => setSelectedId(null)}
        >
          <style dangerouslySetInnerHTML={{ __html: canvasOverlayCSS }} />
          <div style={{
            position: "absolute", top: 10, left: 14, zIndex: 5,
            fontSize: "0.6rem", fontFamily: "var(--font-mono)", color: "var(--text-3)",
            background: "var(--surface)", border: "1px solid var(--border)",
            borderRadius: 4, padding: "2px 7px", pointerEvents: "none",
          }}>
            .container
          </div>

          <div
            style={{
              ...containerStyle,
              width: "100%",
              height: "100%",
              minHeight: "100%",
              border: "1px dashed rgba(99,102,241,0.12)",
              position: "relative",
              padding: "48px 24px 24px 24px",
            }}
            onClick={(e) => { if (e.target === e.currentTarget) setSelectedId(null); }}
          >
            {elements.length === 0 && (
              <div style={{
                position: "absolute", inset: 0, display: "flex",
                flexDirection: "column", alignItems: "center", justifyContent: "center",
                gap: 10, color: "var(--text-3)", pointerEvents: "none",
              }}>
                <MousePointerClick size={28} style={{ opacity: 0.3 }} />
                <span style={{ fontSize: "0.8rem" }}>Add elements using the toolbar. Click a Div box to select and nest elements inside it. Double click to open Styler.</span>
              </div>
            )}

            {elements.map((el) => (
              <RecursiveElement
                key={el.id}
                el={el}
                selectedId={selectedId}
                onSelect={setSelectedId}
                onDoubleClick={(id) => {
                  setSelectedId(id);
                  setIsInspectorOpen(true);
                }}
                classNamesMap={classNamesMap}
              />
            ))}
            {canvasOverlay && canvasOverlay(elements, selectedId)}
          </div>
        </div>

        {/* Code Panel (strictly under canvas) */}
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
            display: "flex", alignItems: "center",
            height: 42, padding: "0 14px",
            borderBottom: codeOpen ? "1px solid var(--border)" : "none",
            flexShrink: 0,
            gap: 4,
          }}>
            {(["css", "html"] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setCodeLang(lang)}
                style={{
                  padding: "5px 11px", fontSize: "0.72rem",
                  fontFamily: "var(--font-mono)",
                  border: "none", background: "none", cursor: "pointer",
                  color: codeLang === lang ? "var(--text-1)" : "var(--text-3)",
                  borderBottom: codeLang === lang ? "2px solid var(--accent)" : "2px solid transparent",
                  transition: "color 0.12s ease",
                }}
              >
                {lang.toUpperCase()}
              </button>
            ))}
            <span style={{ flex: 1 }} />
            <button
              onClick={handleCopy}
              style={{
                display: "flex", alignItems: "center", gap: 4,
                padding: "3px 9px", borderRadius: 5,
                border: `1px solid ${copied ? "rgba(34,197,94,0.3)" : "var(--border)"}`,
                background: copied ? "rgba(34,197,94,0.08)" : "transparent",
                color: copied ? "#22c55e" : "var(--text-2)",
                fontSize: "0.68rem", cursor: "pointer",
              }}
            >
              {copied ? <><Check size={10} /> Copied!</> : <><Copy size={10} /> Copy</>}
            </button>
            <button
              onClick={() => setCodeOpen((o) => !o)}
              style={{
                display: "flex", alignItems: "center", gap: 4,
                padding: "3px 9px", borderRadius: 5,
                border: "1px solid var(--border)", background: "transparent",
                color: "var(--text-2)", fontSize: "0.68rem", cursor: "pointer",
              }}
            >
              {codeOpen ? <><ChevronDown size={10} /> Hide</> : <><ChevronUp size={10} /> Code</>}
            </button>
          </div>
          {codeOpen && (
            <div style={{ flex: 1, overflow: "auto", padding: "12px 18px", background: "#0d1117" }}>
              <pre style={{
                margin: 0, fontFamily: "var(--font-mono)", fontSize: "0.78rem",
                lineHeight: 1.65, color: "#e6edf3", whiteSpace: "pre-wrap", wordBreak: "break-word",
              }}>
                {codeLang === "css" ? generatedCSS : generatedHTML}
              </pre>
            </div>
          )}
        </div>
      </div>

      {/* ── Right Column: Container Properties Sidebar (Height: 100%) ── */}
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
        <SectionHeader label={containerLabel} />
        <div style={{ padding: "14px 14px", display: "flex", flexDirection: "column", gap: 12 }}>
          {containerControls}
        </div>

        {/* Selected Element Section in Sidebar */}
        {selectedEl && (
          <div style={{ marginTop: "auto", borderTop: "1px solid var(--border)", background: "var(--surface)" }}>
            <SectionHeader label="Element" accent />
            <div style={{ padding: "14px", display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-1)", fontWeight: 700 }}>
                  &lt;{selectedEl.type}&gt;
                </span>
                <span style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)", color: "var(--text-3)" }}>
                  Class: .{classNamesMap[selectedEl.id]}
                </span>
              </div>

              {/* State Selector */}
              <div style={{ display: "flex", gap: "4px", marginTop: "4px" }}>
                {(["normal", "hover", "active"] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => setActiveState(st)}
                    style={{
                      flex: 1,
                      padding: "4px 0",
                      fontSize: "0.68rem",
                      borderRadius: "4px",
                      border: "1px solid var(--border)",
                      background: activeState === st ? "var(--accent-dim)" : "var(--surface-3)",
                      color: activeState === st ? "var(--text-1)" : "var(--text-2)",
                      cursor: "pointer",
                      fontWeight: 600,
                      textTransform: "capitalize",
                    }}
                  >
                    {st}
                  </button>
                ))}
              </div>

              {/* Quick CSS Styler */}
              <div style={{
                marginTop: "4px",
                padding: "10px",
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                display: "flex",
                flexDirection: "column",
                gap: "8px"
              }}>
                <span style={{ fontSize: "0.65rem", fontWeight: 700, textTransform: "uppercase", color: "var(--text-3)", letterSpacing: "0.05em" }}>
                  Quick CSS Styler ({activeState})
                </span>

                {/* Display Property (Flexbox/Grid/Block/None) */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 4 }}>
                  <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-2)" }}>display</span>
                  <select
                    value={getStyleVal("display")}
                    onChange={(e) => updateStyle(selectedEl.id, "display", e.target.value)}
                    style={{
                      background: "var(--surface-3)",
                      border: "1px solid var(--border)",
                      borderRadius: "4px",
                      color: "var(--text-1)",
                      fontSize: "0.72rem",
                      padding: "2px 4px",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    <option value="">-</option>
                    <option value="block">block</option>
                    <option value="flex">flex</option>
                    <option value="grid">grid</option>
                    <option value="inline-block">inline-block</option>
                    <option value="none">none</option>
                  </select>
                </div>

                {/* Flexbox Specific Controls */}
                {selectedEl.styles.display === "flex" && (
                  <>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 4 }}>
                      <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-2)", paddingLeft: "8px" }}>flex-direction</span>
                      <select
                        value={getStyleVal("flexDirection")}
                        onChange={(e) => updateStyle(selectedEl.id, "flexDirection", e.target.value)}
                        style={{
                          background: "var(--surface-3)",
                          border: "1px solid var(--border)",
                          borderRadius: "4px",
                          color: "var(--text-1)",
                          fontSize: "0.72rem",
                          padding: "2px 4px",
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        <option value="">-</option>
                        <option value="row">row</option>
                        <option value="column">column</option>
                        <option value="row-reverse">row-reverse</option>
                        <option value="column-reverse">column-reverse</option>
                      </select>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 4 }}>
                      <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-2)", paddingLeft: "8px" }}>justify-content</span>
                      <select
                        value={getStyleVal("justifyContent")}
                        onChange={(e) => updateStyle(selectedEl.id, "justifyContent", e.target.value)}
                        style={{
                          background: "var(--surface-3)",
                          border: "1px solid var(--border)",
                          borderRadius: "4px",
                          color: "var(--text-1)",
                          fontSize: "0.72rem",
                          padding: "2px 4px",
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        <option value="">-</option>
                        <option value="flex-start">flex-start</option>
                        <option value="center">center</option>
                        <option value="flex-end">flex-end</option>
                        <option value="space-between">space-between</option>
                        <option value="space-around">space-around</option>
                        <option value="space-evenly">space-evenly</option>
                      </select>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 4 }}>
                      <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-2)", paddingLeft: "8px" }}>align-items</span>
                      <select
                        value={getStyleVal("alignItems")}
                        onChange={(e) => updateStyle(selectedEl.id, "alignItems", e.target.value)}
                        style={{
                          background: "var(--surface-3)",
                          border: "1px solid var(--border)",
                          borderRadius: "4px",
                          color: "var(--text-1)",
                          fontSize: "0.72rem",
                          padding: "2px 4px",
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        <option value="">-</option>
                        <option value="flex-start">flex-start</option>
                        <option value="center">center</option>
                        <option value="flex-end">flex-end</option>
                        <option value="stretch">stretch</option>
                        <option value="baseline">baseline</option>
                      </select>
                    </div>
                  </>
                )}

                {/* Grid Specific Controls */}
                {selectedEl.styles.display === "grid" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 4 }}>
                      <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-2)", paddingLeft: "8px" }}>cols template</span>
                      <input
                        type="text"
                        value={getStyleVal("gridTemplateColumns")}
                        onChange={(e) => updateStyle(selectedEl.id, "gridTemplateColumns", e.target.value)}
                        placeholder="repeat(3, 1fr)"
                        style={{
                          background: "var(--surface-3)",
                          border: "1px solid var(--border)",
                          borderRadius: "4px",
                          color: "var(--text-1)",
                          fontSize: "0.72rem",
                          padding: "2px 4px",
                          width: "110px",
                          fontFamily: "var(--font-mono)",
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Common properties: Gap, Width, Height, Padding, Margin */}
                {["flex", "grid"].includes(selectedEl.styles.display || "") && (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 4 }}>
                    <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-2)" }}>gap</span>
                    <input
                      type="text"
                      value={getStyleVal("gap")}
                      onChange={(e) => updateStyle(selectedEl.id, "gap", e.target.value)}
                      placeholder="8px"
                      style={{
                        background: "var(--surface-3)",
                        border: "1px solid var(--border)",
                        borderRadius: "4px",
                        color: "var(--text-1)",
                        fontSize: "0.72rem",
                        padding: "2px 4px",
                        width: "80px",
                        fontFamily: "var(--font-mono)",
                      }}
                    />
                  </div>
                )}

                <div style={{ display: "flex", gap: "6px" }}>
                  <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 2 }}>
                    <span style={{ fontSize: "0.6rem", fontFamily: "var(--font-mono)", color: "var(--text-3)" }}>width</span>
                    <input
                      type="text"
                      value={getStyleVal("width")}
                      onChange={(e) => updateStyle(selectedEl.id, "width", e.target.value)}
                      placeholder="80px / 100%"
                      style={{
                        background: "var(--surface-3)",
                        border: "1px solid var(--border)",
                        borderRadius: "4px",
                        color: "var(--text-1)",
                        fontSize: "0.72rem",
                        padding: "3px 6px",
                        fontFamily: "var(--font-mono)",
                        width: "100%",
                      }}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 2 }}>
                    <span style={{ fontSize: "0.6rem", fontFamily: "var(--font-mono)", color: "var(--text-3)" }}>height</span>
                    <input
                      type="text"
                      value={getStyleVal("height")}
                      onChange={(e) => updateStyle(selectedEl.id, "height", e.target.value)}
                      placeholder="80px"
                      style={{
                        background: "var(--surface-3)",
                        border: "1px solid var(--border)",
                        borderRadius: "4px",
                        color: "var(--text-1)",
                        fontSize: "0.72rem",
                        padding: "3px 6px",
                        fontFamily: "var(--font-mono)",
                        width: "100%",
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: "flex", gap: "6px" }}>
                  <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 2 }}>
                    <span style={{ fontSize: "0.6rem", fontFamily: "var(--font-mono)", color: "var(--text-3)" }}>padding</span>
                    <input
                      type="text"
                      value={getStyleVal("padding")}
                      onChange={(e) => updateStyle(selectedEl.id, "padding", e.target.value)}
                      placeholder="8px"
                      style={{
                        background: "var(--surface-3)",
                        border: "1px solid var(--border)",
                        borderRadius: "4px",
                        color: "var(--text-1)",
                        fontSize: "0.72rem",
                        padding: "3px 6px",
                        fontFamily: "var(--font-mono)",
                        width: "100%",
                      }}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 2 }}>
                    <span style={{ fontSize: "0.6rem", fontFamily: "var(--font-mono)", color: "var(--text-3)" }}>margin</span>
                    <input
                      type="text"
                      value={getStyleVal("margin")}
                      onChange={(e) => updateStyle(selectedEl.id, "margin", e.target.value)}
                      placeholder="auto"
                      style={{
                        background: "var(--surface-3)",
                        border: "1px solid var(--border)",
                        borderRadius: "4px",
                        color: "var(--text-1)",
                        fontSize: "0.72rem",
                        padding: "3px 6px",
                        fontFamily: "var(--font-mono)",
                        width: "100%",
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: "flex", gap: "6px" }}>
                  <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 2 }}>
                    <span style={{ fontSize: "0.6rem", fontFamily: "var(--font-mono)", color: "var(--text-3)" }}>bg</span>
                    <input
                      type="text"
                      value={getStyleVal("background")}
                      onChange={(e) => updateStyle(selectedEl.id, "background", e.target.value)}
                      placeholder="rgba(0,0,0,0.2)"
                      style={{
                        background: "var(--surface-3)",
                        border: "1px solid var(--border)",
                        borderRadius: "4px",
                        color: "var(--text-1)",
                        fontSize: "0.72rem",
                        padding: "3px 6px",
                        fontFamily: "var(--font-mono)",
                        width: "100%",
                      }}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 2 }}>
                    <span style={{ fontSize: "0.6rem", fontFamily: "var(--font-mono)", color: "var(--text-3)" }}>radius</span>
                    <input
                      type="text"
                      value={getStyleVal("borderRadius")}
                      onChange={(e) => updateStyle(selectedEl.id, "borderRadius", e.target.value)}
                      placeholder="8px"
                      style={{
                        background: "var(--surface-3)",
                        border: "1px solid var(--border)",
                        borderRadius: "4px",
                        color: "var(--text-1)",
                        fontSize: "0.72rem",
                        padding: "3px 6px",
                        fontFamily: "var(--font-mono)",
                        width: "100%",
                      }}
                    />
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 6, width: "100%" }}>
                <button
                  onClick={() => setIsInspectorOpen(true)}
                  style={{
                    flex: 1, padding: "8px", borderRadius: 6,
                    border: "1px solid var(--accent)", background: "var(--accent-dim)",
                    color: "var(--accent)", fontSize: "0.78rem", fontWeight: 600,
                    cursor: "pointer", transition: "all 0.15s ease",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 4
                  }}
                >
                  Full Styler
                </button>
                <button
                  onClick={() => deleteEl(selectedEl.id)}
                  style={{
                    padding: "8px", borderRadius: 6,
                    border: "1px solid rgba(239,68,68,0.25)", background: "transparent",
                    color: "#ef4444", fontSize: "0.78rem", fontWeight: 500,
                    cursor: "pointer", transition: "all 0.15s ease",
                    display: "flex", alignItems: "center", justifyContent: "center"
                  }}
                  title="Delete Element"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Modal Element Inspector Pop-up ── */}
      {isInspectorOpen && selectedEl && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.65)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            padding: "20px",
          }}
          onClick={() => setIsInspectorOpen(false)}
        >
          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-lg)",
              width: "880px",
              maxWidth: "95%",
              height: "600px",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.5)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{
              padding: "14px 20px",
              borderBottom: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "var(--surface-2)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{
                  fontSize: "0.65rem", fontFamily: "var(--font-mono)",
                  background: "var(--accent-dim)", color: "var(--accent)",
                  padding: "2px 8px", borderRadius: "5px", fontWeight: 700,
                }}>
                  &lt;{selectedEl.type}&gt;
                </span>
                <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-1)" }}>
                  Style Modifier
                </span>
              </div>
              <button
                onClick={() => setIsInspectorOpen(false)}
                style={{
                  background: "transparent", border: "none", color: "var(--text-3)",
                  cursor: "pointer", width: "28px", height: "28px", borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "background 0.15s ease",
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface-3)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
              
              {/* Left Column: Properties Modifier Controls */}
              <div style={{
                width: "420px",
                minWidth: "420px",
                borderRight: "1px solid var(--border)",
                overflowY: "auto",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}>
                {/* Content Input + Delete Action */}
                <div style={{
                  padding: "12px",
                  background: "var(--surface-2)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "0.68rem", color: "var(--text-3)", fontFamily: "var(--font-mono)", fontWeight: 600 }}>Inner content</span>
                    <button
                      onClick={() => deleteEl(selectedEl.id)}
                      style={{
                        display: "flex", alignItems: "center", gap: 3,
                        padding: "3px 8px", borderRadius: 4,
                        border: "1px solid rgba(239,68,68,0.25)",
                        background: "rgba(239,68,68,0.06)",
                        color: "#ef4444", fontSize: "0.68rem", cursor: "pointer",
                      }}
                    >
                      <Trash2 size={10} />Delete Element
                    </button>
                  </div>
                  <input
                    type="text"
                    className="prop-input"
                    style={{ width: "100%", boxSizing: "border-box" }}
                    value={selectedEl.content}
                    onChange={(e) => updateContent(selectedEl.id, e.target.value)}
                    onFocus={(e) => e.target.select()}
                    placeholder="Text content..."
                  />
                </div>

                {/* State Selector */}
                <div style={{ display: "flex", gap: "6px", padding: "10px", background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: "8px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
                    <span style={{ fontSize: "0.65rem", color: "var(--text-3)", fontFamily: "var(--font-mono)", fontWeight: 600 }}>Target State</span>
                    <div style={{ display: "flex", gap: 4 }}>
                      {(["normal", "hover", "active"] as const).map((st) => (
                        <button
                          key={st}
                          onClick={() => setActiveState(st)}
                          style={{
                            flex: 1,
                            padding: "6px 0",
                            fontSize: "0.72rem",
                            borderRadius: "6px",
                            border: "1px solid var(--border)",
                            background: activeState === st ? "var(--accent-dim)" : "var(--surface-3)",
                            color: activeState === st ? "var(--text-1)" : "var(--text-2)",
                            cursor: "pointer",
                            fontWeight: 600,
                            textTransform: "capitalize",
                          }}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CSS Accordions */}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {PROP_GROUPS.map((group) => (
                    <div key={group.label} style={{ border: "1px solid var(--border)", borderRadius: "8px", overflow: "hidden" }}>
                      <button
                        onClick={() => toggleGroup(group.label)}
                        style={{
                          width: "100%", display: "flex", alignItems: "center",
                          justifyContent: "space-between", padding: "8px 12px",
                          background: "var(--surface-2)", border: "none",
                          color: "var(--text-2)", cursor: "pointer",
                        }}
                      >
                        <span style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                          {group.label}
                        </span>
                        {expandedGroups[group.label] ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                      </button>
                      {expandedGroups[group.label] && (
                        <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: 8, background: "var(--surface)" }}>
                          {group.props.map((def) => (
                            <PropField
                              key={def.key}
                              def={def}
                              value={getStyleVal(def.key)}
                              onChange={(v) => updateStyle(selectedEl.id, def.key, v)}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Independent Element Preview */}
              <div style={{
                flex: 1,
                background: "var(--bg)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "30px",
                overflow: "auto",
                position: "relative",
              }}>
                <div style={{
                  position: "absolute", top: 12, left: 16,
                  fontSize: "0.62rem", fontFamily: "var(--font-mono)",
                  color: "var(--text-3)", display: "flex", alignItems: "center", gap: 5,
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)" }} />
                  Isolated Preview
                </div>

                <div style={{
                  border: "1px dashed rgba(255, 255, 255, 0.08)",
                  padding: "40px",
                  borderRadius: "12px",
                  background: "rgba(255, 255, 255, 0.01)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: "240px",
                  minHeight: "180px",
                }}>
                  {renderIsolatedPreview(selectedEl)}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
