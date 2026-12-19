import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { asset } from "../../lib/asset";

export default function Carousel({ images }) {
  const [current, setCurrent] = useState(0);
  const many = images.length > 1;
  const move = (step) => setCurrent((c) => (c + step + images.length) % images.length);
  const image = images[current];

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  };

  return (
    <figure className="carousel" onKeyDown={many ? onKeyDown : undefined}>
      <div className="carousel-frame">
        <img src={asset(image.src)} alt={image.caption} loading="lazy" />
        {many && (
          <>
            <button className="carousel-btn carousel-btn-prev" onClick={() => move(-1)} aria-label="Imagen anterior">
              <ChevronLeft size={18} />
            </button>
            <button className="carousel-btn carousel-btn-next" onClick={() => move(1)} aria-label="Imagen siguiente">
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>
      <figcaption className="carousel-caption">
        <span>{image.caption}</span>
        {many && <span>{current + 1} / {images.length}</span>}
      </figcaption>
    </figure>
  );
}
