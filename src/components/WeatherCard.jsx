export default function WeatherCard({ title, value, unit, detail, icon }) {
  return (
    <article className="metric-card">
      <div className="metric-top">
        <span className="metric-icon" aria-hidden="true">{icon}</span>
        <span className="metric-title">{title}</span>
      </div>
      <p className="metric-value">{value}<span>{unit}</span></p>
      <p className="metric-detail">{detail}</p>
    </article>
  );
}
