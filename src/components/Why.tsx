import Image from "next/image";
import { Arrow, Award, Hands, Heart, Home, Shield, Users } from "./Icons";
import { KineticHeading, Reveal } from "./Motion";

const tiles = [
  { area: "f1", Icon: Award, title: "Yoga Alliance accredited", text: "Upgraded standards and ethics policy." },
  { area: "f2", Icon: Users, title: "20 students maximum", text: "Personal attention and assistance assured." },
  { area: "f3", Icon: Heart, title: "Holistic care", text: "Ayurveda, Chinese medicine and local healers." },
  { area: "f4", Icon: Hands, title: "Karma yoga", text: "A charitable foundation with local scholarships." },
  { area: "f5", Icon: Shield, title: "Equality for all", text: "Zero-tolerance harassment policy in place." },
];

export default function Why() {
  return (
    <section id="why" className="frame bg-mist">
      <div className="why-grid">
        <div className="why-head">
          <KineticHeading className="h2" text="Why choose Power of Now Oasis?" />
          <Reveal delay={0.1}>
            <p className="lead">Honesty, integrity and authenticity. Every photo and detail you see here is true and real.</p>
          </Reveal>
        </div>

        {tiles.map(({ area, Icon, title, text }, i) => (
          <Reveal key={area} className={`why-tile why-${area}`} delay={0.05 * i}>
            <Icon size={30} className="icon" />
            <h3 className="h3">{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}

        <Reveal className="why-tile why-f6 is-teal" delay={0.25}>
          <a href="https://kolonialhouse.com/" target="_blank" rel="noopener" className="why-link">
            <Home size={30} className="icon" />
            <h3 className="h3">Stay at Kolonial House</h3>
            <p>
              Our sister boutique hotel, a short walk from the shala <Arrow size={16} />
            </p>
          </a>
        </Reveal>

        <Reveal className="photo why-p1">
          <Image
            src="/images/community-practice.webp"
            alt="Community class in the beachfront bamboo shala"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        </Reveal>
        <Reveal className="photo why-p2" delay={0.1}>
          <Image
            src="/images/partner-balance.webp"
            alt="Students practising partner balance poses in the bamboo shala"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
