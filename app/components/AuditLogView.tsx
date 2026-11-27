// components/AuditLogView.tsx
import { LogEntry } from "@/types";

type AuditLogViewProps = {
  logs: LogEntry[];
};

export default function AuditLogView({ logs }: AuditLogViewProps) {
  return (
    <div 
      style={{ backgroundColor: "#2f3133" }} 
      className="dark:bg-gray-900 border border-white/25 rounded-2xl p-4 sm:p-6 shadow-2xl glow-btn font-sans text-white max-w-7xl mx-auto"
    >
      <h2 className="text-sm font-bold text-white mb-5 flex items-center gap-2">📜 سجل حركات النظام والمخزون</h2>
      <div className="overflow-x-auto rounded-xl border border-white/15" style={{ backgroundColor: "#2f3133" }}>
        <table className="w-full text-xs text-right min-w-[600px]">
          <thead>
            <tr className="text-gray-200 border-b border-white/15 bg-[#252729] font-bold">
              <th className="px-4 py-3.5">الإجراء</th>
              <th className="px-4 py-3.5">التفاصيل</th>
              <th className="px-4 py-3.5">بواسطة</th>
              <th className="px-4 py-3.5">التاريخ والوقت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 font-medium">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-gray-300 p-8 text-center text-xs font-bold">
                  لا توجد حركات مسجلة حالياً.
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log.id} className="hover:bg-black/20 transition">
                  <td className="px-4 py-3 font-bold text-white">{log.action}</td>
                  <td className="px-4 py-3 text-gray-200">{log.details}</td>
                  <td className="px-4 py-3 text-purple-300 font-extrabold">{log.user}</td>
                  <td className="px-4 py-3 text-gray-400 font-medium">{log.timestamp}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}