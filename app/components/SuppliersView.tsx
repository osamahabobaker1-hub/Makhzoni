// components/SuppliersView.tsx
"use client";

import { useState } from "react";
import { Supplier } from "@/types";

type SuppliersViewProps = {
  suppliers: Supplier[];
  setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
};

export default function SuppliersView({ suppliers, setSuppliers }: SuppliersViewProps) {
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [productType, setProductType] = useState("");

  const addSupplier = () => {
    if (!name || !phone) {
      alert("الرجاء إدخال اسم المورد ورقم الهاتف على الأقل");
      return;
    }

    const newSupplier: Supplier = {
      id: Date.now(),
      name,
      company_name: companyName || name,
      phone,
      product: productType,
    };

    setSuppliers((prev) => [...prev, newSupplier]);
    setName("");
    setCompanyName("");
    setPhone("");
    setProductType("");
  };

  return (
    <div className="space-y-6 font-sans text-white max-w-7xl mx-auto px-2 sm:px-0">
      {/* نموذج إضافة مورد */}
      <div 
        style={{ backgroundColor: "#2f3133" }} 
        className="dark:bg-gray-900 border border-white/20 p-4 sm:p-6 rounded-2xl shadow-2xl glow-btn max-w-3xl mx-auto"
      >
        <h2 className="text-sm font-bold mb-4 text-white flex items-center gap-2">🚚 إضافة مورد جديد</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            style={{ backgroundColor: "#2f3133" }}
            className="border border-white/25 rounded-xl p-3 text-xs outline-none focus:border-purple-500 text-white font-medium placeholder-gray-300 shadow-inner"
            placeholder="اسم المسؤول"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            style={{ backgroundColor: "#2f3133" }}
            className="border border-white/25 rounded-xl p-3 text-xs outline-none focus:border-purple-500 text-white font-medium placeholder-gray-300 shadow-inner"
            placeholder="اسم الشركة / المؤسسة"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
          <input
            type="text"
            style={{ backgroundColor: "#2f3133" }}
            className="border border-white/25 rounded-xl p-3 text-xs outline-none focus:border-purple-500 text-white font-medium placeholder-gray-300 shadow-inner"
            placeholder="رقم الهاتف"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <input
            type="text"
            style={{ backgroundColor: "#2f3133" }}
            className="border border-white/25 rounded-xl p-3 text-xs outline-none focus:border-purple-500 text-white font-medium placeholder-gray-300 shadow-inner"
            placeholder="نوع المنتجات الموردة"
            value={productType}
            onChange={(e) => setProductType(e.target.value)}
          />
        </div>
        <button
          onClick={addSupplier}
          className="mt-4 w-full bg-purple-600 hover:bg-purple-700 transition rounded-xl py-3 text-xs font-bold text-white shadow-lg shadow-purple-600/40"
        >
          حفظ المورد
        </button>
      </div>

      {/* جدول عرض الموردين */}
      <div 
        style={{ backgroundColor: "#2f3133" }} 
        className="dark:bg-gray-900 border border-white/20 rounded-2xl overflow-hidden shadow-2xl glow-btn"
      >
        <div className="p-4 border-b border-white/15 bg-[#252729]">
          <h3 className="text-xs font-bold text-white">قائمة الموردين المعتمدين</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-right min-w-[500px]">
            <thead>
              <tr className="text-gray-200 border-b border-white/15 bg-[#252729] font-bold">
                <th className="px-4 py-3.5">اسم المسؤول</th>
                <th className="px-4 py-3.5">الشركة</th>
                <th className="px-4 py-3.5">رقم الهاتف</th>
                <th className="px-4 py-3.5">نوع المنتجات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 font-medium">
              {suppliers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-gray-300 p-6 text-center text-xs font-bold">
                    لا يوجد موردين مضافين حالياً.
                  </td>
                </tr>
              ) : (
                suppliers.map((s) => (
                  <tr key={s.id} className="hover:bg-black/20 transition">
                    <td className="px-4 py-3 font-bold text-white">{s.name}</td>
                    <td className="px-4 py-3 text-purple-300 font-bold">{s.company_name || "—"}</td>
                    <td className="px-4 py-3 text-gray-200">{s.phone}</td>
                    <td className="px-4 py-3 text-gray-300">{s.product || "عام"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}