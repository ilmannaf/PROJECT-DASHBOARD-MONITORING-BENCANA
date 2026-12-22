import { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Waves,
  Mountain,
  Flame,
  Tornado,
  CloudRain,
  TreePine,
  AlertTriangle,
  Zap,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContextValue";
import api from "../../services/api";
import TrackStatus from "./TrackStatus";

const GALERI_IMAGES = [
  { src: "/assets/dokumentasi1.jpeg", alt: "Dokumentasi Kegiatan 1" },
  { src: "/assets/dokumentasi2.jpeg", alt: "Dokumentasi Kegiatan 2" },
  { src: "/assets/dokumentasi3.jpeg", alt: "Dokumentasi Kegiatan 3" },
  { src: "/assets/dokumentasi4.jpeg", alt: "Dokumentasi Kegiatan 4" },
  { src: "/assets/dokumentasi5.jpeg", alt: "Dokumentasi Kegiatan 5" },
  { src: "/assets/dokumentasi6.jpeg", alt: "Dokumentasi Kegiatan 6" },
  { src: "/assets/BPBD KOTA SEMARANG.jpeg", alt: "BPBD Kota Semarang" },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function FotoHighlight() {
  const [current, setCurrent] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);
  const [containerWidth, setContainerWidth] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const timerRef = useRef(null);
  const total = GALERI_IMAGES.length;

  useEffect(() => {
    const updateWidth = () => setContainerWidth(containerRef.current?.offsetWidth || 1);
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

  const next = useCallback(() => setCurrent((p) => (p + 1) % total), [total]);
  const prev = useCallback(
    () => setCurrent((p) => (p - 1 + total) % total),
    [total],
  );

  useEffect(() => {
    if (isHovered || isDragging) return;
    timerRef.current = setInterval(next, 3500);
    return () => clearInterval(timerRef.current);
  }, [isHovered, isDragging, next]);

  const handlePointerDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX ?? e.touches?.[0]?.clientX ?? 0);
    setDragDelta(0);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const x = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    setDragDelta(x - startX);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (Math.abs(dragDelta) > 50) {
      dragDelta < 0 ? next() : prev();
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
        ? (dragDelta / (containerWidth)) * 30 * sign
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

  return (
    <section
      className="relative py-20 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(120,53,15,0.15) 0%, rgba(17,24,39,1) 70%)",
      }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-500/8 rounded-full blur-[100px]"></div>
      </div>

      <div className="mx-auto max-w-6xl px-6 relative z-10">
        <div className="reveal mb-16 text-center">
          <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-brand-300 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse"></span>
            Galeri Foto
          </span>
          <h2 className="mb-3 text-2xl font-extrabold tracking-tight text-white lg:text-3xl">
            Dokumentasi Kegiatan
          </h2>
          <p className="mx-auto max-w-lg text-sm text-gray-400">
            Cuplikan momen penting dalam penanganan bencana di Kota Semarang.
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative mx-auto cursor-grab active:cursor-grabbing select-none hidden md:block"
          style={{ perspective: 1000, height: 440 }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onTouchStart={(e) => handlePointerDown(e)}
          onTouchMove={(e) => handlePointerMove(e)}
          onTouchEnd={handlePointerUp}
        >
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              transformStyle: "preserve-3d",
              transform: `translateX(${isDragging ? (dragDelta / (containerWidth)) * 8 : 0}%)`,
              transition: isDragging
                ? "none"
                : "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
            }}
          >
            {GALERI_IMAGES.map((img, idx) => {
              const style = getCardTransform(idx);
              const isActive = idx === current;

              return (
                <div
                  key={idx}
                  className="absolute"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: style.transform,
                    zIndex: style.zIndex,
                    opacity: style.opacity,
                    transition: isDragging
                      ? "none"
                      : "all 0.5s cubic-bezier(0.4,0,0.2,1)",
                    cursor: isActive ? "default" : "pointer",
                  }}
                  onClick={() => {
                    if (!isActive) goTo(idx);
                  }}
                >
                  <div
                    className={`relative overflow-hidden rounded-2xl ${
                      isActive
                        ? "shadow-2xl shadow-brand-500/25 ring-1 ring-white/10"
                        : "shadow-lg shadow-black/30"
                    }`}
                    style={{
                      width: 280,
                      height: 400,
                      filter: isActive
                        ? "none"
                        : "brightness(0.65) saturate(0.9)",
                      transition: "filter 0.5s ease",
                    }}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover"
                      draggable={false}
                    />

                    <div
                      className={`absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 via-black/30 to-transparent transition-opacity duration-500 ${
                        isActive ? "opacity-100" : "opacity-60"
                      }`}
                    />

                    <div
                      className={`absolute bottom-0 left-0 right-0 p-5 transition-all duration-500 ${
                        isActive
                          ? "translate-y-0 opacity-100"
                          : "translate-y-2 opacity-0"
                      }`}
                    >
                      <p className="text-sm font-semibold text-white leading-snug">
                        {img.alt}
                      </p>
                      <div className="mt-1.5 h-0.5 w-8 rounded-full bg-brand-400/60"></div>
                    </div>

                    {isActive && (
                      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5 pointer-events-none"></div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="md:hidden">
          <div
            className="relative mx-auto overflow-hidden rounded-2xl shadow-2xl shadow-black/40"
            style={{ maxWidth: 320, height: 380 }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onTouchStart={(e) => handlePointerDown(e)}
            onTouchMove={(e) => handlePointerMove(e)}
            onTouchEnd={handlePointerUp}
          >
            <img
              src={GALERI_IMAGES[current].src}
              alt={GALERI_IMAGES[current].alt}
              className="h-full w-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="text-sm font-semibold text-white">
                {GALERI_IMAGES[current].alt}
              </p>
              <div className="mt-1.5 h-0.5 w-8 rounded-full bg-brand-400/60"></div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-5 mt-8">
          <button
            onClick={prev}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-gray-200 backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:text-white hover:scale-110 hover:shadow-lg hover:shadow-brand-500/20"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <div className="flex items-center gap-2.5">
            {GALERI_IMAGES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                className={`rounded-full transition-all duration-400 ${
                  idx === current
                    ? "h-2.5 w-7 bg-brand-500 shadow-sm shadow-brand-500/40"
                    : "h-2 w-2 bg-white/25 hover:bg-white/45"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-gray-200 backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:text-white hover:scale-110 hover:shadow-lg hover:shadow-brand-500/20"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export function LatestReportCard() {
  const [latest, setLatest] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api
      .get("/reports/public")
      .then(({ data }) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setLatest(data[0]);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  if (!latest) return null;

  const statusConfig = {
    baru: {
      bg: "bg-blue-100",
      text: "text-blue-700",
      dot: "bg-blue-500",
      label: "Baru",
    },
    diverifikasi: {
      bg: "bg-amber-100",
      text: "text-amber-700",
      dot: "bg-amber-500",
      label: "Diverifikasi",
    },
    ditindaklanjuti: {
      bg: "bg-brand-100",
      text: "text-brand-700",
      dot: "bg-brand-500",
      label: "Ditindaklanjuti",
    },
    selesai: {
      bg: "bg-emerald-100",
      text: "text-emerald-700",
      dot: "bg-emerald-500",
      label: "Selesai",
    },
  };

  const disasterIconMap = {
    Banjir: <Waves className="h-4 w-4 text-blue-500" />,
    "Tanah Longsor": <Mountain className="h-4 w-4 text-amber-600" />,
    "Gempa Bumi": <AlertTriangle className="h-4 w-4 text-red-500" />,
    Kebakaran: <Flame className="h-4 w-4 text-orange-500" />,
    "Angin Kencang": <Tornado className="h-4 w-4 text-purple-500" />,
    "Cuaca Ekstrem": <CloudRain className="h-4 w-4 text-indigo-500" />,
    "Pohon Tumbang": <TreePine className="h-4 w-4 text-green-600" />,
    Lainnya: <Zap className="h-4 w-4 text-gray-500" />,
  };

  const sc = statusConfig[latest.status] || statusConfig.baru;

  return (
    <div className="hero-float-right hero-delay-2 absolute bottom-4 right-4 w-[210px] overflow-hidden rounded-xl border border-white/60 bg-white/95 shadow-xl shadow-black/10 backdrop-blur-sm sm:bottom-6 sm:right-6 sm:w-[230px]">
      {latest.photo_url && (
        <div className="relative h-20 w-full overflow-hidden">
          <img
            src={latest.photo_url}
            alt={latest.disaster_type}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>
          <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-gray-800 shadow-sm backdrop-blur-sm">
            <Clock className="h-3 w-3 text-brand-500" />
            Baru saja
          </div>
        </div>
      )}
      <div className="p-3">
        <p className="text-[10px] font-bold uppercase tracking-wider text-brand-500">
          Laporan Terbaru
        </p>
        <div className="mt-1.5 flex items-center gap-1.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gray-100">
            {disasterIconMap[latest.disaster_type] || (
              <Zap className="h-4 w-4 text-gray-500" />
            )}
          </span>
          <span className="text-[13px] font-semibold text-gray-900 truncate">
            {latest.disaster_type}
          </span>
        </div>
        <div className="mt-2 flex items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${sc.bg} ${sc.text}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${sc.dot}`}></span>
            {sc.label}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [trackingModalOpen, setTrackingModalOpen] = useState(false);
  const sectionsRef = useRef(null);
  const navRef = useRef(null);
  const navContentRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    const navContent = navContentRef.current;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!nav || !navContent || prefersReduced) return;

    const surfaceFrames = [
      {
        backgroundColor: "rgba(0, 0, 0, 0.2)",
        boxShadow: "0 0 0 rgba(2, 8, 23, 0)",
      },
      {
        backgroundColor: isDark ? "rgb(24, 34, 53)" : "rgba(255, 255, 255, 0.94)",
        boxShadow: "0 10px 28px rgba(2, 8, 23, 0.14)",
      },
    ];
    const compactFrames = [
      { paddingTop: "16px", paddingBottom: "16px" },
      { paddingTop: "9px", paddingBottom: "9px" },
    ];

    let animations = [];
    if (typeof window.ScrollTimeline === "function") {
      try {
        const timeline = new window.ScrollTimeline({
          source: document.documentElement,
          axis: "block",
        });
        animations.push(
          nav.animate(surfaceFrames, {
            fill: "both",
            timeline,
            rangeStart: "0px",
            rangeEnd: "120px",
          }),
        );
        animations.push(
          navContent.animate(compactFrames, {
            fill: "both",
            timeline,
            rangeStart: "0px",
            rangeEnd: "120px",
          }),
        );
      } catch {
        animations.forEach((animation) => animation.cancel());
        animations = [];
      }
    }

    let removeFallbackListener = () => {};
    if (animations.length === 0) {
      animations = [
        nav.animate(surfaceFrames, { duration: 120, fill: "both" }),
        navContent.animate(compactFrames, { duration: 120, fill: "both" }),
      ];
      animations.forEach((animation) => animation.pause());

      const updateProgress = () => {
        const progress = Math.min(Math.max(window.scrollY, 0), 120);
        animations.forEach((animation) => {
          animation.currentTime = progress;
        });
      };
      window.addEventListener("scroll", updateProgress, { passive: true });
      updateProgress();
      removeFallbackListener = () =>
        window.removeEventListener("scroll", updateProgress);
    }

    return () => {
      removeFallbackListener();
      animations.forEach((animation) => animation.cancel());
    };
  }, [isDark]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const timer = setTimeout(() => {
      document
        .querySelectorAll(
          ".hero-badge, .hero-subtitle, .hero-title, .hero-desc, .hero-btn",
        )
        .forEach((el) => el.classList.add("show"));
    }, 120);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    const timer2 = setTimeout(() => {
      document.querySelectorAll(".reveal").forEach((el) => {
        if (!el.dataset.delaySet) {
          el.dataset.delaySet = "1";
          const parent = el.closest("[data-stagger-group]");
          if (parent) {
            const siblings = Array.from(parent.querySelectorAll(".reveal"));
            const idx = siblings.indexOf(el);
            el.style.transitionDelay = `${idx * 0.1}s`;
          }
        }
        observer.observe(el);
      });
    }, 50);

    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="landing-page min-h-screen bg-white">
      {/* ===== HERO: FULL-BLEED IMAGE ===== */}
      <section className="relative h-[85vh] min-h-[600px] w-full overflow-hidden">
        <img
          src="/assets/hero-bpbd.jpg"
          alt="Kantor BPBD Kota Semarang"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ animation: "kenburns 20s ease-in-out infinite alternate" }}
          onError={(e) => {
            e.target.src = "/assets/BPBD KOTA SEMARANG.jpeg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />

        {/* ===== NAVBAR (transparent over photo, scroll-aware) ===== */}
        {createPortal(
          <nav ref={navRef} className={`landing-scroll-header fixed top-0 left-0 z-50 w-full ${
            scrolled ? "is-scrolled border-b border-white/20" : "border-b border-transparent"
          }`}>
          <div ref={navContentRef} className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo-bpbd.jpg"
                alt="Logo BPBD Kota Semarang"
                className={`h-9 w-9 rounded-xl object-cover transition-all duration-300 ${
                  scrolled ? "shadow-md ring-2 ring-brand-100" : ""
                }`}
              />
              <span className={`text-sm font-bold transition-colors duration-300 ${
                scrolled ? "text-gray-900" : "text-white"
              }`}>
                BPBD Kota Semarang
              </span>
            </div>

            <div className="hidden items-center gap-1 md:flex">
              <button
                onClick={() => navigate("/tentang")}
                className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                  scrolled
                    ? "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                Tentang Kami
              </button>
              <button
                onClick={() => navigate("/statistik")}
                className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                  scrolled
                    ? "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                Statistik
              </button>
              <button
                onClick={() => scrollToSection("kontak")}
                className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                  scrolled
                    ? "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                Kontak
              </button>
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <button
                onClick={toggleTheme}
                className={`rounded-full p-2 transition-all duration-200 ${
                  scrolled
                    ? "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                onClick={() => navigate("/admin/login")}
                className={`rounded-xl px-5 py-2 text-[13px] font-semibold transition-all duration-300 ${
                  scrolled
                    ? "bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-md shadow-brand-500/20 hover:shadow-lg hover:shadow-brand-500/30"
                    : "bg-white/15 text-white backdrop-blur-sm border border-white/20 hover:bg-white/25"
                }`}
              >
                Login petugas
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen((open) => !open)}
              className={`rounded-xl p-2 transition-all duration-200 md:hidden ${
                scrolled
                  ? "text-gray-600 hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="border-t border-white/10 bg-white/95 backdrop-blur-xl px-4 pb-4 pt-2 md:hidden shadow-lg">
              <button
                onClick={() => { navigate("/tentang"); setMobileMenuOpen(false); }}
                className="block w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Tentang Kami
              </button>
              <button
                onClick={() => { navigate("/statistik"); setMobileMenuOpen(false); }}
                className="block w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Statistik
              </button>
              <button
                onClick={() => { scrollToSection("kontak"); setMobileMenuOpen(false); }}
                className="block w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Kontak
              </button>
              <button
                onClick={toggleTheme}
                className="flex items-center gap-3 w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {isDark ? "Mode Terang" : "Mode Gelap"}
              </button>
              <button
                onClick={() => { navigate("/admin/login"); setMobileMenuOpen(false); }}
                className="mt-2 block w-full rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/20"
              >
                Login petugas
              </button>
            </div>
          )}
        </nav>,
          document.body,
        )}

        {/* Content — bottom left */}
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-7xl px-6 pb-16 sm:px-8 lg:px-12">
            <div className="max-w-3xl space-y-5">
              <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-orange-400"></span>
                <span className="text-[11px] font-bold uppercase tracking-widest text-white/90">
                  Tanggap Darurat 24/7
                </span>
              </div>

              <p className="hero-subtitle text-base font-semibold uppercase tracking-[0.2em] text-orange-200 sm:text-lg">
                Sistem Pelaporan dan Monitoring Bencana
              </p>

              <h1 className="hero-title text-6xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-7xl lg:text-8xl">
                BPBD Kota Semarang
              </h1>

              <p className="hero-desc max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                Laporkan kejadian bencana secara cepat dan akurat. Pantau
                status penanganan secara real-time.
              </p>
            </div>

            <div className="hero-btn mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
              <button
                onClick={() => navigate("/lapor")}
                className="flex items-center justify-center rounded-2xl bg-gradient-to-r from-brand-500 to-brand-600 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-brand-600/30 transition-all duration-300 hover:from-brand-600 hover:to-brand-700 hover:shadow-2xl hover:shadow-brand-600/40 hover:scale-[1.03] active:scale-[0.97] sm:text-lg"
              >
                Laporkan Bencana
              </button>
              <button
                onClick={() => navigate("/peta")}
                className="flex items-center justify-center rounded-2xl border border-white/25 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:border-white/40 hover:shadow-lg sm:text-lg"
              >
                Peta Bencana
              </button>
              <button
                onClick={() => setTrackingModalOpen(true)}
                className="flex items-center justify-center rounded-2xl border border-white/40 px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:bg-white/15 hover:border-white/60 sm:text-lg"
              >
                Lacak Status
              </button>
            </div>
          </div>
        </div>
      </section>

      <section ref={sectionsRef} className="relative bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="reveal mb-12 text-center">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-600">
              Layanan Kami
            </span>
            <h2 className="mb-2 text-2xl font-extrabold tracking-tight text-gray-900 lg:text-3xl">
              Fitur Utama
            </h2>
            <p className="mx-auto max-w-lg text-sm text-gray-500">
              Sistem monitoring kebencanaan yang mudah dan cepat untuk warga
              Kota Semarang.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3" data-stagger-group>
            <div className="reveal">
              <FeatureCard
                icon={
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                }
                title="Lapor Mudah"
                description="Laporkan kejadian bencana dengan foto dan lokasi GPS dalam hitungan detik."
              />
            </div>
            <div className="reveal">
              <FeatureCard
                icon={
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                }
                title="Dashboard Real-time"
                description="Pantau status penanganan laporan dengan tracking code unik untuk setiap laporan."
              />
            </div>
            <div className="reveal">
              <FeatureCard
                icon={
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                }
                title="Respon Cepat"
                description="Tim BPBD siaga 24/7 untuk merespon setiap laporan dengan prioritas tinggi."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="reveal relative">
              <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-brand-200/30 to-orange-200/30 blur-xl" />
              <img
                src="/assets/BPBD KOTA SEMARANG.jpeg"
                alt="Kantor BPBD Kota Semarang"
                className="relative w-full rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/50 object-cover"
              />
            </div>

            <div className="reveal space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-600">
                Keunggulan Sistem
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 lg:text-3xl">
                Tanggap Darurat Terintegrasi
              </h2>
              <p className="text-sm leading-relaxed text-gray-500">
                Sistem monitoring BPBD Kota Semarang mengintegrasikan pelaporan
                masyarakat dengan manajemen sumber daya darurat.
              </p>
              <ul className="space-y-3">
                <CheckItem text="Tracking lokasi dengan GPS presisi" />
                <CheckItem text="Upload foto dokumentasi kejadian" />
                <CheckItem text="History penanganan transparan" />
                <CheckItem text="Notifikasi update status real-time" />
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 to-orange-700 py-20 text-white">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white/90 backdrop-blur-sm">
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            Siap Tanggap 24/7
          </div>

          <h2 className="mb-3 text-3xl font-extrabold tracking-tight lg:text-4xl xl:text-5xl">
            Ada Kejadian Bencana?
          </h2>
          <p className="mx-auto max-w-lg text-sm text-white lg:text-base">
            Setiap detik berharga dalam situasi darurat. Tim BPBD siap membantu
            Anda kapan saja.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => navigate("/lapor")}
              className="group flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-brand-700 shadow-lg shadow-black/10 transition-all duration-200 hover:bg-gray-50 hover:shadow-xl hover:scale-[1.03] active:scale-[0.97]"
            >
              <svg
                className="h-4 w-4 text-brand-600 transition-transform group-hover:-rotate-12"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Buat Laporan
            </button>
            <button
              onClick={() => navigate("/peta")}
              className="group flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/20 hover:border-white/50 hover:shadow-lg hover:scale-[1.03] active:scale-[0.97]"
            >
              <svg
                className="h-4 w-4 transition-transform group-hover:scale-110"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
              Lihat Peta
            </button>
          </div>

          <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 px-6 py-3 backdrop-blur-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
              <svg
                className="h-5 w-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-[10px] font-bold uppercase tracking-wider text-white">
                Hubungi Darurat
              </p>
              <p className="text-lg font-extrabold tracking-tight">
                <span className="text-white">112</span>
                <span className="mx-1.5 text-white/40">/</span>
                <span className="text-white">0812-3456-7890</span>
              </p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg
            viewBox="0 0 1440 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative block w-[calc(100%+2px)] h-[50px] lg:h-[60px]"
            preserveAspectRatio="none"
          >
            <path
              d="M0 50C240 100 480 0 720 50C960 100 1200 0 1440 50V100H0V50Z"
              fill="#111827"
            />
          </svg>
        </div>
      </section>

      {/* ===== SECTION: KONTAK ===== */}
      <section
        id="kontak"
        className="relative overflow-hidden py-20 text-white"
        style={{
          background:
            "linear-gradient(to bottom, #111827 0%, rgba(40,20,10,1) 40%, rgba(30,15,10,1) 70%, #111827 100%)",
        }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 h-[300px] w-[300px] rounded-full bg-brand-500/[0.03] blur-3xl" />
          <div className="absolute bottom-0 left-1/4 h-[250px] w-[250px] rounded-full bg-orange-500/[0.03] blur-3xl" />
        </div>
        <div className="mx-auto max-w-6xl px-6">
          <div className="reveal mb-14 text-center">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-300">
              <Phone className="h-3 w-3" />
              Kontak
            </span>
            <h2 className="mb-2 text-2xl font-extrabold tracking-tight lg:text-3xl">
              Hubungi Kami
            </h2>
            <p className="mx-auto max-w-lg text-sm text-gray-400">
              Kontak darurat dan informasi BPBD Kota Semarang
            </p>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-2">
            <div className="reveal space-y-6">
              <div className="relative overflow-hidden rounded-2xl border border-red-500/20 bg-gradient-to-br from-red-500/15 to-red-600/10 p-6 backdrop-blur-sm">
                <div className="absolute -top-8 -right-8 h-20 w-20 rounded-full bg-red-500/10 blur-2xl" />
                <div className="relative">
                  <div className="mb-3 flex items-center gap-2 text-red-400">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/20">
                      <Phone className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Kontak Darurat
                    </span>
                  </div>
                  <p className="text-3xl font-extrabold tracking-tight text-white">
                    112
                  </p>
                  <p className="mt-1 text-sm text-gray-400">
                    Nomor darurat nasional — hubungi segera saat bencana
                  </p>
                  <div className="my-3 h-px bg-gradient-to-r from-red-500/30 via-red-500/10 to-transparent" />
                  <p className="text-lg font-bold text-white">0812-3456-7890</p>
                  <p className="text-xs text-gray-400">
                    Hotline BPBD Kota Semarang
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <ContactItem
                  icon={<Phone className="h-5 w-5" />}
                  label="Telepon"
                  value="(024) 355-1234"
                />
                <ContactItem
                  icon={<Mail className="h-5 w-5" />}
                  label="Email"
                  value="bpbd@semarangkota.go.id"
                />
                <ContactItem
                  icon={<MapPin className="h-5 w-5" />}
                  label="Alamat"
                  value="Kompleks Terminal Penggaron, Jl. Brigjen Sudiarto No.KM. 11, Penggaron Kidul, Pedurungan, Semarang 50194"
                />
                <ContactItem
                  icon={<Clock className="h-5 w-5" />}
                  label="Jam Operasional"
                  value="24/7 — Tanggap Darurat Siaga"
                />
              </div>
            </div>

            <div
              className="reveal overflow-hidden rounded-2xl border border-white/10 shadow-lg shadow-black/20"
              style={{ minHeight: 380 }}
            >
              <iframe
                src="https://maps.google.com/maps?q=-7.017402,110.493722&z=15&output=embed"
                width="100%"
                height="380"
                style={{
                  border: 0,
                  filter: "grayscale(0.6) contrast(1.1) brightness(0.8)",
                }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi BPBD Kota Semarang"
              />
            </div>
          </div>
        </div>
      </section>

      <FotoHighlight />

      <footer className="relative bg-gray-900 text-gray-400">
        <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-10 md:grid-cols-3">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/logo-bpbd.jpg"
                  alt="Logo BPBD Kota Semarang"
                  className="h-10 w-10 rounded-xl object-cover shadow-lg shadow-black/20"
                />
                <div>
                  <p className="font-bold text-white text-sm">BPBD Kota Semarang</p>
                  <p className="text-[10px] text-gray-500">Badan Penanggulangan Bencana Daerah</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-gray-500">
                Platform pelaporan dan pemantauan bencana terpadu untuk warga Kota Semarang.
              </p>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-300">
                Navigasi
              </h4>
              <ul className="space-y-2 text-xs">
                {[
                  { label: "Tentang Kami", action: () => navigate("/tentang") },
                  { label: "Statistik", action: () => navigate("/statistik") },
                  { label: "Kontak", action: () => scrollToSection("kontak") },
                  { label: "Peta Bencana", action: () => navigate("/peta") },
                  { label: "Lacak Laporan", action: () => setTrackingModalOpen(true) },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={item.action}
                      className="text-gray-500 transition-all duration-200 hover:text-white hover:pl-1"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-300">
                Kontak
              </h4>
              <ul className="space-y-3 text-xs">
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-md bg-brand-500/15 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="text-gray-500">Jl. Brigjen Sudiarto No.KM. 11, Penggaron Kidul, Semarang</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-md bg-brand-500/15 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <span className="text-gray-500"><span className="text-white font-semibold">112</span> / 0812-3456-7890</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-md bg-brand-500/15 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-gray-500">bpbd@semarangkota.go.id</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-white/[0.06]">
          <div className="mx-auto max-w-6xl px-6 py-5 text-center text-[11px] text-gray-600">
            © 2026 BPBD Kota Semarang — Badan Penanggulangan Bencana Daerah
          </div>
        </div>
      </footer>
      {trackingModalOpen && (
        <TrackStatus isModal onClose={() => setTrackingModalOpen(false)} />
      )}
    </div>
  );
}

function ContactItem({ icon, label, value }) {
  return (
    <div className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-black/5">
      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400 transition-all duration-300 group-hover:bg-brand-500/25 group-hover:text-brand-300 group-hover:scale-110">
        {icon}
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
          {label}
        </p>
        <p className="mt-1 text-sm font-semibold text-white leading-relaxed">{value}</p>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-7 transition-all duration-400 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 hover:border-brand-100/50">
      <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br from-brand-500 to-orange-500 opacity-[0.04] blur-3xl transition-all duration-700 group-hover:opacity-[0.1] group-hover:scale-150" />
      <div className="relative text-center">
        <div className="mx-auto mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-orange-500 text-white shadow-lg shadow-brand-500/20 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-brand-500/30 group-hover:scale-105">
          {icon}
        </div>
        <h3 className="font-bold text-gray-900 mb-2 text-[15px]">{title}</h3>
        <p className="text-[13px] text-gray-500 leading-relaxed">{description}</p>
      </div>
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-brand-500 to-orange-500 opacity-0 transition-all duration-400 group-hover:opacity-60" />
    </div>
  );
}

function CheckItem({ text }) {
  return (
    <li className="flex items-start gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-brand-50/60 group">
      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/10 text-brand-500 transition-all duration-200 group-hover:bg-brand-500 group-hover:text-white group-hover:scale-110">
        <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <span className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors">{text}</span>
    </li>
  );
}
