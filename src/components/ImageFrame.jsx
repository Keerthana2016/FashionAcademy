import "./Gallery.css";

export default function ImageFrame({ src, alt, caption }) {
  return (
    <figure className="image-frame">
      <img src={src} alt={alt} />

      <figcaption className="gallery__caption">
        {caption}
      </figcaption>
    </figure>
  );
}