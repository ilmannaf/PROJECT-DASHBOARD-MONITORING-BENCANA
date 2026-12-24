import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Eye,
  Link as LinkIcon,
  MapPin,
  Monitor,
  Phone,
  Shield,
  Users,
  Zap,
} from "lucide-react";
import ScrollReveal from "./landing/ScrollReveal";
import ScrollProgress from "./landing/ScrollProgress";
import PageHero from "./components/PageHero";
import SubPageNav from "./components/SubPageNav";
import SiteFooter from "./components/SiteFooter";
import "./landing/landing.css";
import "./publicPages.css";

const VALUES = [
  {
    num: "01",
    icon: Zap,
    title: "Cepat Tanggap",
    desc: "Respon darurat dalam hitungan menit saat bencana terjadi.",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
  },
  {
    num: "02",
    icon: Eye,
    title: "Transparan",
    desc: "Informasi publik terbuka dan akuntabel untuk semua warga.",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    num: "03",
    icon: LinkIcon,
    title: "Terpadu",
    desc: "Koordinasi lintas instansi dan stakeholder secara sinergis.",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
  {
    num: "04",
    icon: Monitor,
    title: "Berbasis Teknologi",
    desc: "Sistem monitoring dan pelaporan berbasis digital modern.",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Laporkan",
    text: "Warga melaporkan kejadian bencana lewat aplikasi atau kanal resmi.",
  },
  {
    num: "02",
    title: "Diverifikasi",
    text: "Petugas memeriksa data dan lokasi laporan sebelum ditindaklanjuti.",
  },
  {
    num: "03",
    title: "Ditangani",
    text: "Bantuan ditangani sesuai prioritas dan koordinasi antarsi.",
  },
  {
    num: "04",
    title: "Diperbarui",
    text: "Status dan informasi diperbarui kepada warga setelah proses.",
  },
];

const DOCS = [
  {
    src: "/assets/dokumentasi1.webp",
    alt: "Dokumentasi kegiatan BPBD",
    caption: "Kegiatan BPBD",
  },
  {
    src: "/assets/dokumentasi2.webp",
    alt: "Dokumentasi kegiatan BPBD",
    caption: "Mitigasi & kesiapsiagaan",
  },
  {
    src: "/assets/bpbd-kota-semarang.jpeg",
    alt: "Aktivitas BPBD Kota Semarang",
    caption: "Kota Semarang",
  },
];

export default function TentangKami() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="ln-root">
      <ScrollProgress />
      <SubPageNav current="tentang" />

      <main>
        <PageHero
          kicker="Profil Lembaga"
          title="Tentang Kami"
          lead="Mengenal BPBD Kota Semarang lebih dekat — lembaga yang berdedikasi untuk melindungi warga dari ancaman bencana."
          meta={
            <>
              <span className="pp-pill">
                <MapPin className="h-3.5 w-3.5" />
                Kota Semarang
              </span>
              <span className="pp-pill">
                <Clock className="h-3.5 w-3.5" />
                Melayani 24/7
              </span>
            </>
          }
          aside={
            <figure className="pp-hero__figure">
              <img
                src="/assets/hero-bpbd.webp"
                alt="Kantor BPBD Kota Semarang"
                loading="eager"
                decoding="async"
              />
              <figcaption className="pp-hero__caption">
                <div>
                  <strong>BPBD Kota Semarang</strong>
                  <span>Jl. Brigjen Sudiarto No.KM. 11, Semarang</span>
                </div>
                <MapPin className="h-4 w-4 shrink-0" />
              </figcaption>
            </figure>
          }
          watermark="BPBD"
        />

        <section className="pp-section pp-section--paper">
          <div className="ln-section-inner">
            <div className="pp-grid-2">
              <ScrollReveal>
                <span className="ln-kicker">Profil</span>
                <h2 className="pp-section-title">
                  Badan Penanggulangan Bencana Daerah
                </h2>
                <p className="pp-body">
                  Badan Penanggulangan Bencana Daerah (BPBD) Kota Semarang
                  adalah lembaga pemerintah yang bertanggung jawab atas
                  koordinasi dan penanggulangan bencana di wilayah Kota
                  Semarang. BPBD berfungsi sebagai pelaksana kebijakan
                  penanggulangan bencana yang meliputi mitigasi, kesiapsiagaan,
                  tanggap darurat, dan pemulihan.
                </p>
                <p className="pp-body">
                  Dengan semangat gotong royong dan dukungan teknologi modern,
                  BPBD Kota Semarang terus berupaya meningkatkan kesiapan
                  masyarakat dalam menghadapi berbagai potensi bencana seperti
                  banjir, longsor, kebakaran, dan bencana lainnya.
                </p>
                <ul className="pp-checklist">
                  <li>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      Pencegahan bencana melalui mitigasi dan edukasi masyarakat
                    </span>
                  </li>
                  <li>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      Kesiapsiagaan dengan membentuk relawan dan simulasi rutin
                    </span>
                  </li>
                  <li>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      Tanggap darurat cepat dan terkoordinasi saat bencana
                      terjadi
                    </span>
                  </li>
                  <li>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      Pemulihan pasca-bencana untuk mengembalikan kondisi normal
                    </span>
                  </li>
                </ul>
              </ScrollReveal>

              <ScrollReveal>
                <figure className="pp-profil-figure">
                  <img
                    src="/assets/bpbd-kota-semarang.jpeg"
                    alt="Kegiatan BPBD Kota Semarang"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption className="pp-profil-caption">
                    <strong>BPBD Kota Semarang</strong>
                    <span>
                      Jl. Brigjen Sudiarto No.KM. 11, Penggaron Kidul, Semarang
                    </span>
                  </figcaption>
                </figure>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="pp-section pp-section--dark">
          <div className="ln-section-inner">
            <ScrollReveal className="pp-section-head">
              <span className="ln-kicker">Nilai Kami</span>
              <h2 className="pp-section-title">Nilai &amp; Komitmen.</h2>
              <p className="pp-section-desc">
                Prinsip yang menjadi landasan setiap langkah kami.
              </p>
            </ScrollReveal>

            <div className="pp-values">
              {VALUES.map((value) => {
                const Icon = value.icon;
                return (
                  <article className="pp-value" key={value.num}>
                    <div className="pp-value__top">
                      <span className="pp-value__num">{value.num}</span>
                      <span
                        className={`pp-value__icon ${value.iconBg} ${value.iconColor} ring-1`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h3>{value.title}</h3>
                    <p>{value.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="pp-section pp-section--paper">
          <div className="ln-section-inner">
            <ScrollReveal className="pp-section-head">
              <span className="ln-kicker">Arah</span>
              <h2 className="pp-section-title">Visi &amp; Misi.</h2>
              <p className="pp-section-desc">
                Arah kerja BPBD Kota Semarang dalam melindungi warga dan
                meningkatkan kesiapsiagaan bencana.
              </p>
            </ScrollReveal>

            <div className="pp-vision-mission">
              <article className="pp-vm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <Shield className="h-6 w-6" />
                </div>
                <h3>Visi</h3>
                <p className="pp-vm__intro">
                  Mewujudkan Kota Semarang yang tangguh dan aman dari bencana
                  melalui penanggulangan yang terkoordinasi, responsif, dan
                  berbasis komunitas.
                </p>
              </article>

              <article className="pp-vm pp-vm--misi">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                  <Users className="h-6 w-6" />
                </div>
                <h3>Misi</h3>
                <p className="pp-vm__intro">
                  Misi BPBD Kota Semarang diwujudkan melalui lima fokus kerja:
                </p>
                <ul className="pp-vm__list">
                  <li>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      Memperkuat kapasitas mitigasi dan kesiapsiagaan masyarakat
                    </span>
                  </li>
                  <li>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      Membangun sistem peringatan dini yang terintegrasi
                    </span>
                  </li>
                  <li>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      Meningkatkan koordinasi antar pemangku kepentingan
                    </span>
                  </li>
                  <li>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Mengoptimalkan pemanfaatan teknologi informasi</span>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="pp-section pp-section--dark">
          <div className="ln-section-inner">
            <ScrollReveal className="pp-section-head">
              <span className="ln-kicker">Alur</span>
              <h2 className="pp-section-title">Alur Laporan.</h2>
              <p className="pp-section-desc">
                Setiap laporan melewati proses verifikasi, penanganan, dan
                pembaruan informasi agar warga tahu apa yang terjadi.
              </p>
            </ScrollReveal>

            <div className="pp-steps">
              {STEPS.map((step) => (
                <article className="pp-step" key={step.num}>
                  <span className="pp-step__num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-section pp-section--paper">
          <div className="ln-section-inner">
            <ScrollReveal className="pp-section-head">
              <span className="ln-kicker">Dokumentasi</span>
              <h2 className="pp-section-title">Dari Lapangan.</h2>
              <p className="pp-section-desc">
                Sebagian kegiatan dan pengalaman lapangan BPBD Kota Semarang.
              </p>
            </ScrollReveal>

            <div className="pp-docs">
              {DOCS.map((doc) => (
                <figure key={doc.src}>
                  <img
                    src={doc.src}
                    alt={doc.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{doc.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-cta">
          <div className="pp-cta__inner">
            <span className="ln-kicker">Siap Membantu</span>
            <h2 className="pp-cta__title">Butuh Bantuan?</h2>
            <p className="pp-cta__desc">
              Hubungi kami kapan saja untuk informasi atau bantuan darurat.
            </p>

            <div className="pp-cta__card">
              <div className="pp-cta__card-icon">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <p className="pp-cta__card-label">Darurat 24/7</p>
                <strong>112</strong>
              </div>
            </div>

            <div className="pp-cta__actions">
              <a href="tel:112" className="pp-btn pp-btn--light">
                Hubungi 112
              </a>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="pp-btn"
              >
                Kembali ke Beranda
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
