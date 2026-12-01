// Patient card at the top of Patient Review:
//   Patient 3
//   p109388 · Site B · ICU hour 36 of 36 · 14 of 35 measurements missing
// The alert level is on the cards and chart below, so it isn't repeated here.
// The outcome is never shown as words: the chart marks sepsis onset only once
// the replay clock passes it (RiskHistoryChart.jsx).
//
// Props:
//   detail  the GET /patients/{id} response
//   number  the patient's position in the bed order (1 = Bed 1)
//   hour    the clock's hour, capped at the snapshot
function PatientHeader({ detail, number, hour }) {
  const { confidence } = detail;

  return (
    <div className="patient-card-info">
      <h2 className="patient-name">Patient {number}</h2>
      <div className="patient-facts">
        <span translate="no">{detail.patient_id}</span>
        <span>Site {detail.site}</span>
        <span>ICU hour {hour} of {detail.snapshot_icu_hour}</span>
        {/* Inputs blank in the raw data at this hour, filled in by the cleaning step */}
        {confidence?.available && (
          <span>{confidence.imputed_count} of {confidence.total_inputs} measurements missing</span>
        )}
      </div>
    </div>
  );
}

export default PatientHeader;
