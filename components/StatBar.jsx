export default function StatBar({ stats }) {
  return (
    <dl className="bar">
      {stats.map((s) => (
        <div key={s.k}>
          <dt>{s.k}</dt>
          <dd className={s.live ? "live" : undefined}>{s.v}</dd>
        </div>
      ))}
    </dl>
  );
}
