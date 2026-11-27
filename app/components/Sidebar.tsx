"use client";

import { useEffect, useState } from "react";
import { TabType, UserRole, Product } from "@/types";
import * as XLSX from "xlsx";

type SidebarProps = {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  productsCount: number;
  suppliersCount: number;
  userRole: UserRole;
  products?: Product[];
  onExportExcel?: () => void;
  onExportPDF?: () => void;
  onLogout: () => void;
};

export default function Sidebar({
  activeTab,
  setActiveTab,
  productsCount,
  suppliersCount,
  userRole,
  products = [],
  onExportExcel,
  onExportPDF,
  onLogout,
}: SidebarProps) {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    } else {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  // دالة التصدير الحقيقية لملف Excel
  const handleExportExcel = () => {
    if (onExportExcel) {
      onExportExcel();
    }

    if (!products || products.length === 0) {
      alert("لا توجد بيانات منتجات للتصدير حالياً");
      return;
    }

    // تجهيز بيانات المنتجات في جدول منظم
    const excelData = products.map((p, index) => ({
      "م": index + 1,
      "اسم المنتج": p.name,
      "سعر البيع (ر.س)": p.price,
      "تكلفة الشراء (ر.س)": p.cost_price || 0,
      "الكمية المتاحة": p.quantity,
      "التصنيف": p.category || "عام",
      "المقاس": p.size || "—",
      "اللون": p.color || "—",
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "تقرير المخزون");

    // تنزيل الملف فوراً
    XLSX.writeFile(workbook, `Inventory_Report_${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  // دالة التصدير الحقيقية لملف PDF عبر نافذة التقرير والطباعة
  const handleExportPDF = () => {
    if (onExportPDF) {
      onExportPDF();
    }
    window.print();
  };

  const menuItems = [
    { id: "dashboard" as TabType, label: "نظرة عامة", icon: "📊", adminOnly: false },
    { id: "pos" as TabType, label: "نقطة البيع (POS)", icon: "🛒", adminOnly: false },
    { id: "products" as TabType, label: `المنتجات (${productsCount})`, icon: "📦", adminOnly: false },
    { id: "suppliers" as TabType, label: `الموردين (${suppliersCount})`, icon: "🚚", adminOnly: false },
    { id: "reports" as TabType, label: "التقارير والتحليلات", icon: "📈", adminOnly: true },
    { id: "customers" as TabType, label: "إدارة العملاء", icon: "👥", adminOnly: true },
    { id: "audit-log" as TabType, label: "سجل الحركات", icon: "📜", adminOnly: true },
  ];

  return (
    <aside 
      style={{ backgroundColor: isDark ? undefined : "#2f3133" }}
      className="w-64 dark:bg-[#07070a] border-r border-black/20 dark:border-gray-800 p-6 flex flex-col justify-between h-full min-h-screen select-none transition-colors duration-300 text-white overflow-y-auto"
    >
      <div>
        {/* الشعار + زر التبديل */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2 text-white">
              <span className="bg-purple-600 w-3 h-3 rounded-full inline-block"></span>
              مخزوني
            </h1>
            <p className="text-[10px] text-gray-300 mt-0.5">نظام إدارة المخزون المتقدم</p>
          </div>

          <button
            onClick={toggleTheme}
            title={isDark ? "تفعيل الوضع النهاري" : "تفعيل الوضع الليلي"}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-[#2f3133] text-white hover:bg-black/40 border border-white/20 transition shadow-sm text-sm"
          >
            {isDark ? "☀️" : "🌙"}
          </button>
        </div>

        {/* أزرار التنقل */}
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            if (item.adminOnly && userRole !== "ADMIN") return null;
            
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{ backgroundColor: !isActive ? "#2f3133" : undefined }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition text-white border ${
                  isActive
                    ? "bg-purple-600 border-purple-500 shadow-md shadow-purple-600/30"
                    : "border-white/20 hover:bg-black/30"
                }`}
              >
                <span>{item.icon}</span> {item.label}
              </button>
            );
          })}
        </nav>

        {/* أزرار التصدير */}
        <div className="mt-8 space-y-2 border-t border-white/10 pt-4">
          <button 
            style={{ backgroundColor: "#2f3133" }} 
            onClick={handleExportExcel} 
            className="w-full text-right px-4 py-2.5 rounded-xl text-xs font-bold text-emerald-400 border border-emerald-500/40 hover:bg-black/30 transition shadow-sm flex items-center justify-between"
          >
            <span>📊 تصدير Excel</span>
            <span className="text-[10px] bg-emerald-950/60 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-700">Excel</span>
          </button>
          <button 
            style={{ backgroundColor: "#2f3133" }} 
            onClick={handleExportPDF} 
            className="w-full text-right px-4 py-2.5 rounded-xl text-xs font-bold text-rose-400 border border-rose-500/40 hover:bg-black/30 transition shadow-sm flex items-center justify-between"
          >
            <span>📄 تصدير PDF</span>
            <span className="text-[10px] bg-rose-950/60 text-rose-300 px-1.5 py-0.5 rounded border border-rose-700">PDF</span>
          </button>
        </div>
      </div>

      {/* تسجيل الخروج */}
      <div className="border-t border-white/10 pt-4 space-y-3 mt-6">
        <div className="flex justify-between items-center text-xs text-gray-300 px-1">
          <span>الدور:</span>
          <span className="font-bold text-purple-400 uppercase">{userRole}</span>
        </div>
        <button 
          style={{ backgroundColor: "#2f3133" }} 
          onClick={onLogout} 
          className="w-full text-center px-4 py-2.5 rounded-xl text-xs font-bold text-red-400 border border-red-500/40 hover:bg-black/30 transition shadow-sm"
        >
          تسجيل الخروج
        </button>
      </div>
    </aside>
  );
}