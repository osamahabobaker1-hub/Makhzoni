// components/POSView.tsx
"use client";

import { useState } from "react";
import { Product } from "@/types";
import { supabase } from "@/lib/supabase";

type POSViewProps = {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  addLog: (action: string, details: string, type: "sale" | "inventory" | "system") => void;
};

export default function POSView({ products = [], setProducts, addLog }: POSViewProps) {
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const [completedInvoice, setCompletedInvoice] = useState<{
    id: string | number;
    items: { product: Product; qty: number }[];
    total: number;
    date: string;
  } | null>(null);

  const addToCart = (product: Product) => {
    if (Number(product.quantity) <= 0) {
      alert("المنتج نفذ من المخزون!");
      return;
    }
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        if (existing.qty >= Number(product.quantity)) {
          alert("عذراً، لقد وصلت للكمية المتاحة بالكامل في المخزن!");
          return prev;
        }
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    setIsProcessing(true);
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        alert("يرجى تسجيل الدخول مرة أخرى");
        return;
      }

      let totalSalesAmount = 0;
      let totalProfitAmount = 0;

      for (const item of cart) {
        const newQty = Math.max(0, Number(item.product.quantity) - item.qty);
        const itemPrice = Number(item.product.price) || 0;
        const itemCost = Number(item.product.cost_price) || 0;

        totalSalesAmount += itemPrice * item.qty;
        totalProfitAmount += (itemPrice - itemCost) * item.qty;

        await supabase
          .from("products")
          .update({ quantity: newQty })
          .eq("id", item.product.id)
          .eq("user_id", user.id);
      }

      const salesPayload = {
        total_amount: totalSalesAmount,
        total_profit: totalProfitAmount,
        items: cart.map((c) => ({
          id: c.product.id,
          name: c.product.name,
          price: c.product.price,
          qty: c.qty,
        })),
        seller_role: "ADMIN",
        user_id: user.id,
      };

      const { data: salesData, error: salesError } = await supabase
        .from("sales")
        .insert([salesPayload])
        .select();

      if (salesError) {
        console.error("خطأ في حفظ المبيعات:", salesError);
        alert("فشل حفظ عملية البيع في قاعدة البيانات");
        return;
      }

      await addLog(
        "عملية بيع حقيقية",
        `تم تسجيل فاتورة بقيمة ${totalSalesAmount} ر.س وأرباح ${totalProfitAmount} ر.س`,
        "sale"
      );

      const invoiceId = salesData && salesData[0] ? salesData[0].id : Date.now();
      setCompletedInvoice({
        id: invoiceId,
        items: [...cart],
        total: totalSalesAmount,
        date: new Date().toLocaleString("ar-SA"),
      });

      setCart([]);
      setProducts((prev) =>
        prev.map((p) => {
          const cartItem = cart.find((c) => c.product.id === p.id);
          return cartItem
            ? { ...p, quantity: Math.max(0, Number(p.quantity) - cartItem.qty) }
            : p;
        })
      );
    } catch (err) {
      console.error("خطأ أثناء البيع:", err);
      alert("حدث خطأ أثناء معالجة عملية البيع");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 font-sans relative text-white max-w-7xl mx-auto px-2 sm:px-0">
      {/* تنسيقات الطباعة الخفية (تطبق فقط وقت window.print) */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-receipt, #printable-receipt * {
            visibility: visible;
          }
          #printable-receipt {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 10px;
            background: white !important;
            color: black !important;
            box-shadow: none !important;
            border: none !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* قائمة المنتجات المتاحة للبيع */}
      <div 
        style={{ backgroundColor: "#2f3133" }} 
        className="lg:col-span-2 dark:bg-gray-900 border border-white/20 p-4 sm:p-6 rounded-2xl shadow-2xl glow-btn"
      >
        <h3 className="text-sm font-bold text-white mb-5 flex items-center gap-2">
          <span>🛒</span> المنتجات المتاحة للبيع السريع
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
          {products.map((p) => (
            <button
              key={p.id}
              onClick={() => addToCart(p)}
              disabled={Number(p.quantity) <= 0 || isProcessing}
              style={{ backgroundColor: "#2f3133" }}
              className="dark:bg-gray-900 border border-white/20 p-0 rounded-2xl text-right hover:border-purple-500 transition flex flex-col overflow-hidden disabled:opacity-60 disabled:cursor-not-allowed shadow-md hover:shadow-purple-950/40 group"
            >
              <div className="relative w-full h-24 sm:h-28 bg-[#252729] flex items-center justify-center overflow-hidden border-b border-white/15">
                {p.image_url ? (
                  <img
                    src={p.image_url}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-1.5 text-gray-400">
                    <span className="text-3xl">🖼️</span>
                    <span className="text-[9px]">بلا صورة</span>
                  </div>
                )}
              </div>

              <div className="p-3 sm:p-3.5 flex flex-col justify-between flex-1 w-full">
                <div>
                  <p className="font-bold text-white text-xs leading-snug line-clamp-2">{p.name}</p>
                  <p className="text-yellow-400 text-xs mt-1.5 font-extrabold">{p.price} ر.س</p>
                </div>
                <div className="flex justify-between items-center mt-3 border-t border-white/10 pt-2">
                  <span className="text-[10px] text-gray-300">المتوفر:</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${Number(p.quantity) <= 3 ? "bg-red-950 text-red-300 border border-red-700" : "bg-emerald-950 text-emerald-300 border border-emerald-700"}`}>
                    {p.quantity}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* سلة المشتريات (الفاتورة) */}
      <div 
        style={{ backgroundColor: "#2f3133" }} 
        className="dark:bg-gray-900 border border-white/20 p-4 sm:p-6 rounded-2xl shadow-2xl flex flex-col justify-between glow-btn"
      >
        <div>
          <h3 className="text-sm font-bold text-white mb-5 flex items-center gap-2">
            <span>🧾</span> الفاتورة الحالية
          </h3>
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 sm:py-12 text-gray-300 gap-2 border-2 border-dashed border-white/20 rounded-xl" style={{ backgroundColor: "#2f3133" }}>
              <span className="text-4xl">🛒</span>
              <p className="text-xs font-semibold">السلة فارغة، اختر منتجات لإضافتها</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[350px] sm:max-h-[400px] overflow-y-auto pr-1">
              {cart.map((item, idx) => (
                <div key={idx} style={{ backgroundColor: "#2f3133" }} className="flex justify-between items-center text-xs p-3 rounded-xl border border-white/20 shadow-inner">
                  <div className="flex items-center gap-2.5">
                    <span className="text-white font-bold line-clamp-1">{item.product.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-gray-200 text-[11px] font-medium">{Number(item.product.price) * item.qty} ر.س</span>
                    <span className="text-purple-300 font-bold bg-purple-950/80 border border-purple-500 px-2 py-0.5 rounded-md">×{item.qty}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-white/15 pt-5 mt-5">
          <div className="flex justify-between items-center text-xs mb-5">
            <span className="text-gray-200 font-bold">الإجمالي:</span>
            <span className="text-yellow-400 font-extrabold text-lg sm:text-xl">
              {cart.reduce((sum, item) => sum + Number(item.product.price) * item.qty, 0).toLocaleString()} ر.س
            </span>
          </div>
          <button
            onClick={handleCheckout}
            disabled={cart.length === 0 || isProcessing}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 transition rounded-xl py-3.5 text-xs font-bold text-white shadow-lg shadow-purple-600/40 flex items-center justify-center gap-2"
          >
            {isProcessing ? "جاري تسجيل البيع..." : "✅ إتمام الدفع وتسجيل البيع"}
          </button>
        </div>
      </div>

      {/* 🖨️ نافذة طباعة الفاتورة المنبثقة المحسّنة للطباعة */}
      {completedInvoice && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div id="printable-receipt" className="bg-white text-black p-6 rounded-2xl w-full max-w-sm shadow-2xl space-y-4">
            <div className="text-center border-b pb-3">
              <h2 className="text-xl font-bold">متجر مخزوني</h2>
              <p className="text-xs text-gray-500 mt-1">فاتورة مبيعات مبسطة</p>
              <p className="text-[10px] text-gray-400 mt-0.5">رقم الفاتورة: #{completedInvoice.id}</p>
              <p className="text-[10px] text-gray-400">{completedInvoice.date}</p>
            </div>

            <div className="space-y-2 text-xs divide-y">
              {completedInvoice.items.map((item, index) => (
                <div key={index} className="flex justify-between pt-2">
                  <div>
                    <p className="font-semibold">{item.product.name}</p>
                    <p className="text-[10px] text-gray-500">{item.product.price} ر.س × {item.qty}</p>
                  </div>
                  <span className="font-bold">{Number(item.product.price) * item.qty} ر.س</span>
                </div>
              ))}
            </div>

            <div className="border-t pt-3 flex justify-between items-center text-sm font-bold">
              <span>المبلغ الإجمالي:</span>
              <span className="text-purple-700 text-lg">{completedInvoice.total} ر.س</span>
            </div>

            <div className="flex gap-2 pt-2 no-print">
              <button
                onClick={() => window.print()}
                className="flex-1 bg-purple-600 text-white py-2 rounded-xl text-xs font-bold hover:bg-purple-700 transition"
              >
                🖨️ طباعة الفاتورة
              </button>
              <button
                onClick={() => setCompletedInvoice(null)}
                className="bg-gray-200 text-gray-800 px-4 py-2 rounded-xl text-xs font-semibold hover:bg-gray-300 transition"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}