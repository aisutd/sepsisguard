import AlertBadge from "./AlertBadge";

// Patient card at the top of Patient Review, all on one row:
//   Patient 3  p109388 · Site B · ICU hour 36 of 36 · 14 of 35 measurements missing   [Urgent] ‹ Prev · 3 of 8 · Next ›
// The outcome is never shown as words: the chart marks sepsis onset only once
// the replay clock passes it (RiskHistoryChart.jsx).
//
// Props:
//   detail     the GET /patients/{id} response (null while loading)
//   patientId  shown on its own while the details load
//   number     the patient's position in the bed order (1 = Bed 1)
//   total      how many patients there are
//   hour       the clock's hour, capped at the snapshot
//   level      alert level at the clock's hour
//   onPrev / onNext  move to the previous / next patient (null = no more)
function PatientHeader({ detail, patientId, number, total, hour, level, onPrev, onNext }) {
  const confidence = detail?.confidence;

  return (
    <div className="patient-card-row">
      <div className="patient-card-info">
        <h2 className="patient-name">Patient {number}</h2>
        <div className="patient-facts">
          <span translate="no">{detail?.patient_id ?? patientId}</span>
          {detail && <span>Site {detail.site}</span>}
          {detail && <span>ICU hour {hour} of {detail.snapshot_icu_hour}</span>}
          {/* Inputs blank in the raw data at this hour, filled in by the cleaning step */}
          {confidence?.available && (
            <span>{confidence.imputed_count} of {confidence.total_inputs} measurements missing</span>
          )}
        </div>
      </div>

      <div className="patient-card-actions">
        {detail && <AlertBadge level={level} />}
        <nav className="patient-pager" aria-label="Switch patient">
          <button className="pager-btn" disabled={!onPrev} onClick={onPrev} aria-label="Previous patient">‹ Prev</button>
          <span className="pager-pos">{number} of {total}</span>
          <button className="pager-btn" disabled={!onNext} onClick={onNext} aria-label="Next patient">Next ›</button>
        </nav>
      </div>
    </div>
  );
}

export default PatientHeader;
