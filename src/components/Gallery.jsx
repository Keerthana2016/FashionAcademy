import ImageFrame from "./ImageFrame";
import "./Gallery.css";

const IMAGES = [
  {
    src: "/images/gallery/group-graduation.jpg",
    alt: "Staff and graduating students on stage",
    caption: "Graduation Day 2026",
  },
  {
    src: "/images/gallery/pattern-drafting-class.jpg",
    alt: "Pattern drafting class",
    caption: "Pattern Drafting Class",
  },
  {
    src: "/images/gallery/certificate-presentation.jpg",
    alt: "Certificate presentation",
    caption: "Certificate Presentation",
  },
  {
    src: "/images/gallery/proud-graduate.jpg",
    alt: "Proud graduate",
    caption: "Proud Graduate",
  },
  {
    src: "/images/gallery/diploma-fashion-designing.jpg",
    alt: "Diploma in Fashion Designing",
    caption: "Diploma in Fashion Designing",
  },
  {
    src: "/images/gallery/batch-2026.jpg",
    alt: "Batch of 2026",
    caption: "Batch of 2026",
  },
];

export default function Gallery() {
  return (
    <section className="gallery section" id="gallery">
      <div className="wrap">

        <div className="section-head">
          <p className="eyebrow">Life at the Academy</p>

          <h2>A Glimpse Inside Our Studio</h2>

          <p className="lede">
            Explore memorable moments from our classrooms, workshops,
            graduation ceremonies and fashion training sessions.
          </p>
        </div>

        <div className="gallery__grid">
          {IMAGES.map((img) => (
            <div className="gallery__item" key={img.caption}>
              <ImageFrame
                src={img.src}
                alt={img.alt}
                caption={img.caption}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}