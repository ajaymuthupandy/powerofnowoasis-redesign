import Image from "next/image";
import { videos } from "@/lib/content";
import { Arrow, Calendar, Check, Play } from "./Icons";
import { KineticHeading, Reveal } from "./Motion";
import EnquireLink from "./EnquireLink";
import VideoButton from "./VideoButton";

const points = [
  "Yoga Alliance accredited, 27-day Hatha & Vinyasa course",
  "20 students maximum, personal attention assured",
  "Expert teachers, visiting lecturers and full support staff",
  "Beachfront location: less tourism, relaxed atmosphere",
];

export default function Training() {
  return (
    <section id="training" className="frame bg-mist training">
      <div className="training-top">
        <KineticHeading className="h2" text="Become a 200-hour yoga teacher in Bali" />
        <Reveal className="side" delay={0.1}>
          <p className="lead">Four weeks of study, self-practice and community, right on the beach in Sanur.</p>
          <div className="hero-ctas">
            <EnquireLink subject="Yoga Teacher Training" message="Hi! I'd like to join the 200-hour Yoga Teacher Training (8 Nov – 4 Dec 2026). Could you send me the details?" className="btn btn-solid">
              Ask about dates <Arrow size={18} />
            </EnquireLink>
            <VideoButton id={videos.graduates.id} title={videos.graduates.title} className="btn btn-ghost">
              <Play size={18} /> Graduate stories
            </VideoButton>
          </div>
        </Reveal>
      </div>

      <Reveal className="training-grid" delay={0.15}>
        <div className="photo wide">
          <Image
            src="/images/ytt-graduation.webp"
            alt="Teacher training graduates in white with flower garlands in the bamboo shala"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            style={{ objectPosition: "50% 45%" }}
          />
        </div>
        <div className="training-card">
          <ul className="check-list">
            {points.map((p) => (
              <li key={p}>
                <Check size={20} />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="chips">
            {["Asana", "Pranayama", "Anatomy", "Philosophy"].map((c) => (
              <span key={c} className="chip">
                {c}
              </span>
            ))}
          </div>
          <EnquireLink subject="Yoga Teacher Training" message="Hi! I'd like to join the 200-hour Yoga Teacher Training (8 Nov – 4 Dec 2026). Could you send me the details?" className="intake">
            <Calendar size={22} />
            <span>
              Next intake <b>8 Nov – 4 Dec 2026</b>
            </span>
          </EnquireLink>
        </div>
        <div className="photo shape-badge">
          <Image
            src="/images/alignment-class.webp"
            alt="Posture breakdown during an alignment class in the teacher training"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            style={{ objectPosition: "62% 50%" }}
          />
        </div>
      </Reveal>
    </section>
  );
}
