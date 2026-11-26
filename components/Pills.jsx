export default function Pills({ items }) {
  return (
    <div className="pills">
      {items.map((p) => (
        <span className="pill" key={p}>{p}</span>
      ))}
    </div>
  );
}
