import { IconScissors, IconTape, IconThread, IconBriefcase, IconPin } from "./Icons";
import StitchDivider from "./StitchDivider";
import "./Programs.css";

const PROGRAMS = [
  {
    icon: IconScissors,
    level: "Beginner",
    title: "Basic Tailoring & Stitching",
    text: "Start from zero — the sewing machine, seams, hems and everyday garments, taught one step at a time.",
    rotate: -3,
  },
  {
    icon: IconTape,
    level: "Our Specialty",
    title: "Pattern Making & Draping",
    text: "Precise blocks and perfect fitting — the exact skill that built SOWTHAS Fashion's reputation, now taught in detail.",
    rotate: 2,
  },
  {
    icon: IconThread,
    level: "Intermediate",
    title: "Fashion Designing",
    text: "Sketching, design development and construction — turning an idea on paper into a garment that fits.",
    rotate: -2,
  },
  {
    icon: IconBriefcase,
    level: "Advanced",
    title: "Boutique & Entrepreneurship",
    text: "Costing, client fittings and running your own tailoring practice or boutique with confidence.",
    rotate: 3,
  },
];

export default function Programs() {
  return (
    <section className="section programs" id="programs">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Programs</p>
          <h2>Choose your path in the craft.</h2>
          <p className="lede">
            Every program is practical and industry-focused, built for
            complete beginners as much as for women ready to turn a skill
            into a business.
          </p>
        </div>

        <div className="programs__grid">
          {PROGRAMS.map((p) => {
            const Icon = p.icon;
            return (
              <article
                className="swatch"
                key={p.title}
                style={{ "--tilt": `${p.rotate}deg` }}
              >
                <IconPin className="swatch__pin" />
                <Icon className="swatch__icon" />
                <span className="swatch__level">{p.level}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            );
          })}
        </div>
      </div>
      <div className="wrap"><StitchDivider /></div>
    </section>
  );
}
