"use client";

import { useState } from "react";
import { CONCEPTS } from "@/lib/concepts";
import "./compare.css";

const PAGES = [
  { path: "", label: "Home" },
  { path: "/services", label: "Services" },
  { path: "/commercial", label: "Commercial" },
  { path: "/about", label: "About Us" },
  { path: "/testimonials", label: "Testimonials" },
  { path: "/quote", label: "Quote" },
];

const DEVICES = [
  { label: "Desktop", width: 1280 },
  { label: "Tablet", width: 820 },
  { label: "Mobile", width: 390 },
];

export default function Compare() {
  const [concept, setConcept] = useState(0);
  const [page, setPage] = useState("");
  const [device, setDevice] = useState(0);
  const [stage, setStage] = useState<HTMLDivElement | null>(null);
  const [stageWidth, setStageWidth] = useState(1280);

  // Measure the stage so a desktop-width preview can be scaled down to fit.
  const stageRef = (el: HTMLDivElement | null) => {
    if (!el || el === stage) return;
    setStage(el);
    new ResizeObserver(([e]) => setStageWidth(e.contentRect.width)).observe(el);
  };

  const active = concept < CONCEPTS.length ? CONCEPTS[concept] : null;
  const src = active ? `/${active.slug}${page}` : page || "/";
  const width = DEVICES[device].width;
  const scale = Math.min(1, stageWidth / width);
  const height = 760;

  return (
    <div className="cmp">
      <header className="cmp-head">
        <h1>Kali Construction design preview</h1>
        <p>The same pages, content and forms in three directions. Choose one, then check it on each page and screen size.</p>
      </header>

      <div className="cmp-tabs" role="group" aria-label="Design direction">
        {CONCEPTS.map((c, i) => (
          <button key={c.id} className="cmp-tab" aria-pressed={concept === i} onClick={() => setConcept(i)}>
            <strong>{c.id}. {c.name}</strong>
            <span>{c.note}</span>
            <span className="cmp-swatches" aria-hidden="true">
              {c.swatches.map((s) => <i key={s} style={{ background: s }} title={s} />)}
            </span>
          </button>
        ))}
        <button className="cmp-tab" aria-pressed={concept === CONCEPTS.length} onClick={() => setConcept(CONCEPTS.length)}>
          <strong>Current site</strong>
          <span>For reference. Unchanged by the three concepts.</span>
        </button>
      </div>

      <div className="cmp-bar">
        <div role="group" aria-label="Page">
          {PAGES.map((p) => <button key={p.label} className="cmp-chip" aria-pressed={page === p.path} onClick={() => setPage(p.path)}>{p.label}</button>)}
        </div>
        <div role="group" aria-label="Screen size">
          {DEVICES.map((d, i) => <button key={d.label} className="cmp-chip" aria-pressed={device === i} onClick={() => setDevice(i)}>{d.label}</button>)}
        </div>
        <a className="cmp-open" href={src} target="_blank" rel="noopener noreferrer">Open full page →</a>
      </div>

      <div className="cmp-stage" ref={stageRef}>
        <div style={{ width: width * scale, height, margin: "0 auto", overflow: "hidden" }}>
          <iframe key={src} src={src} title={`${active?.name ?? "Current site"} preview`} style={{ width, height: height / scale, transform: `scale(${scale})`, transformOrigin: "0 0", border: 0 }} />
        </div>
      </div>
    </div>
  );
}
