import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import { ram } from "@/data/ram";

export default function Proof() {
  const p = ram.proof;
  return (
    <Reveal as="section" className="shell ch" id="proof">
      <Eyebrow chapter="Chapter 05" label="Proof" />
      <h2 className="d">
        {p.heading} <em>{p.headingAccent}</em>
      </h2>

      <div className="proof">
        {p.items.map((c) => (
          <div key={c.t}>
            <strong>{c.t}</strong>
            <span>{c.by}</span>
            <time>{c.when}</time>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
