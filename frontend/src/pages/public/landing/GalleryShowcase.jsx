import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const GALERI_IMAGES = [
  {
    src: "/assets/dokumentasi1.jpeg",
    webp: "/assets/dokumentasi1.webp",
    alt: "Dokumentasi Kegiatan 1",
  },
  {
    src: "/assets/dokumentasi2.jpeg",
    webp: "/assets/dokumentasi2.webp",
    alt: "Dokumentasi Kegiatan 2",
  },
  {
    src: "/assets/dokumentasi3.jpeg",
    webp: "/assets/dokumentasi3.webp",
    alt: "Dokumentasi Kegiatan 3",
  },
  {
    src: "/assets/dokumentasi4.jpeg",
    webp: "/assets/dokumentasi4.webp",
    alt: "Dokumentasi Kegiatan 4",
  },
  {
    src: "/assets/dokumentasi5.jpeg",
    webp: "/assets/dokumentasi5.webp",
    alt: "Dokumentasi Kegiatan 5",
  },
  {
    src: "/assets/dokumentasi6.jpeg",
    webp: "/assets/dokumentasi6.webp",
    alt: "Dokumentasi Kegiatan 6",
  },
  {
    src: "/assets/bpbd-kota-semarang.jpeg",
    webp: null,
    alt: "BPBD Kota Semarang",
  },
];

