import { useEffect, useState } from "react";
import { getAuditLogs } from "../../services/auditLogService";
import { showToast } from "../../services/toastService";
import { SkeletonPulse } from "../../components/Skeleton";

export default function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await getAuditLogs({ page, limit: 20 });
        setLogs(res.data.data);
        setTotalPages(
          Math.max(1, Math.ceil(res.data.meta.total / res.data.meta.limit)),
        );
        setTotal(res.data.meta.total);
      } catch {
        showToast("Gagal mengambil audit log", "error");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [page]);

  const formatDateTime = (dateStr) => {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleString("id-ID", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div className="p-6 lg:p-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-1">
            Audit Log
          </h1>
          <p className="text-sm text-gray-500">
            Jejak aksi admin dan petugas pada sistem
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-4">
            {[...Array(5)].map((_, i) => (
              <SkeletonPulse key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="py-3 px-5 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                      Waktu
                    </th>
                    <th className="py-3 px-5 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                      User
                    </th>
                    <th className="py-3 px-5 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                      Aksi
                    </th>
                    <th className="py-3 px-5 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                      Status
                    </th>
                    <th className="py-3 px-5 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                      IP Address
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {logs.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-8 text-center text-sm text-gray-400"
                      >
                        Belum ada log audit
                      </td>
                    </tr>
                  ) : (
                    logs.map((row) => (
                      <tr
                        key={row.id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-3 px-5 text-xs text-gray-500 whitespace-nowrap">
                          {formatDateTime(row.created_at)}
                        </td>
                        <td className="py-3 px-5">
                          <p className="font-medium text-gray-900 text-xs">
                            {row.user_name || "System"}
                          </p>
                          <p className="text-[11px] text-gray-400">
                            {row.user_email || "-"}
                          </p>
                        </td>
                        <td className="py-3 px-5 text-xs text-gray-700">
                          <span className="font-semibold text-gray-900">
                            {row.method}
                          </span>{" "}
                          <span className="font-mono text-[11px]">
                            {row.action}
                          </span>
                        </td>
                        <td className="py-3 px-5">
                          <span
                            className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                              row.status_code >= 200 && row.status_code < 300
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-red-50 text-red-700"
                            }`}
                          >
                            {row.status_code}
                          </span>
                        </td>
                        <td className="py-3 px-5 text-xs text-gray-500 font-mono">
                          {row.ip_address || "-"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {total > 0 && (
              <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between">
                <p className="text-xs text-gray-400">
                  Total{" "}
                  <span className="font-semibold text-gray-600">{total}</span>{" "}
                  record
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Sebelumnya
                  </button>
                  <span className="text-xs text-gray-500">
                    Halaman {page} dari {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Berikutnya
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
