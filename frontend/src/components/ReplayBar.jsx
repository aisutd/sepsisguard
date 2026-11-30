import { REPLAY_START, SPEEDS } from "../replay";

// Replay controls in the top bar: Play/Pause, the ICU hour readout, an hour
// slider, speed, "Next Alert" and Reset. They control the one shared
// clock (useReplayClock in replay.js), so the Ward, Patient Review and Alerts
// all move together.
// Props: clock (from useReplayClock), nextAlert (hour or null).
function ReplayBar({ clock, nextAlert }) {
  const atEnd = clock.hour >= clock.end;
  const playLabel = clock.playing ? "Pause" : atEnd ? "Replay" : "Play";

  return (
    <div className="replay-bar">
      <button
        className="replay-play"
        onClick={clock.playing ? clock.pause : clock.play}
        aria-label={`${playLabel} replay`}
        title={playLabel}
      >
        {clock.playing ? (
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
            <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
          </svg>
        ) : atEnd ? (
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none"
               stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 0 3-6.7" /><polyline points="3 3 3 9 9 9" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" fill="currentColor" />
          </svg>
        )}
      </button>

      {/* Hour readout: a pulsing dot while the replay runs */}
      <div className="replay-readout">
        <span className={`replay-live${clock.playing ? " on" : ""}`} aria-hidden="true" />
        <span className="replay-label">ICU hour</span>
        <span className="replay-hour">{clock.hour}</span>
        <span className="replay-of">/ {clock.end}</span>
      </div>

      {/* Drag to any hour; dragging pauses */}
      <input
        type="range"
        className="replay-slider"
        min={REPLAY_START}
        max={clock.end}
        value={clock.hour}
        onChange={(e) => clock.goTo(Number(e.target.value))}
        aria-label="ICU hour"
      />

      <select
        className="replay-speed"
        value={clock.speed}
        onChange={(e) => clock.setSpeed(Number(e.target.value))}
        aria-label="Replay speed"
      >
        {SPEEDS.map((s) => <option key={s} value={s}>{s}× speed</option>)}
      </select>

      <button className="btn btn-ghost" disabled={nextAlert === null} onClick={() => clock.goTo(nextAlert)}>
        Next Alert
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none"
             stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 6 15 12 9 18" />
        </svg>
      </button>
      <button className="btn btn-ghost" onClick={clock.reset}>Reset</button>
    </div>
  );
}

export default ReplayBar;
