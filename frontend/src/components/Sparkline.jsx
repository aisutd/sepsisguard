// Small trend line for a Ward tile: the patient's highest score divided by its
// threshold (1× = at the alert threshold), hour by hour up to the replay clock.
//
// Props:
//   points  [{ x: icu_hour, y: ratio }] up to the clock (may be empty)
//   xMin, xMax  the clock's full range, the same on every tile so beds line up
//   yMax    the same on every tile, so heights can be compared across beds
//   level   CSS level class for the end dot ("urgent", "none", ...)
//
// Chart rules (dataviz): one series, so no legend; 2px line, a light wash
// under it, a solid hairline at the threshold, an 8px end dot with a white ring.
const W = 240;
const H = 60;
const PAD = 5;

function Sparkline({ points, xMin, xMax, yMax, level }) {
  const sx = (x) => PAD + ((x - xMin) / Math.max(xMax - xMin, 1)) * (W - 2 * PAD);
  const sy = (y) => H - PAD - (Math.min(y, yMax) / yMax) * (H - 2 * PAD);
  const line = points.map((p) => `${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(" ");
  const last = points[points.length - 1];

  return (
    <svg className="spark" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      {/* Threshold (1×) */}
      <line className="spark-threshold" x1={PAD} x2={W - PAD} y1={sy(1)} y2={sy(1)} />
      {points.length > 1 && (
        <>
          <polygon className="spark-area"
                   points={`${sx(points[0].x)},${H - PAD} ${line} ${sx(last.x)},${H - PAD}`} />
          <polyline className="spark-line" points={line} />
        </>
      )}
      {last && (
        <circle className={`spark-dot level-${level}`} cx={sx(last.x)} cy={sy(last.y)} r="4" />
      )}
    </svg>
  );
}

export default Sparkline;
