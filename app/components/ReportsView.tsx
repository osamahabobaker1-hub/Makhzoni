// components/ReportsView.tsx
import { Product, SalesRecord } from "@/types";

type ReportsViewProps = {
  products: Product[];
  totalRevenue: number;
  totalProfit: number;
  salesHistory: SalesRecord[];
};

export default function ReportsView({
  products,
  totalRevenue,
  totalProfit,
  salesHistory,
}: ReportsViewProps) {
  return (
    <div className="space-y-6 font-sans text-white max-w-7xl mx-auto px-2 sm:px-0">
      <div 
        style={{ backgroundColor: "#2f3133" }} 
        className="dark:bg-gray-900 border border-white/20 p-4 sm:p-6 rounded-2xl shadow-2xl glow-btn"
      >
        <h2 className="text-sm font-bold text-white mb-5 flex items-center gap-2">📈 التقارير المباشرة والتحليلات المالية</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div 
            style={{ backgroundColor: "#2f3133" }} 
            className="p-4 rounded-xl border border-white/20 shadow-inner"
          >
            <p className="text-gray-300 text-xs font-semibold">إجمالي الإيرادات</p>
            <p className="text-lg sm:text-xl font-extrabold text-yellow-400 mt-1.5">{totalRevenue.toLocaleString()} ر.س</p>
          </div>
          <div 
            style={{ backgroundColor: "#2f3133" }} 
            className="p-4 rounded-xl border border-white/20 shadow-inner"
          >
            <p className="text-gray-300 text-xs font-semibold">إجمالي الأرباح الصافية</p>
            <p className="text-lg sm:text-xl font-extrabold text-emerald-400 mt-1.5">{totalProfit.toLocaleString()} ر.س</p>
          </div>
          <div 
            style={{ backgroundColor: "#2f3133" }} 
            className="p-4 rounded-xl border border-white/20 shadow-inner"
          >
            <p className="text-gray-300 text-xs font-semibold">قيمة المخزون الحالية</p>
            <p className="text-lg sm:text-xl font-extrabold text-purple-400 mt-1.5">
              {products.reduce((sum, p) => sum + Number(p.price) * Number(p.quantity), 0).toLocaleString()} ر.س
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}