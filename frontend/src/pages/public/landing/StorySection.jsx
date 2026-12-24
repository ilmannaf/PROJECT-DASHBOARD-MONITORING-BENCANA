import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Check } from "lucide-react";
import { useMediaQuery } from "./motion";

const STEPS = [
  "Tracking lokasi dengan GPS presisi",
  "Upload foto dokumentasi kejadian",
  "History penanganan transparan",
  "Notifikasi update status real-time",
];

export default function StorySection() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reduce = useReducedMotion();
  const pinned = isDesktop && !reduce;
  const wrapRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (!pinned) return;
    const raw = Math.floor(((value - 0.16) / 0.74) * STEPS.length);
    setActiveStep(Math.min(STEPS.length - 1, Math.max(0, raw)));
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.16, 1.02]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.24],
    ["inset(9% 9% 9% 9% round 30px)", "inset(0% 0% 0% 0% round 30px)"],
  );
  const railScaleX = useTransform(scrollYProgress, [0.16, 0.9], [0, 1]);

  const shownStep = pinned ? activeStep : 0;

  return (
    <section
      className={`ln-story ${pinned ? "" : "is-flow"}`}
      aria-labelledby="ln-story-title"
    >
      <div ref={wrapRef} className="ln-story__wrap">
        <div className="ln-story__stage">
          <div className="ln-story__inner">
            <div className="ln-story__copy">
              <span className="ln-kicker">
                <span className="ln-kicker__num">02</span>
                Keunggulan Sistem
              </span>
              <h2 id="ln-story-title" className="ln-title ln-story__title">
                Tanggap Darurat Terintegrasi
              </h2>
              <p className="ln-story__desc">
                Sistem monitoring BPBD Kota Semarang mengintegrasikan pelaporan
                masyarakat dengan manajemen sumber daya darurat.
              </p>

              <ul className="ln-story__steps">
                {STEPS.map((step, index) => {
                  const active = !pinned || index === activeStep;
                  return (
                    <li
                      key={step}
                      className={`ln-story__step ${active ? "is-active" : ""}`}
                      aria-current={
                        pinned && index === activeStep ? "step" : undefined
                      }
                    >
                      <span className="ln-story__step-idx" aria-hidden="true">
                        {active ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          `0${index + 1}`
                        )}
                      </span>
                      <span className="ln-story__step-text">{step}</span>
                    </li>
                  );
                })}
              </ul>

              {pinned && (
                <div className="ln-story__rail" aria-hidden="true">
                  <motion.div
                    className="ln-story__rail-fill"
                    style={{ scaleX: railScaleX }}
                  />
                </div>
              )}
            </div>

            <div className="ln-story__visual">
              <motion.div
                className="ln-story__frame"
                style={pinned ? { clipPath } : undefined}
              >
                <motion.div
                  className="ln-story__img"
                  style={pinned ? { scale: imgScale, y: imgY } : undefined}
                >
                  <picture>
                    <source srcSet="/assets/hero-bpbd.webp" type="image/webp" />
                    <img
                      src="/assets/bpbd-kota-semarang.jpeg"
                      alt="Kantor BPBD Kota Semarang"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </motion.div>

                <div className="ln-story__caption">
                  <div>
                    <span className="ln-story__caption-label">
                      Keunggulan Sistem
                    </span>
                    <span className="ln-story__caption-text">
                      {STEPS[shownStep]}
                    </span>
                  </div>
                  <span className="ln-story__caption-count">
                    {String(shownStep + 1).padStart(2, "0")} /{" "}
                    {String(STEPS.length).padStart(2, "0")}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
