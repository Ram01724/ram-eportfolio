export default function Eyebrow({ chapter, label }) {
  return (
    <p className="eyebrow">
      <span>{chapter}</span>
      <i />
      <b>{label}</b>
    </p>
  );
}