function GalleryPicture({ image, eager = false }) {
  return (
    <picture>
      {image.webp && <source srcSet={image.webp} type="image/webp" />}
      <img
        src={image.src}
        alt={image.alt}
        draggable={false}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}

export default function GalleryShowcase() {
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);
  const [containerWidth, setContainerWidth] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const revealRef = useRef(null);
  const timerRef = useRef(null);
  const total = GALERI_IMAGES.length;

  const { scrollYProgress } = useScroll({
    target: revealRef,
    offset: ["start 0.94", "start 0.42"],
  });
  const revealClip = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(4% 3% 4% 3% round 24px)", "inset(0% 0% 0% 0% round 0px)"],
  );
  const revealScale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);

  useEffect(() => {
    const updateWidth = () =>
      setContainerWidth(containerRef.current?.offsetWidth || 1);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const goTo = useCallback(
    (idx) => {
      setCurrent(((idx % total) + total) % total);
    },
    [total],
  );

  const next = useCallback(
    () => setCurrent((prev) => (prev + 1) % total),
    [total],
  );
  const prev = useCallback(
    () => setCurrent((prev) => (prev - 1 + total) % total),
    [total],
  );

  useEffect(() => {
    if (reduce || isHovered || isDragging) return undefined;
    timerRef.current = setInterval(next, 3500);
    return () => clearInterval(timerRef.current);
  }, [reduce, isHovered, isDragging, next]);

  const handlePointerDown = (event) => {
    setIsDragging(true);
    setStartX(event.clientX ?? event.touches?.[0]?.clientX ?? 0);
    setDragDelta(0);
  };

  const handlePointerMove = (event) => {
    if (!isDragging) return;
    const x = event.clientX ?? event.touches?.[0]?.clientX ?? 0;
    setDragDelta(x - startX);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (Math.abs(dragDelta) > 50) {
      if (dragDelta < 0) next();
      else prev();
    }
    setDragDelta(0);
  };

  const getCardTransform = (idx) => {
    let diff = idx - current;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    const absDiff = Math.abs(diff);
    const sign = diff > 0 ? 1 : diff < 0 ? -1 : 0;

    if (absDiff === 0) {
      return {
        transform: "translateX(0) translateZ(60px) rotateY(0deg) scale(1)",
        zIndex: 20,
        opacity: 1,
      };
    }

    if (absDiff === 1) {
      const dragOffset = isDragging
        ? (dragDelta / containerWidth) * 30 * sign
        : 0;
      return {
        transform: `translateX(${sign * 55 + dragOffset}%) translateZ(-80px) rotateY(${sign * -30}deg) scale(0.88)`,
        zIndex: 15 - absDiff,
        opacity: 0.85,
      };
    }

    if (absDiff === 2) {
      return {
        transform: `translateX(${sign * 90}%) translateZ(-160px) rotateY(${sign * -30}deg) scale(0.75)`,
        zIndex: 15 - absDiff,
        opacity: 0.5,
      };
    }

    return {
      transform: `translateX(${sign * 110}%) translateZ(-240px) rotateY(${sign * -30}deg) scale(0.65)`,
      zIndex: 1,
      opacity: 0,
    };
  };

  const transitionStyle = isDragging
    ? "none"
    : "transform 0.5s cubic-bezier(0.4,0,0.2,1), opacity 0.5s ease";

  return (
    <section
      className="ln-gallery"
      aria-labelledby="ln-gallery-title"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="ln-section-inner">
        <ScrollReveal className="ln-gallery__head">
          <span className="ln-kicker">
            <span className="ln-kicker__num">04</span>
            Galeri Foto
          </span>
          <h2 id="ln-gallery-title" className="ln-title ln-gallery__title">
            Dokumentasi Kegiatan
          </h2>
          <p className="ln-gallery__desc">
            Cuplikan momen penting dalam penanganan bencana di Kota Semarang.
          </p>
        </ScrollReveal>

        <motion.div
          ref={revealRef}
          className="ln-gallery__reveal"
          style={
            reduce ? undefined : { clipPath: revealClip, scale: revealScale }
          }
        >
          <div
            ref={containerRef}
            className="ln-gallery__stage"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onTouchStart={handlePointerDown}
            onTouchMove={handlePointerMove}
            onTouchEnd={handlePointerUp}
          >
            <div
              className="ln-gallery__track"
              style={{
                transform: `translateX(${isDragging ? (dragDelta / containerWidth) * 8 : 0}%)`,
                transition: isDragging
                  ? "none"
                  : "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
              }}
            >
              {GALERI_IMAGES.map((image, idx) => {
                const style = getCardTransform(idx);
                const isActive = idx === current;

                return (
                  <div
                    key={image.src}
                    className={`ln-gallery__card ${isActive ? "is-active" : ""}`}
                    style={{
                      transform: style.transform,
                      zIndex: style.zIndex,
                      opacity: style.opacity,
                      transition: transitionStyle,
                      cursor: isActive ? "default" : "pointer",
                    }}
                    onClick={() => {
                      if (!isActive) goTo(idx);
                    }}
                  >
                    <div
                      className="ln-gallery__frame"
                      style={{
                        filter: isActive
                          ? "none"
                          : "brightness(0.65) saturate(0.9)",
                      }}
                    >
                      <GalleryPicture image={image} />
                      <div
                        className="ln-gallery__shade"
                        style={{ opacity: isActive ? 1 : 0.6 }}
                      />
                      <div
                        className="ln-gallery__caption"
                        style={{
                          transform: isActive
                            ? "translateY(0)"
                            : "translateY(8px)",
                          opacity: isActive ? 1 : 0,
                        }}
                      >
                        <p className="ln-gallery__caption-title">{image.alt}</p>
                        <div className="ln-gallery__caption-bar" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className="ln-gallery__mobile"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onTouchStart={handlePointerDown}
            onTouchMove={handlePointerMove}
            onTouchEnd={handlePointerUp}
          >
            <GalleryPicture image={GALERI_IMAGES[current]} eager />
            <div className="ln-gallery__shade" style={{ opacity: 1 }} />
            <div
              className="ln-gallery__caption"
              style={{ transform: "translateY(0)", opacity: 1 }}
            >
              <p className="ln-gallery__caption-title">
                {GALERI_IMAGES[current].alt}
              </p>
              <div className="ln-gallery__caption-bar" />
            </div>
          </div>

          <div className="ln-gallery__controls">
            <button
              type="button"
              onClick={prev}
              className="ln-gallery__arrow"
              aria-label="Foto sebelumnya"
            >
              <ChevronLeft aria-hidden="true" />
            </button>

            <div className="ln-gallery__dots">
              {GALERI_IMAGES.map((image, idx) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={`ln-gallery__dot ${idx === current ? "is-active" : ""}`}
                  aria-label={`Tampilkan ${image.alt}`}
                  aria-current={idx === current ? "true" : undefined}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="ln-gallery__arrow"
              aria-label="Foto berikutnya"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
