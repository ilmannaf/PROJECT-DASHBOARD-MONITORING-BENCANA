import { useEffect } from "react";

export default function PageHero({
  kicker,
  title,
  lead,
  meta,
  aside,
  watermark,
  curveFill = "var(--ln-paper)",
}) {
  useEffect(() => {
    document.title = `${title} — BPBD Kota Semarang`;
  }, [title]);

  return (
    <section className="pp-hero" aria-labelledby="page-title">
      <div className="pp-hero__inner">
        <div className="pp-hero__copy">
          <span className="ln-kicker">{kicker}</span>
          <h1 id="page-title" className="ln-title pp-hero__title">
            {title}
          </h1>
          <p className="pp-hero__lead">{lead}</p>
          {meta && <div className="pp-hero__meta">{meta}</div>}
        </div>
        {aside && <div className="pp-hero__aside">{aside}</div>}
      </div>
      {watermark && (
        <span aria-hidden="true" className="pp-hero__watermark">
          {watermark}
        </span>
      )}
      <svg
        className="pp-hero__curve"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 50C240 100 480 0 720 50C960 100 1200 0 1440 50V100H0Z"
          fill={curveFill}
        />
      </svg>
    </section>
  );
}
