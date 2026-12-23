import { useNavigate } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { scrollToSection } from "./motion";

export default function LandingFooter({ onOpenTracking }) {
  const navigate = useNavigate();

  const navItems = [
    { label: "Tentang Kami", action: () => navigate("/tentang") },
    { label: "Statistik", action: () => navigate("/statistik") },
    { label: "Kontak", action: () => scrollToSection("kontak") },
    { label: "Peta Bencana", action: () => navigate("/peta") },
    { label: "Lacak Laporan", action: onOpenTracking },
  ];

  return (
    <footer className="ln-footer">
      <div className="ln-section-inner">
        <div className="ln-footer__grid">
          <div>
            <div className="ln-footer__brand">
              <img
                src="/assets/logo-bpbd.jpg"
                alt="Logo BPBD Kota Semarang"
                loading="lazy"
                decoding="async"
              />
              <div>
                <p className="ln-footer__brand-name">BPBD Kota Semarang</p>
                <p className="ln-footer__brand-sub">
                  Badan Penanggulangan Bencana Daerah
                </p>
              </div>
            </div>
            <p className="ln-footer__desc">
              Platform pelaporan dan pemantauan bencana terpadu untuk warga Kota
              Semarang.
            </p>
          </div>

          <div>
            <h3 className="ln-footer__heading">Navigasi</h3>
            <ul className="ln-footer__links">
              {navItems.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    className="ln-footer__link"
                    onClick={item.action}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="ln-footer__heading">Kontak</h3>
            <ul className="ln-footer__contact">
              <li>
                <span className="ln-footer__contact-icon" aria-hidden="true">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <span>
                  Jl. Brigjen Sudiarto No.KM. 11, Penggaron Kidul, Semarang
                </span>
              </li>
              <li>
                <span className="ln-footer__contact-icon" aria-hidden="true">
                  <Phone className="h-3.5 w-3.5" />
                </span>
                <span>
                  <strong>112</strong> / 0812-3456-7890
                </span>
              </li>
              <li>
                <span className="ln-footer__contact-icon" aria-hidden="true">
                  <Mail className="h-3.5 w-3.5" />
                </span>
                <span>bpbd@semarangkota.go.id</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="ln-footer__bottom">
        © 2026 BPBD Kota Semarang — Badan Penanggulangan Bencana Daerah
      </div>
    </footer>
  );
}
