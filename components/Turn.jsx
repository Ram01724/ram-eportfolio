import Reveal from "@/components/Reveal";

export default function Turn({ children }) {
  return (
    <Reveal className="shell turn">
      <p>{children}</p>
    </Reveal>
  );
}
