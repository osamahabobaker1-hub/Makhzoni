// components/CustomersView.tsx
"use client";

import { useState } from "react";
import { Customer } from "@/types";

export default function CustomersView() {
  const [customers, setCustomers] = useState<Customer[]>([]);

  return (
    <div 
      style={{ backgroundColor: "#2f3133" }} 
      className="dark:bg-gray-900 border border-white/25 rounded-2xl p-4 sm:p-6 shadow-2xl glow-btn font-sans text-white max-w-7xl mx-auto"
    >
      <h2 className="text-sm font-bold text-white mb-5 flex items-center gap-2">👥 سجل العملاء (CRM)</h2>
      
      {/* حاوية الجدول متجاوبة مع التمرير الأفقي للشاشات الصغيرة */}
      <div className="overflow-x-auto rounded-xl border border-white/15" style={{ backgroundColor: "#2f3133" }}>
        <table className="w-full text-xs text-right min-w-[450px]">
          <thead>
            <tr className="text-gray-200 border-b border-white/15 bg-[#252729] font-bold">
              <th className="px-4 py-3.5">اسم العميل</th>
              <th className="px-4 py-3.5">رقم الجوال</th>
              <th className="px-4 py-3.5">إجمالي المشتريات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 font-medium">
            {customers.length === 0 ? (
              <tr>
                <td colSpan={3} className="text-gray-300 p-8 text-center text-xs font-bold">
                  لا يوجد عملاء مسجلين حالياً.
                </td>
              </tr>
            ) : (
              customers.map((c) => (
                <tr key={c.id} className="hover:bg-black/20 transition">
                  <td className="px-4 py-3 font-bold text-white">{c.name}</td>
                  <td className="px-4 py-3 text-gray-200">{c.phone}</td>
                  <td className="px-4 py-3 text-emerald-400 font-extrabold">{c.total_spent} ر.س</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}