import StitchDivider from "./StitchDivider";
import "./About.css";

const MILESTONES = [
  {
    mark: "1",
    title: "A young passion",
    text: "From childhood, Mrs. Sandhya was drawn to creating garments — teaching herself the quiet discipline of the needle long before it became a profession.",
  },
  {
    mark: "2",
    title: "Formal training, after marriage",
    text: "Balancing family life, she pursued formal Fashion Designing training to sharpen the craft she had always practiced by instinct.",
  },
  {
    mark: "3",
    title: "SOWTHAS Fashion is born",
    text: "Precise pattern making and perfect fitting earned her the trust of customer after customer — and their encouragement planted the idea of teaching.",
  },
  {
    mark: "4",
    title: "SOWTHAS Fashion Academy",
    text: "What began as a tailoring practice grew into a full academy — a trusted platform for women who want a real, independent career.",
  },
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap">
        <div className="about__grid">
          <div>
            <p className="eyebrow">Our Story</p>
            <h2>From one woman's needle<br />to an academy of many.</h2>
            <p className="lede">
              SOWTHAS Fashion Academy was born from a lifelong passion for
              tailoring and fashion designing — and grew into a mission to
              share that skill with every woman who wants to build a career
              of her own.
            </p>

            <blockquote className="about__quote">
              “Her commitment to quality, perfect fitting, and precise
              pattern making earned the trust and appreciation of many
              satisfied customers.”
            </blockquote>

            <p className="about__body">
              At SOWTHAS Fashion Academy, we believe anyone can learn
              tailoring with the right guidance. Our teaching methods
              simplify pattern making and garment construction, making them
              easy to understand even for complete beginners — through
              hands-on practice, professional technique, and attention to
              every individual student.
            </p>
          </div>

          <ol className="tape">
            {MILESTONES.map((m) => (
              <li key={m.mark} className="tape__item">
                <span className="tape__mark">{m.mark}</span>
                <div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="wrap"><StitchDivider /></div>
    </section>
  );
}
