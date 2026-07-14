import StitchDivider from "./StitchDivider";
import "./Testimonials.css";

const QUOTES = [
  {
    name: "Priya",
    tag: "Basic Tailoring batch",
    text: "I had never touched a sewing machine before this. Within a few weeks I was stitching my own blouses — the guidance was that patient.",
  },
  {
    name: "Meena",
    tag: "Pattern Making & Draping",
    text: "The fitting techniques here are different — precise, explained properly, and repeated until it actually clicks.",
  },
  {
    name: "Kavitha",
    tag: "Boutique & Entrepreneurship",
    text: "I walked in wanting a hobby and walked out with a plan to start my own boutique. Grateful for the push.",
  },
];

export default function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Student Voices</p>
          <h2>Skills that turned into confidence.</h2>
        </div>

        <div className="testimonials__grid">
          {QUOTES.map((q, i) => (
            <figure className="postcard" key={q.name} style={{ "--tilt": `${i % 2 === 0 ? -2 : 2}deg` }}>
              <blockquote>&ldquo;{q.text}&rdquo;</blockquote>
              <figcaption>
                <span className="postcard__name">{q.name}</span>
                <span className="postcard__tag">{q.tag}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="wrap"><StitchDivider /></div>
    </section>
  );
}
