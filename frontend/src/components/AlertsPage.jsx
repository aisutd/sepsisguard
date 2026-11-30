import AlertBadge from "./AlertBadge";
import { ALERT_LEVELS, levelClass } from "../alertLevels";
import { isAlert, levelRatio, patientAt } from "../replay";

// Alerts page: every patient with an alert at the clock's hour, most serious
// first, as a table. It follows the same replay clock as the Ward (App.jsx).
// Clicking "Review patient" opens that patient on Patient Review.
function AlertsPage({ patients, histories, cutoffs, hour, onSelect }) {
  const rows = patients
    .map((p, i) => ({ p, bed: i + 1, ...patientAt(histories[p.patient_id], hour) }))
    .filter((r) => isAlert(r.level))
    .sort((a, b) => ALERT_LEVELS.indexOf(a.level) - ALERT_LEVELS.indexOf(b.level));

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>Alerts at ICU Hour {hour}</h2>
          <p className="panel-sub">Select a patient to open their review</p>
        </div>
        <span className="pill">{rows.length} {rows.length === 1 ? "alert" : "alerts"}</span>
      </div>

      {rows.length === 0 ? (
        <div className="empty">
          <span className="empty-icon" aria-hidden="true">✓</span>
          <div>
            <strong>No alerts at this hour.</strong>
            <p className="muted">Press play or use "Next alert" in the top bar to move the replay forward.</p>
          </div>
        </div>
      ) : (
        <table className="data-table alert-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Bed · Site</th>
              <th>Level</th>
              <th>Score vs threshold</th>
              <th>First alert</th>
              <th aria-label="Action" />
            </tr>
          </thead>
          <tbody>
            {rows.map(({ p, bed, level, entry, firstAlert, status, lastHour }) => {
              const lr = levelRatio(entry, cutoffs);
              return (
                <tr key={p.patient_id} className={`level-${levelClass(level)}`}>
                  <td>
                    <div className="cell-strong" translate="no">{p.patient_id}</div>
                    <div className="cell-sub">Case study</div>
                  </td>
                  <td>
                    <div>Bed {bed}</div>
                    <div className="cell-sub">Site {p.site}</div>
                  </td>
                  <td><AlertBadge level={level} /></td>
                  <td className="mono">
                    {lr ? <>{lr.ratio.toFixed(1)}× <span className="cell-sub">({parseInt(lr.horizon)}-hour)</span></> : "–"}
                  </td>
                  <td>
                    <div className="mono">Hour {firstAlert}</div>
                    <div className="cell-sub">
                      {hour === firstAlert ? "Started this hour" : `${hour - firstAlert} hours ago`}
                      {status === "ended" && ` · last scored at ${lastHour}`}
                    </div>
                  </td>
                  <td className="cell-action">
                    <button className="btn btn-primary btn-small" onClick={() => onSelect(p.patient_id)}>
                      Review Patient →
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default AlertsPage;
