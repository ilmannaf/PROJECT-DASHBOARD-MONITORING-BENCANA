import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../../../context/ThemeContextValue";
import { scrollToSection } from "./motion";

const NAV_LINKS = [
  { label: "Tentang Kami", target: "tentang" },
  { label: "Statistik", target: "statistik" },
  { label: "Kontak", target: "kontak" },
];

export default function LandingNav() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 40,
  );
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (target) => {
    setOpen(false);
    if (target === "tentang") navigate("/tentang");
    else if (target === "statistik") navigate("/statistik");
    else scrollToSection("kontak");
  };

  const goLogin = () => {
    setOpen(false);
    navigate("/admin/login");
  };

  return createPortal(
    <nav className={`ln-nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="ln-nav__inner">
        <div className="ln-nav__brand">
          <img src="/assets/logo-bpbd.jpg" alt="Logo BPBD Kota Semarang" />
          <span>BPBD Kota Semarang</span>
        </div>

        <div className="ln-nav__links">
          {NAV_LINKS.map((link) => (
            <button
              key={link.target}
              type="button"
              className="ln-nav__link"
              onClick={() => go(link.target)}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="ln-nav__actions">
          <button
            type="button"
            onClick={toggleTheme}
            className="ln-nav__icon"
            aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
          >
            {isDark ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
          <button type="button" onClick={goLogin} className="ln-nav__login">
            Login petugas
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="ln-nav__toggle"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="ln-mobile-menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="ln-mobile-menu"
            className="ln-nav__mobile"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: reduce ? 0 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ overflow: "hidden" }}
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => go(link.target)}
              >
                {link.label}
              </button>
            ))}
            <button type="button" onClick={toggleTheme}>
              {isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
              {isDark ? "Mode Terang" : "Mode Gelap"}
            </button>
            <button
              type="button"
              onClick={goLogin}
              className="ln-nav__mobile-login"
            >
              Login petugas
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>,
    document.body,
  );
}
