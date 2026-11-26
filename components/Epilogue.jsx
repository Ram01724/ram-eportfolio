import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import CopyEmail from "@/components/CopyEmail";
import { ram } from "@/data/ram";

export default function Epilogue() {
  const e = ram.epilogue;
  return (
    <Reveal as="section" className="shell ch" id="move">
      <Eyebrow chapter="Epilogue" label="Your move" />
      <h2 className="d" style={{ maxWidth: "19ch" }}>
        {e.heading} <em>{e.headingAccent}</em>
      </h2>

      <p style={{ color: "var(--ink-soft)", maxWidth: "56ch", marginBottom: "2.2rem" }}>
        {e.blurb}
      </p>

      <div className="row">
        <a className="mail" href={`mailto:${ram.email}`}>{ram.email} ↗</a>
        <CopyEmail email={ram.email} />
      </div>

      <div className="contact">
        <a href={`tel:${ram.phoneHref}`}>
          <div className="k">Phone</div>
          <div className="v">{ram.phone} ↗</div>
        </a>

        <a href={ram.resume} target="_blank" rel="noopener noreferrer">
          <div className="k">Resume</div>
          <div className="v">Download PDF ↗</div>
        </a>

        <a href={ram.github} target="_blank" rel="noopener noreferrer">
          <div className="k">GitHub</div>
          <div className="v">{ram.githubLabel} ↗</div>
        </a>

        {ram.linkedin ? (
          <a href={ram.linkedin} target="_blank" rel="noopener noreferrer">
            <div className="k">LinkedIn</div>
            <div className="v">{ram.linkedinLabel || "LinkedIn"} ↗</div>
          </a>
        ) : (
          <div className="cell">
            <div className="k">LinkedIn</div>
            <div className="v">Ilagay sa data/ram.js</div>
          </div>
        )}

        <a href={ram.liveProject} target="_blank" rel="noopener noreferrer">
          <div className="k">Live project</div>
          <div className="v">{ram.project.name} ↗</div>
        </a>

        <div className="cell">
          <div className="k">Based in</div>
          <div className="v">{ram.location}</div>
        </div>
      </div>
    </Reveal>
  );
}