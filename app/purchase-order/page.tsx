"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { supabase } from "@/lib/supabase";

function OrderDetails() {
  const searchParams = useSearchParams();
  const productId = searchParams.get("productId");

  const [product, setProduct] = useState<any>(null);
  const [supplier, setSupplier] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      if (!productId) return;
      
      // جلب بيانات المنتج
      const { data: prodData } = await supabase
        .from("products")
        .select("*")
        .eq("id", productId)
        .single();

      if (prodData) {
        setProduct(prodData);
        
        // جلب بيانات المورد المرتبط
        if (prodData.supplier_id) {
          const { data: supData } = await supabase
            .from("suppliers")
            .select("*")
            .eq("id", prodData.supplier_id)
            .single();
          if (supData) setSupplier(supData);
        }
      }
      setLoading(false);
    }
    fetchData();
  }, [productId]);

  if (loading) return <div className="p-10 text-center text-gray-400">جاري تجهيز أمر الشراء...</div>;
  if (!product) return <div className="p-10 text-center text-red-400">المنتج غير موجود.</div>;

  return (
    <div className="min-h-screen bg-white text-gray-900 p-8 flex flex-col items-center">
      <div className="max-w-2xl w-full bg-white border border-gray-300 shadow-lg rounded-2xl p-8 space-y-6">
        
        {/* ترويسة الفاتورة أو أمر الشراء */}
        <div className="flex justify-between items-border border-b pb-6">
          <div>
            <h1 className="text-2xl font-black">📄 أمر شراء رسمى (PO)</h1>
            <p className="text-xs text-gray-500 mt-1">نظام إدارة المخزون - مخزوني</p>
          </div>
          <div className="text-left text-xs text-gray-500">
            <p>التاريخ: {new Date().toLocaleDateString("ar-SA")}</p>
            <p>رقم الطلب: PO-{product.id}-{Date.now().toString().slice(-4)}</p>
          </div>
        </div>

        {/* بيانات المورد */}
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
          <h2 className="text-sm font-bold text-gray-700 mb-2">🏬 بيانات المورد:</h2>
          {supplier ? (
            <div className="text-xs space-y-1 text-gray-600">
              <p><strong>اسم الشركة:</strong> {supplier.company_name}</p>
              <p><strong>المسؤول:</strong> {supplier.name}</p>
              <p><strong>الهاتف:</strong> {supplier.phone || "—"}</p>
              <p><strong>البريد:</strong> {supplier.email || "—"}</p>
            </div>
          ) : (
            <p className="text-xs text-red-500">تحذير: هذا المنتج غير مرتبط بمورد معتمد.</p>
          )}
        </div>

        {/* جدول تفاصيل المنتج المطلوب */}
        <div>
          <h2 className="text-sm font-bold text-gray-700 mb-3">📦 تفاصيل الاصناف المطلوبة:</h2>
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-300">
                <th className="p-3 text-right">المنتج</th>
                <th className="p-3 text-right">التصنيف</th>
                <th className="p-3 text-right">المقاس / اللون</th>
                <th className="p-3 text-right">سعر التكلفة</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-200">
                <td className="p-3 font-bold">{product.name}</td>
                <td className="p-3">{product.category}</td>
                <td className="p-3">{product.size || "—"} / {product.color || "—"}</td>
                <td className="p-3 text-purple-600 font-bold">{product.cost_price || 0} ر.س</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ملاحظات وتوقيع */}
        <div className="pt-6 border-t border-gray-200 flex justify-between items-center text-xs text-gray-500">
          <p>يرجى تجهيز الطلبية في أقرب وقت ممكن.</p>
          <div className="text-center">
            <p className="mb-8">توقيع المعتمد:</p>
            <p className="font-bold text-gray-800">إدارة مخزوني</p>
          </div>
        </div>

        {/* زر الطباعة (يختفي تلقائياً عند الطباعة الفعلية) */}
        <div className="pt-4 text-center print:hidden">
          <button
            onClick={() => window.print()}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs px-6 py-3 rounded-xl transition shadow"
          >
            🖨️ طباعة أمر الشراء الآن
          </button>
        </div>

      </div>
    </div>
  );
}

export default function PurchaseOrderPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">جاري التحميل...</div>}>
      <OrderDetails />
    </Suspense>
  );
}