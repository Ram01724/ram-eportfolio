import Clock from "@/components/Clock";
import { ram } from "@/data/ram";

const LINKS = [
  ["#meet", "Meet Ram"],
  ["#project", "The project"],
  ["#also", "Also built"],
  ["#toolkit", "Toolkit"],
  ["#proof", "Proof"],
  ["#move", "Your move"],
];

export default function Nav() {
  return (
    <nav className="nav">
      <div className="shell nav-in">
        <a className="brand" href="#top">
          <i>{ram.initials}</i>
          <span>{ram.shortName}</span>
        </a>
        <div className="nav-mid">
          {LINKS.map(([href, label]) => (
            <a href={href} key={href}>{label}</a>
          ))}
        </div>
        <Clock />
      </div>
    </nav>
  );
}
