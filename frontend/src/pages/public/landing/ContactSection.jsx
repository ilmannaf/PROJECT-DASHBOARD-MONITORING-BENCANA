import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: "Telepon",
    value: "(024) 355-1234",
  },
  {
    icon: Mail,
    label: "Email",
    value: "bpbd@semarangkota.go.id",
  },
  {
    icon: MapPin,
    label: "Alamat",
    value:
      "Kompleks Terminal Penggaron, Jl. Brigjen Sudiarto No.KM. 11, Penggaron Kidul, Pedurungan, Semarang 50194",
  },
  {
    icon: Clock,
    label: "Jam Operasional",
    value: "24/7 — Tanggap Darurat Siaga",
  },
];

export default function ContactSection() {
  const reduce = useReducedMotion();
  const mapRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: mapRef,
    offset: ["start 0.95", "start 0.35"],
  });
  const mapClip = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(9% 9% 9% 9% round 28px)", "inset(0% 0% 0% 0% round 28px)"],
  );
  const mapScale = useTransform(scrollYProgress, [0, 1], [1.07, 1]);

  return (
    <section
      id="kontak"
      className="ln-contact"
      aria-labelledby="ln-contact-title"
    >
      <div
        className="ln-contact__glow ln-contact__glow--a"
        aria-hidden="true"
      />
      <div
        className="ln-contact__glow ln-contact__glow--b"
        aria-hidden="true"
      />

      <div className="ln-section-inner">
        <ScrollReveal className="ln-contact__head">
          <span className="ln-kicker">
            <span className="ln-kicker__num">03</span>
            Kontak
          </span>
          <h2 id="ln-contact-title" className="ln-title ln-contact__title">
            Hubungi Kami
          </h2>
          <p className="ln-contact__desc">
            Kontak darurat dan informasi BPBD Kota Semarang
          </p>
        </ScrollReveal>

        <div className="ln-contact__grid">
          <div className="ln-contact__col">
            <ScrollReveal>
              <div className="ln-emergency">
                <div className="ln-emergency__head">
                  <span className="ln-emergency__icon" aria-hidden="true">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="ln-emergency__label">Kontak Darurat</span>
                </div>
                <p className="ln-emergency__number">112</p>
                <p className="ln-emergency__note">
                  Nomor darurat nasional — hubungi segera saat bencana
                </p>
                <div className="ln-emergency__divider" aria-hidden="true" />
                <p className="ln-emergency__hotline">0812-3456-7890</p>
                <p className="ln-emergency__hotline-note">
                  Hotline BPBD Kota Semarang
                </p>
              </div>
            </ScrollReveal>

            {CONTACT_ITEMS.map(({ icon: Icon, label, value }, index) => (
              <ScrollReveal key={label} delay={0.06 * index} y={20}>
                <div className="ln-contact-item">
                  <span className="ln-contact-item__icon" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="ln-contact-item__label">{label}</p>
                    <p className="ln-contact-item__value">{value}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <motion.div
            ref={mapRef}
            className="ln-map"
            style={reduce ? undefined : { clipPath: mapClip }}
          >
            <motion.div
              className="ln-map__zoom"
              style={reduce ? undefined : { scale: mapScale }}
            >
              <iframe
                src="https://maps.google.com/maps?q=-7.017402,110.493722&z=15&output=embed"
                width="100%"
                height="100%"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi BPBD Kota Semarang"
              />
            </motion.div>
            <span className="ln-map__tag">
              <span className="ln-map__tag-dot" aria-hidden="true" />
              BPBD Kota Semarang
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
