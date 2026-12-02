import { useEffect, useRef } from "react";
import AlertBadge from "./AlertBadge";

// "How to read this" popup, opened from the Ward and the risk chart.
// The plain-language version of how scores, bars and levels work.
// (Replaces the old "How alerts work" popup.)
// Props:
//   cutoffs  { "6h", "12h", "24h" } or null while loading. Shown only as
//            small print, because the decimals mean little on their own.
//   onClose  called by ✕, "Got it" or a click outside the box
const RULE = [
  { level: "Urgent", text: "All 3 models at their thresholds" },
  { level: "High risk", text: "2 of the 3 models at their thresholds" },
  { level: "Elevated risk", text: "1 of the 3 models at its threshold" },
];

function HowToRead({ cutoffs, onClose }) {
  // Escape closes the popup; focus starts on the close button so keyboard
  // users land inside the dialog
  const closeRef = useRef(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    // Clicking the dark background closes the popup
    <div className="overlay" onClick={onClose}>
      {/* stopPropagation: clicks inside the box don't close it */}
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="howto-title"
           onClick={(e) => e.stopPropagation()}>
        <div className="panel-head">
          <h2 id="howto-title">How to Read This</h2>
          <button ref={closeRef} className="btn-icon" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <p>
          <strong>Color</strong> is the alert level: Urgent, High risk, Elevated risk or
          No alert. The level is always written out too.
        </p>
        <p>
          <strong>The bar</strong> shows how far a score is past its alert threshold. The
          tick marks the threshold (1×), so "2× its alert threshold" means twice the
          score that sets off an alert.
        </p>
        <p>
          <strong>Level:</strong> counts how many of the three models (6-hour, 12-hour,
          24-hour) are at their alert threshold.
        </p>

        {RULE.map(({ level, text }) => (
          <div key={level} className="modal-row">
            <AlertBadge level={level} />
            <span className="small">{text}</span>
          </div>
        ))}
        {cutoffs && (
          <p className="small muted mono">
            Thresholds: 6-hour {cutoffs["6h"].toFixed(4)} · 12-hour {cutoffs["12h"].toFixed(4)} · 24-hour {cutoffs["24h"].toFixed(4)}
          </p>
        )}

        <p>
          <strong>Scores</strong> show how high a patient ranks, not the chance of getting
          sepsis. Compare patients, not horizons.
        </p>
        <button className="btn btn-primary" onClick={onClose}>Got It</button>
      </div>
    </div>
  );
}

export default HowToRead;