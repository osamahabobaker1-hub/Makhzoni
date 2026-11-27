"use client";

import Barcode from "react-barcode";
import { Product, Supplier, UserRole } from "@/types";

type ProductsViewProps = {
  products: Product[];
  suppliers: Supplier[];
  userRole: UserRole;
  search: string;
  setSearch: (s: string) => void;
  sortByPrice: boolean;
  setSortByPrice: (b: boolean) => void;
  
  name: string; setName: (s: string) => void;
  price: string; setPrice: (s: string) => void;
  costPrice: string; setCostPrice: (s: string) => void;
  category: string; setCategory: (s: string) => void;
  size: string; setSize: (s: string) => void;
  color: string; setColor: (s: string) => void;
  quantity: string; setQuantity: (s: string) => void;
  imageUrl: string; setImageUrl: (s: string) => void;
  supplierId: string; setSupplierId: (s: string) => void;
  
  editingId: number | string | null;
  onAddOrUpdate: () => void;
  onCancelEdit: () => void;
  onEditProduct: (p: Product) => void;
  onDeleteProduct: (id: number | string) => void;
  onGeneratePO: (p: Product) => void;
  loading: boolean;
};

export default function ProductsView({
  products = [],
  suppliers = [],
  userRole,
  search,
  setSearch,
  sortByPrice,
  setSortByPrice,
  name, setName,
  price, setPrice,
  costPrice, setCostPrice,
  category, setCategory,
  size, setSize,
  color, setColor,
  quantity, setQuantity,
  imageUrl, setImageUrl,
  supplierId, setSupplierId,
  editingId,
  onAddOrUpdate,
  onCancelEdit,
  onEditProduct,
  onDeleteProduct,
  onGeneratePO,
  loading,
}: ProductsViewProps) {

  const filtered = (products || []).filter((p) => {
    const searchLower = (search || "").toLowerCase();
    const productName = (p?.name || "").toLowerCase();
    const productCategory = (p?.category || "").toLowerCase();
    return productName.includes(searchLower) || productCategory.includes(searchLower);
  });

  const getABCClass = (product: Product) => {
    const maxQty = Math.max(...products.map((p) => Number(p.quantity) || 0), 1);
    const ratio = (Number(product.quantity) || 0) / maxQty;
    if (ratio >= 0.7) return { label: "A", color: "bg-emerald-950 text-emerald-300 border border-emerald-600 shadow-sm" };
    if (ratio >= 0.3) return { label: "B", color: "bg-yellow-950 text-yellow-300 border border-yellow-600 shadow-sm" };
    return { label: "C", color: "bg-red-950 text-red-300 border border-red-600 shadow-sm" };
  };

  return (
    <div className="space-y-6 font-sans text-white max-w-7xl mx-auto px-2 sm:px-0">
      
      {/* نموذج الإضافة أو التعديل */}
      <div 
        style={{ backgroundColor: "#2f3133" }} 
        className="dark:bg-gray-900 border border-white/20 rounded-2xl p-4 sm:p-6 max-w-4xl mx-auto shadow-2xl glow-btn"
      >
        <h2 className="text-sm font-bold mb-4 text-white flex items-center gap-2">
          {editingId !== null ? "✏️ تعديل بيانات المنتج والتكلفة" : "➕ إضافة منتج جديد إلى المخزون"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <input
            type="text"
            style={{ backgroundColor: "#2f3133" }}
            className="border border-white/25 rounded-xl p-3 text-xs outline-none focus:border-purple-500 text-white font-medium placeholder-gray-300 shadow-inner"
            placeholder="اسم المنتج"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            style={{ backgroundColor: "#2f3133" }}
            className="border border-white/25 rounded-xl p-3 text-xs outline-none focus:border-purple-500 text-white font-medium placeholder-gray-300 shadow-inner"
            placeholder="سعر البيع (ريال)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
            type="number"
            style={{ backgroundColor: "#2f3133" }}
            className="border border-emerald-500/70 rounded-xl p-3 text-xs outline-none focus:border-emerald-500 text-emerald-300 font-bold placeholder-emerald-600 shadow-inner"
            placeholder="سعر التكلفة (ريال)"
            value={costPrice}
            onChange={(e) => setCostPrice(e.target.value)}
          />
          <input
            type="text"
            style={{ backgroundColor: "#2f3133" }}
            className="border border-white/25 rounded-xl p-3 text-xs outline-none focus:border-purple-500 text-white font-medium placeholder-gray-300 shadow-inner"
            placeholder="التصنيف"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <input
            type="text"
            style={{ backgroundColor: "#2f3133" }}
            className="border border-white/25 rounded-xl p-3 text-xs outline-none focus:border-purple-500 text-white font-medium placeholder-gray-300 shadow-inner"
            placeholder="المقاس"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          />
          <input
            type="text"
            style={{ backgroundColor: "#2f3133" }}
            className="border border-white/25 rounded-xl p-3 text-xs outline-none focus:border-purple-500 text-white font-medium placeholder-gray-300 shadow-inner"
            placeholder="اللون"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
          <input
            type="number"
            style={{ backgroundColor: "#2f3133" }}
            className="border border-white/25 rounded-xl p-3 text-xs outline-none focus:border-purple-500 text-white font-medium placeholder-gray-300 shadow-inner"
            placeholder="الكمية"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          <select
            style={{ backgroundColor: "#2f3133" }}
            className="border border-white/25 rounded-xl p-3 text-xs text-white outline-none font-semibold shadow-inner"
            value={supplierId}
            onChange={(e) => setSupplierId(e.target.value)}
          >
            <option value="" className="bg-[#2f3133]">اختر المورد المعتمد...</option>
            {suppliers?.map((s) => (
              <option key={s.id} value={s.id} className="bg-[#2f3133]">
                {s.company_name || s.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            style={{ backgroundColor: "#2f3133" }}
            className="col-span-1 sm:col-span-2 md:col-span-4 border border-white/25 rounded-xl p-3 text-xs outline-none focus:border-purple-500 text-white font-medium placeholder-gray-300 shadow-inner"
            placeholder="🖼️ رابط الصورة (URL)..."
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <button
            onClick={onAddOrUpdate}
            className="flex-1 bg-purple-600 hover:bg-purple-700 transition rounded-xl py-3 text-xs font-bold text-white shadow-lg shadow-purple-600/40"
          >
            {editingId !== null ? "حفظ التعديلات" : "إضافة للمخزون"}
          </button>
          {editingId !== null && (
            <button
              style={{ backgroundColor: "#2f3133" }}
              onClick={onCancelEdit}
              className="hover:bg-black/40 transition rounded-xl px-5 py-3 text-xs font-bold text-white border border-white/25 shadow-md"
            >
              إلغاء
            </button>
          )}
        </div>
      </div>

      {/* جدول عرض المنتجات */}
      <div 
        style={{ backgroundColor: "#2f3133" }} 
        className="dark:bg-gray-900 border border-white/20 rounded-2xl overflow-hidden shadow-2xl glow-btn"
      >
        <div className="p-4 border-b border-white/15 flex flex-col sm:flex-row gap-3 justify-between items-center bg-[#252729]">
          <input
            style={{ backgroundColor: "#2f3133" }}
            className="w-full sm:w-80 border border-white/25 rounded-xl p-2.5 text-xs outline-none text-white font-medium placeholder-gray-300 shadow-inner"
            placeholder="🔍 ابحث عن منتج، صنف..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            onClick={() => setSortByPrice(!sortByPrice)}
            style={{ backgroundColor: sortByPrice ? undefined : "#2f3133" }}
            className={`w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold transition border border-white/25 shadow-md ${
              sortByPrice 
                ? "bg-purple-600 border-purple-600 text-white shadow-purple-600/40" 
                : "text-white hover:bg-black/30"
            }`}
          >
            {sortByPrice ? "✓ مرتب بالسعر" : "ترتيب بالسعر"}
          </button>
        </div>

        {loading ? (
          <p className="text-gray-300 p-6 text-center text-xs font-bold">جاري تحميل البيانات...</p>
        ) : filtered.length === 0 ? (
          <p className="text-gray-300 p-6 text-center text-xs font-bold">لا توجد منتجات مطابقة.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-right min-w-[750px]">
              <thead>
                <tr className="text-gray-200 border-b border-white/15 bg-[#252729] font-bold">
                  <th className="px-4 py-3.5">الصورة</th>
                  <th className="px-4 py-3.5">المنتج</th>
                  <th className="px-4 py-3.5">سعر البيع</th>
                  <th className="px-4 py-3.5">التكلفة</th>
                  <th className="px-4 py-3.5">المورد</th>
                  <th className="px-4 py-3.5">الكمية</th>
                  <th className="px-4 py-3.5">ABC</th>
                  <th className="px-4 py-3.5">الباركود</th>
                  <th className="px-4 py-3.5 text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 font-medium">
                {filtered.map((p) => {
                  const sup = suppliers.find((s) => String(s.id) === String(p.supplier_id));
                  return (
                    <tr key={p.id} className="hover:bg-black/20 transition">
                      <td className="px-4 py-3">
                        {p.image_url ? (
                          <img src={p.image_url} alt={p.name} className="w-10 h-10 object-cover rounded-lg border border-white/30 shadow-sm" />
                        ) : (
                          <div style={{ backgroundColor: "#2f3133" }} className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-300 text-[10px] border border-white/20">بلا صورة</div>
                        )}
                      </td>
                      <td className="px-4 py-3 font-bold text-white">{p.name}</td>
                      <td className="px-4 py-3 text-yellow-400 font-extrabold">{p.price} ر.س</td>
                      <td className="px-4 py-3 text-gray-200">{p.cost_price || 0} ر.س</td>
                      <td className="px-4 py-3 text-purple-300 font-bold">{sup?.company_name || sup?.name || "—"}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2.5 py-1 rounded-md font-bold ${Number(p.quantity) <= 3 ? "bg-red-950 text-red-300 border border-red-700 shadow-sm" : "bg-emerald-950 text-emerald-300 border border-emerald-700 shadow-sm"}`}>
                          {p.quantity || 0}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getABCClass(p).color}`}>
                          {getABCClass(p).label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Barcode value={String(p.id)} width={0.8} height={20} fontSize={8} background="transparent" lineColor="#ffffff" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2 justify-center">
                          {(userRole === "ADMIN" || userRole === "CASHIER") && (
                            <button onClick={() => onEditProduct(p)} className="bg-purple-950/80 border border-purple-500 text-purple-200 px-2.5 py-1 rounded-lg font-bold hover:bg-purple-900 transition shadow-sm">تعديل</button>
                          )}
                          <button onClick={() => onGeneratePO(p)} className="bg-blue-950/80 border border-blue-500 text-blue-200 px-2.5 py-1 rounded-lg font-bold hover:bg-blue-900 transition shadow-sm">PO</button>
                          {userRole === "ADMIN" && (
                            <button onClick={() => onDeleteProduct(p.id)} className="bg-red-950/80 border border-red-500 text-red-200 px-2.5 py-1 rounded-lg font-bold hover:bg-red-900 transition shadow-sm">حذف</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}