import Image from "next/image";
import { KineticHeading, Reveal } from "./Motion";
import RetreatPlanner from "./RetreatPlanner";

export default function Retreats() {
  return (
    <section id="retreats" className="frame bg-deep">
      <div className="retreats-grid">
        <div className="retreats-copy">
          <KineticHeading className="h2" text="Rest & reconnect on a health retreat" />
          <Reveal delay={0.1}>
            <p className="lead muted">
              Individual plans tailored to your needs, with healthy meals, airport transfers and unlimited yoga at our beachfront
              studio.
            </p>
          </Reveal>
          <Reveal delay={0.16} className="planner">
            <RetreatPlanner />
          </Reveal>
        </div>

        <Reveal className="retreats-photos" delay={0.1}>
          <div className="photo tall">
            <Image
              src="/images/flower-bath.webp"
              alt="Guest relaxing in a flower bath during a wellness retreat"
              fill
              sizes="(min-width: 1024px) 75vw, 130vw"
              style={{ objectPosition: "38% 50%" }}
            />
          </div>
          <div className="photo shape-badge">
            <Image
              src="/images/hammock-retreat.webp"
              alt="Retreat guest resting in a hammock in the garden"
              fill
              sizes="(min-width: 1024px) 30vw, 100vw"
              style={{ objectPosition: "50% 30%" }}
            />
          </div>
          <div className="photo">
            <Image
              src="/images/river-meditation.webp"
              alt="Meditation by a jungle river in Bali"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
