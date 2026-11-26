import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import { ram } from "@/data/ram";

export default function Toolkit() {
  const t = ram.toolkit;
  return (
    <Reveal as="section" className="ch ch-alt" id="toolkit">
      <div className="shell">
        <Eyebrow chapter="Chapter 04" label="Toolkit" />
        <div className="kit">
          <h2 className="d">
            {t.heading} <em>{t.headingAccent}</em>
          </h2>
          <div className="kit-rows">
            {t.rows.map((r, i) => (
              <div key={r.t}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <strong>{r.t}</strong>
                <span className="v">{r.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
