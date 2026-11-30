import AlertBadge from "./AlertBadge";
import Sparkline from "./Sparkline";
import { ALERT_LEVELS, levelClass } from "../alertLevels";
import { REPLAY_START, levelRatio, patientAt } from "../replay";

// Ward: count tiles on top, then one "bedside monitor" tile per patient,
// all driven by the shared replay clock (App.jsx).
//
// Props:
//   patients   GET /patients in bed order (Bed 1 = first). The order never
//              changes; only the colors and words do, so beds are easy to follow.
//   histories  { patient_id: hourly scores } from GET /patients/{id}
//   cutoffs    the three alert cutoffs
//   hour       the clock's ICU hour
//   end        the clock's last hour (the sparklines' x axis runs to it)
//   onSelect   called with a patient_id when a tile is clicked
//  onHowToRead opens the "How to read this" popup
// Each tile shows the level in words (AlertBadge) and as a colored edge, so it
// reads with or without color.

const HORIZON_KEYS = ["6h", "12h", "24h"];

// The three alert levels get a count tile each (No alert is the rest)
const COUNTED = ALERT_LEVELS.filter((l) => l !== "No alert");

// One hour's highest score divided by its threshold (1 = at the threshold)
const peakRatio = (h, cutoffs) => Math.max(...HORIZON_KEYS.map((k) => h[k] / cutoffs[k]));

function PatientList({ patients, histories, cutoffs, hour, end, onSelect, onHowToRead }) {
  const beds = patients.map((p) => ({ p, ...patientAt(histories[p.patient_id], hour) }));
  const sites = [...new Set(patients.map((p) => p.site))].sort();

  // Sparkline y axis: the same for every bed and fixed, so it doesn't jump.
  // 0× to 4×, the same scale as the bars elsewhere; higher values sit on the top edge.
  const yMax = 4;

  return (
    <>
      {/* Count tiles at the clock's hour */}
      <div className="count-row">
        <div className="count-tile">
          <div className="count-top">
            <span className="count-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
                   strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 18v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6" /><path d="M3 18h18" /><path d="M7 9V6" />
              </svg>
            </span>
            <span className="count-label">Patients</span>
          </div>
          <div className="count-value">{patients.length}</div>
          <div className="count-note">Sites {sites.join(" and ")}</div>
        </div>
        {COUNTED.map((level) => {
          const n = beds.filter((b) => b.level === level).length;
          return (
            <div key={level} className={`count-tile level-${levelClass(level)}${n > 0 ? " active" : ""}`}>
              <div className="count-top">
                <span className="count-icon level-icon" aria-hidden="true"><span /></span>
                <span className="count-label">{level}</span>
              </div>
              <div className="count-value">{n}</div>
              <div className="count-note">at ICU hour {hour}</div>
            </div>
          );
        })}
      </div>

      <section className="beds-section" aria-labelledby="beds-title">
        <div className="beds-head">
          <div>
            <h2 id="beds-title">Beds</h2>
            <p className="panel-sub">Line = highest score vs its alert threshold · grey line = threshold (1×)</p>
          </div>
          <button className="link-btn" onClick={onHowToRead}>How to Read This</button>
        </div>

        <div className="bed-grid">
          {beds.map(({ p, status, entry, level, lastHour, firstAlert }, i) => {
            // The score that set the level (e.g. Urgent = the 6-hour score), so
            // the number always matches the badge
            const lr = levelRatio(entry, cutoffs);
            const ratio = lr?.ratio ?? null;

            // Big figure and the line under it
            let figure = "–";
            let caption;
            if (status === "waiting") caption = "Not scored yet";
            else if (ratio === null) caption = "Score not available";
            else if (ratio < 1) {
              figure = `${ratio.toFixed(1)}×`;
              caption = "Highest score vs threshold";
            } else {
              figure = `${ratio.toFixed(1)}×`;
              caption = `${parseInt(lr.horizon)}-hour score vs threshold`;
            }

            // Footer: first alert so far, or "frozen" once their scores end
            const parts = [];
            if (status === "ended") parts.push(`Last scored at hour ${lastHour}`);
            if (firstAlert !== null) parts.push(`First alert at hour ${firstAlert}`);
            if (parts.length === 0) parts.push(status === "waiting" ? "Waiting for enough data" : "No alert so far");

            // Sparkline points up to the clock
            const points = cutoffs
              ? (histories[p.patient_id] ?? [])
                  .filter((h) => h.icu_hour <= hour)
                  .map((h) => ({ x: h.icu_hour, y: peakRatio(h, cutoffs) }))
              : [];

            return (
              <button
                key={p.patient_id}
                className={`bed-tile level-${levelClass(level)}${status === "ended" ? " ended" : ""}`}
                onClick={() => onSelect(p.patient_id)}
                aria-label={`Bed ${i + 1}, ${p.patient_id}, ${level}. Open patient review.`}
              >
                <div>
                  <div className="bed-top">
                    <span className="bed-id">Bed {i + 1}</span>
                    <AlertBadge level={level} />
                  </div>
                  <div className="bed-meta" translate="no">{p.patient_id} · Site {p.site}</div>
                </div>

                <div className="bed-figure">
                  <span className="bed-value">{figure}</span>
                  <span className="bed-caption">{caption}</span>
                </div>

                <Sparkline points={points} xMin={REPLAY_START} xMax={end} yMax={yMax}
                           level={levelClass(level)} />

                <div className="bed-foot">
                  <span>{parts.join(" · ")}</span>
                  <span className="bed-open" aria-hidden="true">Review →</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default PatientList;
