import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { BarChart3, FileText, Zap } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const FEATURES = [
  {
    icon: FileText,
    title: "Lapor Mudah",
    description:
      "Laporkan kejadian bencana dengan foto dan lokasi GPS dalam hitungan detik.",
  },
  {
    icon: BarChart3,
    title: "Dashboard Real-time",
    description:
      "Pantau status penanganan laporan dengan tracking code unik untuk setiap laporan.",
  },
  {
    icon: Zap,
    title: "Respon Cepat",
    description:
      "Tim BPBD siaga 24/7 untuk merespon setiap laporan dengan prioritas tinggi.",
  },
];

function FeatureCard({ icon: Icon, title, description, index, reduce }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [46, 0, -24]);

  return (
    <motion.article
      ref={ref}
      className="ln-feature"
      style={reduce ? undefined : { y }}
    >
      <ScrollReveal delay={index * 0.08} y={18}>
        <div className="ln-feature__inner">
          <span className="ln-feature__num" aria-hidden="true">
            0{index + 1}
          </span>
          <div className="ln-feature__glow" aria-hidden="true" />
          <span className="ln-feature__icon">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <h3 className="ln-feature__title">{title}</h3>
          <p className="ln-feature__desc">{description}</p>
          <div className="ln-feature__line" aria-hidden="true" />
        </div>
      </ScrollReveal>
    </motion.article>
  );
}

export default function FeaturesSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="fitur"
      className="ln-features"
      aria-labelledby="ln-features-title"
    >
      <div className="ln-section-inner">
        <ScrollReveal className="ln-features__head">
          <span className="ln-kicker">
            <span className="ln-kicker__num">01</span>
            Layanan Kami
          </span>
          <h2 id="ln-features-title" className="ln-title ln-features__title">
            Fitur Utama
          </h2>
          <p className="ln-features__desc">
            Sistem monitoring kebencanaan yang mudah dan cepat untuk warga Kota
            Semarang.
          </p>
        </ScrollReveal>

        <div className="ln-features__grid">
          {FEATURES.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              {...feature}
              index={index}
              reduce={reduce}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
