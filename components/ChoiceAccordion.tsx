"use client";

import { useState } from "react";

// One dropdown question. Closed to start, shows the current answer on its row, opens to a grid of options
// and closes again as soon as one is chosen. Used by both the Commercial and Get a Quote forms so they match.
export default function ChoiceAccordion({
  id, label, options, value, onChange, cols, placeholder = "", error,
}: {
  id: string; label: string; options: readonly string[]; value: string; onChange: (v: string) => void;
  cols: number; placeholder?: string; error?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className={`acc-item${open ? " open" : ""}`}>
        <button type="button" id={`${id}-btn`} className="acc-btn" aria-expanded={open} aria-controls={`${id}-panel`} aria-describedby={error ? `${id}-error` : undefined} onClick={() => setOpen((o) => !o)}>
          <span>{label}</span>
          <span className="acc-side"><span>{value || placeholder}</span><span className="acc-plus" aria-hidden="true">+</span></span>
        </button>
        <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} className="acc-panel" hidden={!open}>
          <div className={`opt-grid${options.every((o) => o.length <= 5) ? " short" : ""}`} style={{ "--cols": cols } as React.CSSProperties}>
            {options.map((o) => (
              <button type="button" key={o} className={`opt${value === o ? " active" : ""}`} aria-pressed={value === o}
                onClick={() => { onChange(o); setOpen(false); document.getElementById(`${id}-btn`)?.focus(); }}>{o}</button>
            ))}
          </div>
        </div>
      </div>
      {error && <p id={`${id}-error`} className="field-error" style={{ marginTop: -4 }}>{error}</p>}
    </>
  );
}
