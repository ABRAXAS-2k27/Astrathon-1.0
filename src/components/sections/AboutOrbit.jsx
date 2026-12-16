// React Bits components: adjust these two paths to where the CLI puts them
import { ArrowDown } from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";
import CountUp from "../ui/CountUp";
import "./AboutOrbit.css";

const cards = [
  ["About Astrathon", "Astrathon is a 24-hour physics-based hackathon by Team Abraxas, NIT Hamirpur. Students build working solutions to real-world problems rooted in physics, using AI, software, hardware, simulations or any other technology. Researchers, academic experts and industry mentors guide the teams, and an expert jury judges the final demos."],
  ["About Team Abraxas", "Team Abraxas is the departmental club of the Department of Physics and Photonics Science, NIT Hamirpur. We take physics beyond the classroom through workshops, hands-on projects and technical events, and we help students turn scientific ideas into real-world solutions."],
];
const stats = [[400, "Expected registrations"], [250, "Expected participants"], [60, "Expected project submissions"]];

/** Place directly after <OrbitalAscent />: it rises over the planet. */
export default function AboutOrbit() {
  return (
    <section className="ab" id="about">
      <div className="ab__cards">
        {cards.map(([title, text]) => (
          <SpotlightCard key={title} className="ab__card" spotlightColor="rgba(34, 211, 238, 0.18)">
            <h3>{title}</h3>
            <p>{text}</p>
          </SpotlightCard>
        ))}
      </div>
      <dl className="ab__stats">
        {stats.map(([n, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd><CountUp to={n} duration={1.4} />+</dd>
          </div>
        ))}
      </dl>
      <a href="#tracks" className="mt-8 inline-flex items-center gap-2 text-sm text-starlight-blue transition-colors hover:text-white">
        Explore the tracks <ArrowDown className="h-4 w-4" />
      </a>
    </section>
  );
}
