import { useEffect, useRef, useState } from "react";
import {
  Activity,
  BarChart3,
  Calendar,
  CheckCircle2,
  ChevronDown,
  FileText,
  Loader2,
  RefreshCw,
  TrendingUp,
  Waves,
  Mountain,
  Flame,
  Tornado,
  CloudRain,
  TreePine,
  AlertTriangle,
  Zap,
  PieChart,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import AnimatedNumber from "../../components/AnimatedNumber";
import api from "../../services/api";
import ScrollReveal from "./landing/ScrollReveal";
import ScrollProgress from "./landing/ScrollProgress";
import PageHero from "./components/PageHero";
import SubPageNav from "./components/SubPageNav";
import SiteFooter from "./components/SiteFooter";
import "./landing/landing.css";
import "./publicPages.css";

const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

const DISASTER_ICONS = {
  Banjir: {
    icon: Waves,
    color: "text-blue-500",
    bg: "bg-blue-100",
    ring: "ring-blue-200",
  },
  "Tanah Longsor": {
    icon: Mountain,
    color: "text-amber-600",
    bg: "bg-amber-100",
    ring: "ring-amber-200",
  },
  "Gempa Bumi": {
    icon: AlertTriangle,
    color: "text-red-500",
    bg: "bg-red-100",
    ring: "ring-red-200",
  },
  Kebakaran: {
    icon: Flame,
    color: "text-orange-500",
    bg: "bg-orange-100",
    ring: "ring-orange-200",
  },
  "Angin Kencang": {
    icon: Tornado,
    color: "text-purple-500",
    bg: "bg-purple-100",
    ring: "ring-purple-200",
  },
  "Cuaca Ekstrem": {
    icon: CloudRain,
    color: "text-indigo-500",
    bg: "bg-indigo-100",
    ring: "ring-indigo-200",
  },
  "Pohon Tumbang": {
    icon: TreePine,
    color: "text-green-600",
    bg: "bg-green-100",
    ring: "ring-green-200",
  },
  Lainnya: {
    icon: Zap,
    color: "text-gray-500",
    bg: "bg-gray-100",
    ring: "ring-gray-200",
  },
};

const BAR_COLORS = [
  "#3b82f6",
  "#f97316",
  "#10b981",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f59e0b",
  "#6366f1",
  "#ef4444",
  "#06b6d4",
  "#84cc16",
  "#e11d48",
];

const YEAR_OPTIONS = [2026, 2025, 2024];

function getDisasterMeta(name) {
  return DISASTER_ICONS[name] || DISASTER_ICONS.Lainnya;
}

export default function StatisticPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="ln-root">
      <ScrollProgress />
      <SubPageNav current="statistik" />

      <main>
        <PageHero
          kicker="Statistik Bencana"
          title="Bencana, dalam angka yang terbaca."
          lead="Rekap laporan dan penanganan bencana di Kota Semarang. Data diambil dari sistem pelaporan saat halaman ini dimuat, lalu dibaca per bulan dan per jenis kejadian."
          meta={
            <>
              <span className="pp-pill">
                <span className="pp-live-dot" aria-hidden="true" />
                Data terbaru
              </span>
              <span className="pp-pill">
                <Activity className="h-3.5 w-3.5" />
                Kota Semarang
              </span>
              <span className="pp-pill">
                <Calendar className="h-3.5 w-3.5" />
                {new Date().getFullYear()}
              </span>
            </>
          }
          aside={
            <div className="pp-data-card">
              <div className="pp-data-card__top">
                <Activity className="h-3.5 w-3.5" />
                Cara membaca
              </div>
              <h2 className="pp-data-card__title">
                Tiga angka, satu gambaran.
              </h2>
              <div className="pp-data-card__list">
                <div className="pp-data-card__row">
                  <div>
                    <strong>Total laporan</strong>
                    <span>Semua laporan yang masuk ke sistem.</span>
                  </div>
                  <span className="pp-data-card__num">01</span>
                </div>
                <div className="pp-data-card__row">
                  <div>
                    <strong>Selesai ditangani</strong>
                    <span>Bagian yang sudah ditutup oleh petugas.</span>
                  </div>
                  <span className="pp-data-card__num">02</span>
                </div>
                <div className="pp-data-card__row">
                  <div>
                    <strong>Sedang diproses</strong>
                    <span>Diverifikasi atau ditindaklanjuti.</span>
                  </div>
                  <span className="pp-data-card__num">03</span>
                </div>
              </div>
              <p className="pp-data-card__foot">
                Klik tahun pada grafik untuk melihat perbandingan per bulan.
              </p>
            </div>
          }
          watermark="DATA"
        />

        <StatistikSection />
        <ChartSection />
      </main>

      <SiteFooter />
    </div>
  );
}

