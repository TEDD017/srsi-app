export default function ScoreBar({ label, value, color = '#2b6cb0' }) {
  const pct = Math.round(value * 100)
  return (
    <div className="score-bar">
      <div className="score-bar-label">
        <span>{label}</span>
        <span className="score-bar-value">{pct}%</span>
      </div>
      <div className="score-bar-track">
        <div
          className="score-bar-fill"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}
