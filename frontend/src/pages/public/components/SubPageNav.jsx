import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Beranda", path: "/", key: "home" },
  { label: "Tentang Kami", path: "/tentang", key: "tentang" },
  { label: "Statistik", path: "/statistik", key: "statistik" },
];

export default function SubPageNav({ current = "home" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const go = (path) => {
    setOpen(false);
    navigate(path);
  };

  return createPortal(
    <>
      <nav
        className={`ln-nav ${scrolled ? "is-scrolled" : ""}`}
        aria-label="Navigasi utama"
      >
        <div className="ln-nav__inner">
          <Link
            to="/"
            className="ln-nav__brand"
            aria-label="Beranda BPBD Kota Semarang"
          >
            <img src="/assets/logo-bpbd.jpg" alt="" />
            <span>BPBD Kota Semarang</span>
          </Link>

          <div className="ln-nav__links">
            {LINKS.map((link) => (
              <Link
                key={link.key}
                to={link.path}
                className={`ln-nav__link ${current === link.key ? "is-active" : ""}`}
                aria-current={current === link.key ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="ln-nav__actions">
            <Link to="/admin/login" className="ln-nav__login">
              Login petugas
            </Link>
            <button
              type="button"
              className="ln-nav__toggle"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Tutup menu" : "Buka menu"}
              aria-expanded={open}
              aria-controls="sub-page-mobile-menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="sub-page-mobile-menu"
              className="ln-nav__mobile"
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ overflow: "hidden" }}
            >
              {LINKS.map((link) => (
                <button
                  key={link.key}
                  type="button"
                  className="ln-nav__link"
                  onClick={() => go(link.path)}
                  aria-current={current === link.key ? "page" : undefined}
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                className="ln-nav__login"
                onClick={() => go("/admin/login")}
              >
                Login petugas
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>,
    document.body,
  );
}
