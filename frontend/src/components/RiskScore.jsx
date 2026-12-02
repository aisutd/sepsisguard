import AlertBadge from "./AlertBadge";
import { levelClass } from "../alertLevels";
import { SCORES_NOTE } from "../disclaimers";

// Arnav's TFT risk panel, shown beside the risk chart as one compact card per
// prediction window. Each card starts with the same line style as that
// window's line on the chart (solid / dashed / dotted), so the cards double as
// the chart's legend.
// Props (from GET /patients/{id}):
//   scores  detail.scores: { available, at_snapshot: { "6h", "12h", "24h" }, ... }
//   alert   detail.alert:  { level, cutoffs: { "6h", "12h", "24h" }, ... }
//   hour    the replay clock's hour (for the "Right now" label)
//
// Each card leads with how far the score is past its own window's alert
// threshold ("3.6× its threshold" = score ÷ cutoff); the raw decimals stay as
// small print. Scores are relative risk, so they're never shown as percentages.
// At or above the threshold, the badge names the level that window would trigger.
const HORIZONS = [
  { key: "6h", label: "6-hour model", level: "Urgent", cls: "h6" },
  { key: "12h", label: "12-hour model", level: "High risk", cls: "h12" },
  { key: "24h", label: "24-hour model", level: "Elevated risk", cls: "h24" },
];

const formatScore = (n) => (typeof n === "number" ? n.toFixed(4) : "n/a");

function RiskScore({ scores, alert, hour }) {
  if (!scores?.available) {
    return (
      <section className="windows" aria-labelledby="windows-title">
        <h2 id="windows-title" className="windows-title">Sepsis Risk by Horizon</h2>
        <div className="window-card window-empty">{scores?.message ?? "Scores not available."}</div>
      </section>
    );
  }

  return (
    <section className="windows" aria-labelledby="windows-title">
      <h2 id="windows-title" className="windows-title">
        Right now{hour != null && <> · ICU hour {hour}</>}
      </h2>

      {HORIZONS.map(({ key, label, level, cls }) => {
        const score = scores.at_snapshot[key];
        const cutoff = alert?.cutoffs?.[key];
        // How many times its threshold the score is (1 = at the threshold)
        const ratio = cutoff ? score / cutoff : null;
        const above = ratio !== null && ratio >= 1;

        return (
          <div key={key} className={`window-card${above ? ` above level-${levelClass(level)}` : ""}`}>
            <div className="window-top">
              {/* Same line style as this window's line on the chart */}
              <svg className="window-key" width="28" height="10" aria-hidden="true">
                <line className={`risk-line ${cls}`} x1="1" x2="27" y1="5" y2="5" />
              </svg>
              <span className="window-name">{label}</span>
            </div>
            <div className="window-status">
              <span className="window-ratio">
                {ratio === null ? "Score not available" : `${ratio.toFixed(1)}× its threshold`}
              </span>
              {above ? <AlertBadge level={level} /> : <span className="badge badge-none">Below</span>}
            </div>
            <div className="window-raw">score {formatScore(score)} · threshold {formatScore(cutoff)}</div>
          </div>
        );
      })}

      {/* One short line; Arnav's full caveats are on Data and safety */}
      <p className="windows-note">{SCORES_NOTE}</p>
    </section>
  );
}

export default RiskScore;
