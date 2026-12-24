import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { FileText, Map, Search } from "lucide-react";
import { EASE, scrollToSection } from "./motion";

const RIBBON_ITEMS = [
  "Tanggap Darurat 24/7",
  "Lapor Mudah",
  "Dashboard Real-time",
  "Respon Cepat",
  "Peta Bencana",
  "Lacak Status",
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

export default function HeroScene({ onOpenTracking }) {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.2]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], [0, -80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const watermarkOpacity = useTransform(scrollYProgress, [0, 0.6], [0.85, 0.1]);

  return (
    <section ref={sectionRef} className="ln-hero" aria-label="Beranda">
      <div className="ln-hero__stage">
        <motion.div
          className="ln-hero__bg"
          style={reduce ? undefined : { scale: bgScale, y: bgY }}
          aria-hidden="true"
        >
          <picture>
            <source srcSet="/assets/hero-bpbd.webp" type="image/webp" />
            <img
              src="/assets/bpbd-kota-semarang.jpeg"
              alt="Kantor BPBD Kota Semarang"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </motion.div>

        <div className="ln-hero__veil" aria-hidden="true" />
        <div className="ln-hero__grain" aria-hidden="true" />

        <motion.div
          className="ln-hero__watermark"
          style={
            reduce ? undefined : { x: watermarkX, opacity: watermarkOpacity }
          }
          aria-hidden="true"
        >
          BPBD
        </motion.div>

        <motion.div
          className="ln-hero__content"
          style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        >
          <motion.div
            variants={container}
            initial={reduce ? false : "hidden"}
            animate="show"
          >
            <motion.div className="ln-hero__badge" variants={item}>
              <span className="ln-hero__badge-dot" aria-hidden="true" />
              <span>Tanggap Darurat 24/7</span>
            </motion.div>

            <motion.p className="ln-hero__subtitle" variants={item}>
              Sistem Pelaporan dan Monitoring Bencana
            </motion.p>

            <motion.h1 className="ln-hero__title" variants={item}>
              BPBD Kota Semarang
            </motion.h1>

            <motion.p className="ln-hero__desc" variants={item}>
              Laporkan kejadian bencana secara cepat dan akurat. Pantau status
              penanganan secara real-time.
            </motion.p>

            <motion.div className="ln-hero__actions" variants={item}>
              <button
                type="button"
                className="ln-btn ln-btn--primary"
                onClick={() => navigate("/lapor")}
              >
                <FileText className="ln-btn__icon" aria-hidden="true" />
                Laporkan Bencana
              </button>
              <button
                type="button"
                className="ln-btn ln-btn--glass"
                onClick={() => navigate("/peta")}
              >
                <Map className="ln-btn__icon" aria-hidden="true" />
                Peta Bencana
              </button>
              <button
                type="button"
                className="ln-btn ln-btn--outline"
                onClick={onOpenTracking}
                aria-haspopup="dialog"
              >
                <Search className="ln-btn__icon" aria-hidden="true" />
                Lacak Status
              </button>
            </motion.div>
          </motion.div>
        </motion.div>

        <button
          type="button"
          className="ln-hero__cue"
          onClick={() => scrollToSection("fitur")}
          aria-label="Gulir ke bagian Fitur Utama"
        >
          <span>Scroll</span>
          <span className="ln-hero__cue-line" aria-hidden="true" />
        </button>

        <div className="ln-ribbon" aria-hidden="true">
          <div className="ln-ribbon__track">
            {[0, 1].map((group) => (
              <div className="ln-ribbon__group" key={group}>
                {RIBBON_ITEMS.map((label) => (
                  <span className="ln-ribbon__item" key={label}>
                    {label}
                    <span className="ln-ribbon__star" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
