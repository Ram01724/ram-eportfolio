import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import DidPanel from "@/components/DidPanel";
import Pills from "@/components/Pills";
import { ram } from "@/data/ram";

export default function AlsoBuilt() {
  const a = ram.also;
  return (
    <Reveal as="section" className="shell ch" id="also">
      <Eyebrow chapter="Chapter 03" label="Also built" />
      <h2 className="d">
        {a.heading} <em>{a.headingAccent}</em>
      </h2>

      {a.groups.map((g, i) => (
        <DidPanel
          key={g.name}
          title={g.name}
          items={g.items}
          style={i > 0 ? { marginTop: "1.5rem" } : undefined}
        />
      ))}

      <Pills items={a.pills} />
    </Reveal>
  );
}
