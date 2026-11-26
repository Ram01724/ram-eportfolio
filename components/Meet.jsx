import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import { ram } from "@/data/ram";

export default function Meet() {
  const m = ram.meet;
  return (
    <Reveal as="section" className="shell ch" id="meet">
      <Eyebrow chapter="Chapter 01" label="Meet Ram" />
      <h2 className="d">
        {m.heading} <em>{m.headingAccent}</em>
      </h2>

      <div className="meet">
        <div>
          <div className="shot">
            {m.photo && <img src={m.photo} alt={ram.name} />}
          </div>
        </div>

        <div>
          {m.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <dl className="rows">
            {m.education.map((e) => (
              <div key={e.what}>
                <dt>{e.when}</dt>
                <dd>
                  <strong>{e.what}</strong>
                  <small>{e.note}</small>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Reveal>
  );
}
