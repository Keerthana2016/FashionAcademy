import { IconTape, IconHeart, IconSpark, IconThread } from "./Icons";
import "./WhyUs.css";

const FEATURES = [
  {
    icon: IconTape,
    title: "Precision that built a reputation",
    text: "Perfect fitting and precise pattern making aren't a slogan here — they're the exact skills that earned SOWTHAS Fashion its first loyal customers.",
  },
  {
    icon: IconHeart,
    title: "Taught for real beginners",
    text: "Pattern making and construction are broken down into simple, easy-to-follow steps, so complete beginners learn with confidence, not confusion.",
  },
  {
    icon: IconSpark,
    title: "Hands-on, not theory-heavy",
    text: "You'll spend your class time cutting, pinning and stitching — practical work and professional technique, guided in person.",
  },
  {
    icon: IconThread,
    title: "Individual attention",
    text: "Every student is guided one-on-one through her own pace and pattern, not left to keep up with a crowded classroom.",
  },
];

export default function WhyUs() {
  return (
    <section className="section why-us" id="why-us">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Why SOWTHAS</p>
          <h2>Taught by someone who built a career on it.</h2>
        </div>

        <div className="why-us__grid">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div className="feature" key={f.title}>
                <Icon className="feature__icon" />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
