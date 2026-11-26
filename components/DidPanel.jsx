export default function DidPanel({ title, items, style }) {
  return (
    <div className="did" style={style}>
      <div className="did-h"><span>{title}</span></div>
      <div className="did-b">
        {items.map((it, i) => (
          <div key={it.t}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <strong>{it.t}</strong>
              <p>{it.p}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
