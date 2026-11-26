import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import StatBar from "@/components/StatBar";
import DidPanel from "@/components/DidPanel";
import Pills from "@/components/Pills";
import { ram } from "@/data/ram";

export default function Project() {
  const p = ram.project;
  return (
    <Reveal as="section" className="ch ch-alt" id="project">
      <div className="shell">
        <Eyebrow chapter="Chapter 02" label="The project" />

        <div className="proj-top">
          <div>
            <h2 className="d" style={{ marginBottom: ".4rem" }}>{p.name}</h2>
            <p className="proj-kicker">{p.kicker}</p>
          </div>
          <p>{p.blurb}</p>
        </div>

        <StatBar stats={p.stats} />
        <DidPanel title="What he did" items={p.did} />
        <Pills items={p.pills} />

        <div className="row" style={{ marginTop: "2rem" }}>
          <a className="btn" href={ram.liveProject} target="_blank" rel="noopener noreferrer">
            Visit the live site ↗
          </a>
        </div>
      </div>
    </Reveal>
  );
}
