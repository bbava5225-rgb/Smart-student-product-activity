export default function BarChart({ labels, values, suffix = "" }) {
  const maxVal = Math.max(...values, 1);

  return (
    <div className="bar-chart">
      {labels.map((label, idx) => {
        const val = values[idx];
        const heightPct = Math.max((val / maxVal) * 100, 8);
        return (
          <div className="bar-col" key={label}>
            <span className="bar-val">
              {val}
              {suffix}
            </span>
            <div
              className="bar-stick"
              style={{ height: `${heightPct}%` }}
              title={`${label}: ${val}${suffix}`}
            />
            <span className="bar-label">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
