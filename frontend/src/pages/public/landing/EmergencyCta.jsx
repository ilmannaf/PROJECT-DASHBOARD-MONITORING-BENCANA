import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FileText, Map, Phone, Zap } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function EmergencyCta() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      ref={sectionRef}
      className="ln-cta"
      aria-labelledby="ln-cta-title"
    >
      <div className="ln-cta__pattern" aria-hidden="true" />
      <motion.div
        className="ln-cta__watermark-wrap"
        style={reduce ? undefined : { y: watermarkY }}
        aria-hidden="true"
      >
        <span className="ln-cta__watermark">112</span>
      </motion.div>

      <div className="ln-cta__inner">
        <ScrollReveal>
          <span className="ln-cta__badge">
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            Siap Tanggap 24/7
          </span>
          <h2 id="ln-cta-title" className="ln-title ln-cta__title">
            Ada Kejadian Bencana?
          </h2>
          <p className="ln-cta__desc">
            Setiap detik berharga dalam situasi darurat. Tim BPBD siap membantu
            Anda kapan saja.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.12}>
          <div className="ln-cta__actions">
            <button
              type="button"
              className="ln-btn ln-btn--light"
              onClick={() => navigate("/lapor")}
            >
              <FileText className="ln-btn__icon" aria-hidden="true" />
              Buat Laporan
            </button>
            <button
              type="button"
              className="ln-btn ln-btn--outline"
              onClick={() => navigate("/peta")}
            >
              <Map className="ln-btn__icon" aria-hidden="true" />
              Lihat Peta
            </button>
          </div>

          <div className="ln-cta__hotline">
            <span className="ln-cta__hotline-icon" aria-hidden="true">
              <Phone className="h-5 w-5" />
            </span>
            <span>
              <span className="ln-cta__hotline-label">Hubungi Darurat</span>
              <span className="ln-cta__hotline-number">
                112<span>/</span>0812-3456-7890
              </span>
            </span>
          </div>
        </ScrollReveal>
      </div>

      <div className="ln-cta__wave" aria-hidden="true">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path d="M0 50C240 100 480 0 720 50C960 100 1200 0 1440 50V100H0V50Z" />
        </svg>
      </div>
    </section>
  );
}
