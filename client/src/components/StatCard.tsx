type StatCardProps = {
  title: string;
  value: string;
  percent: string;
  accent: "blue" | "orange";
  note: string;
  noteValue: string;
};

// One summary card (student UI)
function StatCard({ title, value, percent, accent, note, noteValue }: StatCardProps) {
  return (
    <article className={`stat-card accent-${accent}`}>
      <p className="stat-title">{title}</p>
      <div className="stat-row">
        <h3 className="stat-value">{value}</h3>
        <span className={`stat-pill pill-${accent}`}>↑ {percent}</span>
      </div>
      <p className="stat-note">
        {note} <strong>{noteValue}</strong> this year
      </p>
    </article>
  );
}

export default StatCard;
