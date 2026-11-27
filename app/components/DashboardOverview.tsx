"use client";

import { Product, Supplier, SalesRecord } from "@/types";

type DashboardOverviewProps = {
  products: Product[];
  suppliers: Supplier[];
  sales?: any[];
  totalRevenue?: number;
  totalProfit?: number;
  salesHistory?: SalesRecord[];
};

export default function DashboardOverview({ 
  products = [], 
  sales = [], 
  suppliers = [],
  totalRevenue,
  totalProfit
}: DashboardOverviewProps) {
  // حساب الإحصائيات المالية والحجمية الواقعية
  const totalSalesAmount = totalRevenue !== undefined ? totalRevenue : sales.reduce((sum, s) => sum + (Number(s.total_amount) || 0), 0);
  const totalProfitAmount = totalProfit !== undefined ? totalProfit : sales.reduce((sum, s) => sum + (Number(s.total_profit) || 0), 0);

  // رأس المال المجمد = الكمية * سعر التكلفة
  const capitalFrozen = products.reduce(
    (sum, p) => sum + (Number(p.quantity) || 0) * (Number(p.cost_price) || 0),
    0
  );

  // القيمة السوقية للمخزون = الكمية * سعر البيع
  const marketValue = products.reduce(
    (sum, p) => sum + (Number(p.quantity) || 0) * (Number(p.price) || 0),
    0
  );

  // نسبة هامش الربح المحقق
  const profitMargin = totalSalesAmount > 0 
    ? ((totalProfitAmount / totalSalesAmount) * 100).toFixed(1) 
    : "0";

  // فلترة المنتجات حسب توفر المخزون
  const lowStockProducts = products.filter((p) => Number(p.quantity) > 0 && Number(p.quantity) <= 3);
  const outOfStockProducts = products.filter((p) => Number(p.quantity) <= 0);

  return (
    <div className="space-y-6 sm:space-y-8 font-sans text-gray-100 max-w-7xl mx-auto px-2 sm:px-0">
      
      {/* 🟢 بطاقات الإحصائيات الرئيسية (متجاوبة مع كل الشاشات) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        
        {/* حالة توفر البضائع */}
        <div className="bg-gradient-to-b from-gray-900/90 to-gray-950/90 border border-gray-800/80 p-5 sm:p-6 rounded-2xl shadow-xl backdrop-blur-md">
          <div className="flex justify-between items-center text-gray-400 text-xs mb-3 font-medium">
            <span>حالة توفر البضائع</span>
            <span className="p-2 bg-amber-500/10 text-amber-400 rounded-xl text-base">⚠️</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white mb-2 tracking-tight">
            {lowStockProducts.length + outOfStockProducts.length}
          </div>
          <p className="text-[11px] text-gray-400">
            نفذت تماماً: <span className="text-red-400 font-bold">{outOfStockProducts.length}</span> | منخفضة: <span className="text-amber-400 font-bold">{lowStockProducts.length}</span>
          </p>
        </div>

        {/* إجمالي المبيعات المحققة */}
        <div className="bg-gradient-to-b from-purple-950/20 via-gray-900/90 to-gray-950/90 border border-purple-500/30 p-5 sm:p-6 rounded-2xl shadow-2xl backdrop-blur-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl pointer-events-none"></div>
          <div className="flex justify-between items-center text-gray-300 text-xs mb-3 font-semibold">
            <span>إجمالي المبيعات (المحققة)</span>
            <span className="p-2 bg-purple-500/20 text-purple-300 rounded-xl text-base">💰</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-yellow-400 mb-2 tracking-tight">
            {totalSalesAmount.toLocaleString()} <span className="text-xs text-gray-400 font-normal">ر.س</span>
          </div>
          <p className="text-[11px] text-gray-300">
            صافي الأرباح: <span className="text-emerald-400 font-bold">{totalProfitAmount.toLocaleString()} ر.س</span> <span className="text-purple-300 font-medium">({profitMargin}%)</span>
          </p>
        </div>

        {/* القيمة السوقية للمخزون */}
        <div className="bg-gradient-to-b from-gray-900/90 to-gray-950/90 border border-gray-800/80 p-5 sm:p-6 rounded-2xl shadow-xl backdrop-blur-md">
          <div className="flex justify-between items-center text-gray-400 text-xs mb-3 font-medium">
            <span>القيمة السوقية للمخزون</span>
            <span className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl text-base">💎</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mb-2 tracking-tight">
            {marketValue.toLocaleString()} <span className="text-xs text-gray-400 font-normal">ر.س</span>
          </div>
          <p className="text-[11px] text-gray-400">
            أرباح متوقعة عند البيع: <span className="text-emerald-300 font-bold">{(marketValue - capitalFrozen).toLocaleString()} ر.س</span>
          </p>
        </div>

        {/* رأس المال المجمد */}
        <div className="bg-gradient-to-b from-gray-900/90 to-gray-950/90 border border-gray-800/80 p-5 sm:p-6 rounded-2xl shadow-xl backdrop-blur-md">
          <div className="flex justify-between items-center text-gray-400 text-xs mb-3 font-medium">
            <span>رأس المال المجمد (بالتكلفة)</span>
            <span className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl text-base">🏢</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-purple-400 mb-2 tracking-tight">
            {capitalFrozen.toLocaleString()} <span className="text-xs text-gray-400 font-normal">ر.س</span>
          </div>
          <p className="text-[11px] text-gray-400">إجمالي التكلفة الشاملة للبضائع المتاحة</p>
        </div>

      </div>

      {/* 🔴 تنبيهات المخزون الحية وسجل الفواتير الأخير */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        
        {/* سجل العمليات الحقيقي */}
        <div className="lg:col-span-2 bg-gradient-to-b from-gray-900/90 to-gray-950/90 border border-gray-800/80 p-5 sm:p-6 rounded-2xl shadow-xl backdrop-blur-md flex flex-col justify-between">
          <h3 className="text-sm font-bold text-gray-200 mb-5 flex items-center gap-2.5">
            <span className="p-2 bg-blue-500/10 text-blue-400 rounded-xl">📈</span> آخر العمليات المسجلة
          </h3>

          {sales.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-gray-500 border-2 border-dashed border-gray-800/80 rounded-2xl bg-gray-950/40">
              <span className="text-4xl sm:text-5xl mb-3">🛍️</span>
              <p className="text-xs font-semibold text-gray-300">لا توجد عمليات بيع مسجلة لهذا المتجر بعد</p>
              <p className="text-[11px] text-gray-500 mt-1">قم بإجراء أول عملية بيع من شاشة POS لتحديث الأرقام تلقائياً</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sales.slice(0, 5).map((sale, idx) => (
                <div key={idx} className="flex justify-between items-center bg-gray-950/60 p-3.5 sm:p-4 rounded-xl border border-gray-800/80 text-xs">
                  <div className="space-y-1">
                    <p className="font-bold text-white text-xs sm:text-sm">فاتورة بيع #{sale.id}</p>
                    <p className="text-[10px] text-gray-400">{new Date(sale.created_at).toLocaleString('ar-SA')}</p>
                  </div>
                  <div className="text-left space-y-1">
                    <p className="text-yellow-400 font-bold text-xs sm:text-sm">{sale.total_amount} ر.س</p>
                    <p className="text-[10px] text-emerald-400 font-medium">ربح: {sale.total_profit} ر.س</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* تنبيهات النواقص الحية */}
        <div className="bg-gradient-to-b from-gray-900/90 to-gray-950/90 border border-gray-800/80 p-5 sm:p-6 rounded-2xl shadow-xl backdrop-blur-md flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-200 mb-5 flex items-center gap-2.5">
              <span className="p-2 bg-amber-500/10 text-amber-400 rounded-xl">📦</span> تنبيهات المخزن الحية
            </h3>
            
            {lowStockProducts.length === 0 && outOfStockProducts.length === 0 ? (
              <div className="bg-emerald-950/20 border border-emerald-800/40 p-5 rounded-2xl text-center space-y-2">
                <span className="text-3xl">✨</span>
                <p className="text-xs text-emerald-300 font-bold">مستويات المخزون ممتازة جداً</p>
                <p className="text-[11px] text-gray-400">لا توجد نواقص تحتاج إعادة طلب حالياً.</p>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[240px] overflow-y-auto pr-1">
                {outOfStockProducts.map((p) => (
                  <div key={p.id} className="bg-red-950/30 border border-red-800/60 p-3 rounded-xl text-xs flex justify-between items-center">
                    <span className="text-red-200 font-semibold">{p.name}</span>
                    <span className="bg-red-900/80 text-red-200 px-2.5 py-1 rounded-lg text-[10px] font-bold">نفذت</span>
                  </div>
                ))}
                {lowStockProducts.map((p) => (
                  <div key={p.id} className="bg-amber-950/30 border border-amber-800/60 p-3 rounded-xl text-xs flex justify-between items-center">
                    <span className="text-amber-200 font-semibold">{p.name}</span>
                    <span className="bg-amber-900/80 text-amber-200 px-2.5 py-1 rounded-lg text-[10px] font-bold">متبقي {p.quantity}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-gray-800/80 pt-4 mt-6 text-xs text-gray-400 space-y-2 bg-gray-950/40 p-4 rounded-xl border">
            <div className="flex justify-between">
              <span>الموردين النشطين:</span>
              <span className="text-white font-bold">{suppliers.length}</span>
            </div>
            <div className="flex justify-between">
              <span>إجمالي الأصناف المسجلة:</span>
              <span className="text-white font-bold">{products.length}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}