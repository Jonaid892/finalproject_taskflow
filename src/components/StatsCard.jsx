function StatsCard({ label, value, icon }) {
  return (
    <div className="stats-card">
      <span className="stats-icon">{icon}</span>
      <div>
        <p className="stats-value">{value}</p>
        <p className="stats-label">{label}</p>
      </div>
    </div>
  )
}

export default StatsCard
