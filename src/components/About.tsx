import Image from "next/image";
import BreathTile from "./BreathTile";
import { KineticHeading, Reveal } from "./Motion";

const facts = [
  { title: "Since 2010", text: "A highly regarded school on Bali's east coast." },
  { title: "RYS 200", text: "Registered with Yoga Alliance." },
  { title: "Non-commercial", text: "Supporting a local foundation, our staff and community." },
  { title: "Holistic care", text: "Education, clinical expertise and healing treatments." },
];

export default function About() {
  return (
    <section id="about" className="frame bg-white">
      <div className="about-grid">
        <Reveal className="about-photos">
          <div className="photo tall shape-badge">
            <Image
              src="/images/aerial-beach.webp"
              alt="Aerial view of the white sand beach and blue lagoon beside Power of Now Oasis in Sanur"
              fill
              sizes="(min-width: 1024px) 60vw, 120vw"
            />
          </div>
          <div className="photo">
            <Image
              src="/images/aerial-gardens.webp"
              alt="Lush gardens and the bamboo shala at Power of Now Oasis seen from above"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
          <BreathTile />
        </Reveal>

        <div className="about-copy">
          <KineticHeading className="h2" text="Practice at our beachfront bamboo shala" />
          <Reveal delay={0.1}>
            <p className="lead">
              White sand beach, blue lagoon, a peaceful and safe place to grow. Daily classes, teacher trainings and holistic
              treatments, all under one turtle-shaped bamboo roof.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="facts">
            {facts.map((f) => (
              <div key={f.title} className="fact">
                <strong>{f.title}</strong>
                <span>{f.text}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
