import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Clock,
  CloudRain,
  Flame,
  Mountain,
  Tornado,
  TreePine,
  Waves,
  Zap,
} from "lucide-react";
import api from "../../../services/api";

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