function StatistikSection() {
  const [stats, setStats] = useState({ total: 0, byStatus: {}, byType: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get("/public/stats");
        setStats({
          total: data.laporan || 0,
          byStatus: data.byStatus || {},
          byType: data.byType || [],
        });
        setError("");
      } catch (err) {
        console.error("Failed to load stats:", err);
        setError("Data statistik belum dapat dimuat. Coba segarkan halaman.");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const sortedTypes = (stats.byType || []).sort((a, b) => b.jumlah - a.jumlah);

  const statusCards = [
    {
      icon: FileText,
      label: "Total Laporan",
      value: stats.total,
      gradient: "linear-gradient(135deg,#ff6f00,#ffb27a)",
      glow: "rgba(255,111,0,.22)",
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      ring: "ring-orange-200",
      badge: null,
      foot: "Semua laporan yang masuk ke sistem",
    },
    {
      icon: CheckCircle2,
      label: "Selesai Ditangani",
      value: stats.byStatus?.selesai || 0,
      gradient: "linear-gradient(135deg,#059669,#34d399)",
      glow: "rgba(16,185,129,.22)",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      ring: "ring-emerald-200",
      badge:
        stats.total > 0
          ? Math.round(((stats.byStatus?.selesai || 0) / stats.total) * 100)
          : 0,
      foot: "Sudah ditangani dan diupdate",
    },
    {
      icon: Activity,
      label: "Sedang Diproses",
      value:
        (stats.byStatus?.ditindaklanjuti || 0) +
        (stats.byStatus?.diverifikasi || 0),
      gradient: "linear-gradient(135deg,#2563eb,#60a5fa)",
      glow: "rgba(59,130,246,.22)",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      ring: "ring-blue-200",
      badge: null,
      foot: "Diverifikasi atau ditindaklanjuti",
    },
  ];

  return (
    <div ref={sectionRef} className="pp-section pp-section--paper">
      <div className="ln-section-inner">
        <ScrollReveal className="pp-section-head">
          <span className="ln-kicker">Ringkasan</span>
          <h2 className="pp-section-title">Angka dalam satu pandangan.</h2>
          <p className="pp-section-desc">
            Total laporan, rasio penanganan, dan laporan yang masih berjalan —
            ditampilkan dari data terakhir yang tersimpan di sistem.
          </p>
        </ScrollReveal>

        {loading ? (
          <div className="pp-grid-3" aria-label="Memuat data statistik">
            {[0, 1, 2].map((index) => (
              <div key={index} className="pp-card pp-stat animate-pulse">
                <div className="flex items-start justify-between">
                  <div className="h-11 w-11 rounded-xl bg-gray-200" />
                  <div className="h-6 w-16 rounded-full bg-gray-200" />
                </div>
                <div className="h-4 w-28 rounded bg-gray-200" />
                <div className="h-10 w-36 rounded bg-gray-200" />
                <div className="h-3 w-40 rounded bg-gray-200" />
              </div>
            ))}
          </div>
        ) : (
          <>
            {error && (
              <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
                {error}
              </div>
            )}

            <div className="pp-grid-3">
              {statusCards.map((card, index) => (
                <StatCard
                  key={card.label}
                  {...card}
                  visible={visible}
                  delay={index * 0.08}
                />
              ))}
            </div>

            {stats.total > 0 && sortedTypes.length > 0 ? (
              <ScrollReveal className="pp-stack">
                <div className="pp-type-panel">
                  <div className="pp-type-head">
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 text-white">
                          <PieChart className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="pp-type-title">Jenis Bencana</h3>
                          <p className="pp-type-sub">
                            Distribusi berdasarkan kategori
                          </p>
                        </div>
                      </div>
                    </div>
                    <span className="pp-type-count">
                      {sortedTypes.length} kategori
                    </span>
                  </div>
                  <div className="pp-type-list">
                    {sortedTypes.map((item, index) => {
                      const pct =
                        stats.total > 0
                          ? Math.round((item.jumlah / stats.total) * 100)
                          : 0;
                      const meta = getDisasterMeta(item.name);
                      const IconComp = meta.icon;
                      return (
                        <div
                          key={`${item.name}-${index}`}
                          className="pp-type-row"
                        >
                          <div
                            className={`pp-type-icon ${meta.bg} ${meta.ring} ring-1`}
                          >
                            <IconComp className={`h-4 w-4 ${meta.color}`} />
                          </div>
                          <span className="pp-type-name">{item.name}</span>
                          <div className="pp-type-bar">
                            <div
                              className={`h-full rounded-full bg-gradient-to-r ${meta.color
                                .replace("text-", "from-")
                                .replace("-500", "-400")} to-brand-500`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="pp-type-count">{item.jumlah}</span>
                          <span className="pp-type-pct">{pct}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </ScrollReveal>
            ) : (
              <div className="pp-card pp-empty">
                <div className="pp-empty-icon">
                  <FileText className="h-6 w-6" />
                </div>
                <p className="pp-empty-title">Belum ada laporan</p>
                <p className="pp-empty-text">
                  Statistik belum tersedia. Saat laporan pertama masuk,
                  ringkasan dan grafik akan otomatis terisi.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  gradient,
  glow,
  iconBg,
  iconColor,
  ring,
  badge,
  visible,
  foot,
}) {
  return (
    <div className="pp-card pp-stat">
      <div
        className="pp-stat__glow"
        style={{ "--stat-glow": glow }}
        aria-hidden="true"
      />
      <div className="pp-stat__top">
        <div>
          <div className={`pp-stat__icon ${iconBg} ${ring} ring-1`}>
            <Icon className={`h-5 w-5 ${iconColor}`} />
          </div>
          <p className="pp-stat__label">{label}</p>
          <p className="pp-stat__value">
            {visible ? <AnimatedNumber value={value} duration={1400} /> : 0}
          </p>
        </div>
        {badge !== null && badge !== undefined && (
          <span className="pp-stat__badge">
            <TrendingUp className="h-3 w-3" />
            {badge}%
          </span>
        )}
      </div>
      <div className="pp-stat__foot">{foot}</div>
      <div className="pp-stat__bar" style={{ background: gradient }} />
    </div>
  );
}

function ChartSection() {
  return (
    <section className="pp-section pp-section--dark">
      <div className="ln-section-inner">
        <ScrollReveal className="pp-section-head">
          <span className="ln-kicker">Tren</span>
          <h2 className="pp-section-title">Laporan per bulan.</h2>
          <p className="pp-section-desc">
            Lihat arus laporan per bulan, lalu klik salah satu bar untuk membuka
            rincian jenis bencana pada periode tersebut.
          </p>
        </ScrollReveal>
        <ScrollReveal>
          <StatistikChart />
        </ScrollReveal>
      </div>
    </section>
  );
}

function StatistikChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [monthTypes, setMonthTypes] = useState([]);
  const [monthTotal, setMonthTotal] = useState(0);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [monthlyTypes, setMonthlyTypes] = useState({});
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [yearMenuOpen, setYearMenuOpen] = useState(false);

  const fetchYearData = async (year) => {
    setLoading(true);
    setSelectedMonth(null);
    setMonthTypes([]);
    setMonthTotal(0);
    try {
      const currentMonth =
        year === new Date().getFullYear() ? new Date().getMonth() + 1 : 12;

      const { data: res } = await api.get("/public/stats/monthly", {
        params: { year },
      });
      const monthlyRaw = res.monthly || [];
      setData(
        monthlyRaw.slice(0, currentMonth).map((count, idx) => ({
          name: MONTH_LABELS[idx],
          jumlah: count,
          monthIndex: idx + 1,
        })),
      );

      const typesPromises = [];
      for (let m = 1; m <= currentMonth; m++) {
        typesPromises.push(
          api
            .get("/public/stats/monthly/by-type", {
              params: { year, month: m },
            })
            .then(({ data: r }) => ({
              month: m,
              byType: r.byType || [],
              total: r.total || 0,
            }))
            .catch(() => ({ month: m, byType: [], total: 0 })),
        );
      }
      const results = await Promise.all(typesPromises);
      const typesMap = {};
      results.forEach((r) => {
        typesMap[r.month] = { byType: r.byType, total: r.total };
      });
      setMonthlyTypes(typesMap);
    } catch {
      const currentMonth =
        year === new Date().getFullYear() ? new Date().getMonth() + 1 : 12;
      setData(
        MONTH_LABELS.slice(0, currentMonth).map((m, idx) => ({
          name: m,
          jumlah: 0,
          monthIndex: idx + 1,
        })),
      );
      setMonthlyTypes({});
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchYearData(selectedYear), 0);
    return () => clearTimeout(timer);
  }, [selectedYear]);

  const handleBarClick = async (monthIndex) => {
    if (selectedMonth === monthIndex) {
      setSelectedMonth(null);
      setMonthTypes([]);
      setMonthTotal(0);
      return;
    }

    setSelectedMonth(monthIndex);
    setLoadingDetail(true);
    try {
      const cached = monthlyTypes[monthIndex];
      if (cached) {
        setMonthTypes(cached.byType);
        setMonthTotal(cached.total);
      } else {
        const { data: res } = await api.get("/public/stats/monthly/by-type", {
          params: { year: selectedYear, month: monthIndex },
        });
        setMonthTypes(res.byType || []);
        setMonthTotal(res.total || 0);
      }
    } catch {
      setMonthTypes([]);
      setMonthTotal(0);
    } finally {
      setLoadingDetail(false);
    }
  };

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload || !payload.length) return null;
    const entry = payload[0]?.payload;
    if (!entry) return null;
    const monthData = monthlyTypes[entry.monthIndex];
    const types = monthData?.byType || [];
    const total = monthData?.total || entry.jumlah;

    return (
      <div className="pp-tooltip">
        <div className="pp-tooltip__head">
          {entry.name} {selectedYear}
        </div>
        <div className="pp-tooltip__body">
          {types.length > 0 ? (
            <div className="space-y-1.5">
              {types.map((t, i) => {
                const meta = getDisasterMeta(t.name);
                const IconComp = meta.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-4 text-[11px]"
                  >
                    <span className="flex items-center gap-1.5 text-gray-600">
                      <IconComp className={`h-3 w-3 ${meta.color}`} />
                      {t.name}
                    </span>
                    <span className="font-semibold text-gray-900">
                      {t.jumlah}
                    </span>
                  </div>
                );
              })}
              <div className="mt-1.5 flex items-center justify-between border-t border-gray-100 pt-1.5 text-[11px]">
                <span className="font-bold text-gray-700">Total</span>
                <span className="font-extrabold text-orange-600">{total}</span>
              </div>
            </div>
          ) : (
            <p className="py-2 text-center text-[11px] text-gray-400">
              Tidak ada laporan
            </p>
          )}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="pp-chart-card flex min-h-[320px] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-6 w-6 animate-spin text-orange-500" />
          <span className="text-sm font-medium text-gray-500">
            Memuat grafik...
          </span>
        </div>
      </div>
    );
  }

  const hasData = data.some((entry) => entry.jumlah > 0);

  return (
    <div className="pp-chart-card">
      <div className="pp-chart-head">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 text-white">
            <BarChart3 className="h-4 w-4" />
          </div>
          <div>
            <h3 className="pp-chart-title">Tren Laporan per Bulan</h3>
            <p className="pp-chart-sub">
              Klik bar untuk melihat detail per jenis bencana
            </p>
          </div>
        </div>

        <div className="pp-chart-tools">
          <div className="relative">
            <button
              type="button"
              onClick={() => setYearMenuOpen((open) => !open)}
              className="pp-btn"
            >
              <Calendar className="h-3.5 w-3.5 text-orange-500" />
              {selectedYear}
              <ChevronDown
                className={`h-3.5 w-3.5 text-gray-400 transition-transform duration-200 ${
                  yearMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {yearMenuOpen && (
              <div className="pp-chart-menu">
                {YEAR_OPTIONS.map((year) => (
                  <button
                    key={year}
                    type="button"
                    className={`pp-chart-menu__button ${
                      selectedYear === year ? "is-active" : ""
                    }`}
                    onClick={() => {
                      setSelectedYear(year);
                      setYearMenuOpen(false);
                    }}
                  >
                    {year}
                    {selectedYear === year && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-orange-500" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => fetchYearData(selectedYear)}
            className="pp-btn pp-btn--icon"
            title="Muat ulang"
            aria-label="Muat ulang data grafik"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {!selectedMonth && hasData && (
        <div className="pp-hint">
          <TrendingUp className="h-4 w-4 text-orange-500" />
          <span>
            Klik bar pada grafik untuk melihat detail bencana per bulan.
          </span>
        </div>
      )}

      <div className="pp-chart-wrap">
        {hasData ? (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data} barSize={32}>
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#6b7280", fontWeight: 500 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#6b7280" }}
                allowDecimals={false}
              />
              <Tooltip
                content={CustomTooltip}
                cursor={{ fill: "rgba(249,115,22,0.06)", radius: 8 }}
              />
              <Bar
                dataKey="jumlah"
                radius={[6, 6, 0, 0]}
                onClick={(entry) => handleBarClick(entry.monthIndex)}
                style={{ cursor: "pointer" }}
              >
                {data.map((entry, idx) => {
                  const isSelected = selectedMonth === entry.monthIndex;
                  const hasValue = entry.jumlah > 0;
                  return (
                    <Cell
                      key={idx}
                      fill={
                        isSelected
                          ? "url(#selectedGradient)"
                          : hasValue
                            ? BAR_COLORS[idx % BAR_COLORS.length]
                            : "#e5e7eb"
                      }
                      opacity={
                        isSelected
                          ? 1
                          : selectedMonth
                            ? hasValue
                              ? 0.35
                              : 0.2
                            : hasValue
                              ? 0.9
                              : 0.35
                      }
                    />
                  );
                })}
              </Bar>
              <defs>
                <linearGradient
                  id="selectedGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="#e65100" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="pp-empty">
            <div className="pp-empty-icon">
              <BarChart3 className="h-6 w-6" />
            </div>
            <p className="pp-empty-title">Belum ada data untuk tahun ini</p>
            <p className="pp-empty-text">
              Tidak ada laporan pada periode yang dipilih. Coba pilih tahun lain
              atau segarkan data.
            </p>
          </div>
        )}
      </div>

      {selectedMonth && (
        <div className="pp-detail">
          {loadingDetail ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-5 w-5 animate-spin text-orange-500" />
            </div>
          ) : (
            <div>
              <div className="pp-detail-head">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-amber-400 text-[11px] font-bold text-white">
                    {MONTH_LABELS[selectedMonth - 1]}
                  </span>
                  <div>
                    <h4 className="pp-detail-title">Detail Jenis Bencana</h4>
                    <p className="pp-detail-sub">
                      {selectedYear} — {MONTH_LABELS[selectedMonth - 1]}
                    </p>
                  </div>
                </div>
                <div className="pp-total">
                  <span>Total:</span>
                  <strong>{monthTotal}</strong>
                </div>
              </div>
              {monthTypes.length === 0 ? (
                <p className="py-6 text-center text-sm text-gray-400">
                  Tidak ada laporan pada bulan ini.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {monthTypes.map((item, idx) => {
                    const pct =
                      monthTotal > 0
                        ? Math.round((item.jumlah / monthTotal) * 100)
                        : 0;
                    const meta = getDisasterMeta(item.name);
                    const IconComp = meta.icon;
                    return (
                      <div key={idx} className="pp-type-row pp-type-row--light">
                        <div
                          className={`pp-type-icon ${meta.bg} ${meta.ring} ring-1`}
                        >
                          <IconComp className={`h-4 w-4 ${meta.color}`} />
                        </div>
                        <span className="pp-type-name">{item.name}</span>
                        <div className="pp-type-bar">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${meta.color
                              .replace("text-", "from-")
                              .replace("-500", "-400")} to-brand-500`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="pp-type-count">{item.jumlah}</span>
                        <span className="pp-type-pct">{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
