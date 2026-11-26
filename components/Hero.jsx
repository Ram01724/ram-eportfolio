import Eyebrow from "@/components/Eyebrow";
import StatBar from "@/components/StatBar";
import { ram } from "@/data/ram";

export default function Hero() {
  const h = ram.hero;
  return (
    <section className="shell hero" id="top">
      <Eyebrow chapter="Prologue" label={h.kicker} />

      <h1 className="d">
        {h.headline} <em>{h.headlineAccent}</em>
      </h1>

      <p className="hero-lede">
        <b>{ram.name}</b> {h.lede}
      </p>

        <div className="row">
        <a className="btn btn-pale" href="#meet">Start the story ↓</a>
        <a className="btn" href={ram.resume} target="_blank" rel="noopener noreferrer">
          Short on time? Get the resume ↓
        </a>
        <a className="btn" href={`mailto:${ram.email}`}>Email Ram</a>
      </div>
      <StatBar stats={h.stats} />
    </section>
  );
}
