import "./Founder.css";

export default function Founder() {
  return (
    <section className="section founder" id="founder">
      <div className="wrap founder__grid">

        <div className="founder__frame">
          <img
            src="/images/gallery/founder.jpeg"
            alt="Mrs. Sandhya - Founder of SOWTHAS Fashion Academy"
            className="founder__image"
          />
        </div>

        <div className="founder__copy">
          <p className="eyebrow">Meet the Founder</p>

          <h2>Mrs. Sandhya</h2>

          <p className="founder__role">
            Founder, SOWTHAS Fashion Academy
          </p>

          <p className="founder__body">
            What started as a personal love for creating garments turned into
            a career, and then into a calling. Mrs. Sandhya completed formal
            training in Fashion Designing while balancing family life, and
            built a reputation for quality, perfect fitting and precise
            pattern making that customers trusted again and again.
          </p>

          <p className="founder__body">
            It was that same community of customers who encouraged her to
            teach — and today she leads SOWTHAS Fashion Academy with the
            same hands-on, patient approach that built her own career.
          </p>

          <p className="founder__mission">
            “Our mission is to empower women with valuable skills, inspire
            creativity, and support them in building successful careers or
            businesses in the fashion industry.”
          </p>
        </div>

      </div>
    </section>
  );
}