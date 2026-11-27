"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/app/components/Sidebar";
import DashboardOverview from "@/app/components/DashboardOverview";
import ProductsView from "@/app/components/ProductsView";
import POSView from "@/app/components/POSView";
import SuppliersView from "@/app/components/SuppliersView";
import ReportsView from "@/app/components/ReportsView";
import CustomersView from "@/app/components/CustomersView";
import AuditLogView from "@/app/components/AuditLogView";
import { Product, Supplier, SalesRecord, LogEntry, TabType, UserRole } from "@/types";
import { supabase } from "@/lib/supabase";

export default function Dashboard() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const [userRole, setUserRole] = useState<UserRole>("ADMIN");
  const [currentUser, setCurrentUser] = useState<any>(null);

  const [products, setProducts] = useState<Product[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [sales, setSales] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // حالة للتحكم بفتح وإغلاق القائمة الجانبية في الجوال
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // حالة لتتبع الوضع الحالي (نهاري أو ليلي) لتحديث لون الخلفية الجذرية بدقة
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  useEffect(() => {
    const checkTheme = () => {
      const isDark = document.documentElement.classList.contains("dark");
      setIsDarkMode(isDark);
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const [salesHistory, setSalesHistory] = useState<SalesRecord[]>([
    { day: "السبت", sales: 1200, profit: 400 },
    { day: "الأحد", sales: 2100, profit: 750 },
    { day: "الإثنين", sales: 1800, profit: 600 },
    { day: "الثلاثاء", sales: 2500, profit: 900 },
    { day: "الأربعاء", sales: 3000, profit: 1100 },
    { day: "الخميس", sales: 2800, profit: 950 },
    { day: "الجمعة", sales: 3500, profit: 1300 },
  ]);

  const totalRevenue = sales.reduce((sum, s) => sum + (Number(s.total_amount) || 0), 0);
  const totalProfit = sales.reduce((sum, s) => sum + (Number(s.total_profit) || 0), 0);

  const [search, setSearch] = useState<string>("");
  const [sortByPrice, setSortByPrice] = useState<boolean>(false);
  const [productName, setProductName] = useState<string>("");
  const [productPrice, setProductPrice] = useState<string>("");
  const [productCostPrice, setProductCostPrice] = useState<string>("");
  const [productCategory, setProductCategory] = useState<string>("");
  const [productSize, setProductSize] = useState<string>("");
  const [productColor, setProductColor] = useState<string>("");
  const [productQuantity, setProductQuantity] = useState<string>("");
  const [productImageUrl, setProductImageUrl] = useState<string>("");
  const [productSupplierId, setProductSupplierId] = useState<string>("");
  const [editingProductId, setEditingProductId] = useState<number | string | null>(null);

  const [logs, setLogs] = useState<LogEntry[]>([]);

  useEffect(() => {
    fetchDataFromSupabase();
  }, []);

  const fetchDataFromSupabase = async () => {
    setLoading(true);
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        window.location.href = "/login";
        return;
      }
      setCurrentUser(user);

      const { data: prodData } = await supabase.from("products").select("*").eq("user_id", user.id);
      if (prodData) setProducts(prodData);

      const { data: supData } = await supabase.from("suppliers").select("*").eq("user_id", user.id);
      if (supData) setSuppliers(supData);

      const { data: salesData } = await supabase.from("sales").select("*").eq("user_id", user.id);
      if (salesData) setSales(salesData);

      const { data: logData } = await supabase.from("audit_logs").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
      if (logData) {
        const formattedLogs: LogEntry[] = logData.map((l: any) => ({
          id: String(l.id),
          action: l.action,
          details: l.details,
          user: l.user_role,
          timestamp: new Date(l.created_at).toLocaleString("en-US"),
          type: l.log_type,
        }));
        setLogs(formattedLogs);
      }
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  const addLog = async (action: string, details: string, type: "sale" | "inventory" | "system") => {
    if (!currentUser) return;
    await supabase.from("audit_logs").insert([
      {
        action,
        details,
        user_role: userRole,
        log_type: type,
        user_id: currentUser.id,
      },
    ]);
    fetchDataFromSupabase();
  };

  const handleAddOrUpdateProduct = async () => {
    if (!productName || !productPrice) {
      alert("يرجى إدخال اسم المنتج وسعر البيع على الأقل");
      return;
    }

    if (!currentUser) return;

    const productPayload = {
      name: productName,
      price: Number(productPrice),
      cost_price: Number(productCostPrice) || 0,
      category: productCategory || "عام",
      size: productSize,
      color: productColor,
      quantity: Number(productQuantity) || 0,
      image_url: productImageUrl,
      supplier_id: productSupplierId ? Number(productSupplierId) : null,
      user_id: currentUser.id,
    };

    if (editingProductId !== null) {
      await supabase.from("products").update(productPayload).eq("id", editingProductId).eq("user_id", currentUser.id);
      addLog("تعديل منتج", `تم تحديث بيانات المنتج '${productName}'`, "inventory");
    } else {
      await supabase.from("products").insert([productPayload]);
      addLog("إضافة منتج", `تمت إضافة المنتج '${productName}' بنجاح`, "inventory");
    }

    resetProductForm();
    fetchDataFromSupabase();
  };

  const handleEditProduct = (product: Product) => {
    setEditingProductId(product.id);
    setProductName(product.name);
    setProductPrice(String(product.price));
    setProductCostPrice(String(product.cost_price || ""));
    setProductCategory(product.category || "");
    setProductSize(product.size || "");
    setProductColor(product.color || "");
    setProductQuantity(String(product.quantity || ""));
    setProductImageUrl(product.image_url || "");
    setProductSupplierId(String(product.supplier_id || ""));
  };

  const handleDeleteProduct = async (id: number | string) => {
    const targetProduct = products.find((p) => p.id === id);
    if (confirm(`هل أنت تأكد من حذف المنتج '${targetProduct?.name || ""}'؟`)) {
      if (!currentUser) return;
      await supabase.from("products").delete().eq("id", id).eq("user_id", currentUser.id);
      addLog("حذف منتج", `تم حذف المنتج '${targetProduct?.name || ""}'`, "inventory");
      fetchDataFromSupabase();
    }
  };

  const handleGeneratePO = (product: Product) => {
    alert(`تم إنشاء أمر شراء (Purchase Order) للمنتج: ${product.name}`);
    addLog("أمر شراء", `تم إنشاء أمر شراء للمنتج '${product.name}'`, "inventory");
  };

  const resetProductForm = () => {
    setEditingProductId(null);
    setProductName("");
    setProductPrice("");
    setProductCostPrice("");
    setProductCategory("");
    setProductSize("");
    setProductColor("");
    setProductQuantity("");
    setProductImageUrl("");
    setProductSupplierId("");
  };

  return (
    <div 
      style={{ backgroundColor: isDarkMode ? "#07070a" : "#aaacb0" }}
      className="flex flex-col md:flex-row text-white min-h-screen font-sans transition-colors duration-300 relative overflow-x-hidden"
    >
      {/* شريط علوي خاص بالجوال لفتح القائمة */}
      <div className="md:hidden flex items-center justify-between p-4 bg-[#2f3133] border-b border-white/10 sticky top-0 z-50">
        <h1 className="font-bold text-lg flex items-center gap-2">
          <span className="bg-purple-500 w-2.5 h-2.5 rounded-full inline-block"></span>
          مخزوني
        </h1>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 bg-black/40 rounded-xl text-sm font-bold border border-white/10"
        >
          {isMobileMenuOpen ? "✕ إغلاق" : "☰ القائمة"}
        </button>
      </div>

      {/* خلفية معتمة عند فتح القائمة في الجوال */}
      {isMobileMenuOpen && (
        <div 
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
        />
      )}

      {/* القائمة الجانبية (Sidebar): مخفية في الجوال وتظهر كـ Drawer عند النقر، وثابتة في الشاشات الكبيرة */}
      <div className={`
        fixed md:relative inset-y-0 right-0 z-50 w-64 transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"}
      `}>
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setIsMobileMenuOpen(false); // إغلاق القائمة تلقائياً عند الضغط على أي تبويب في الجوال
          }}
          productsCount={products.length}
          suppliersCount={suppliers.length}
          userRole={userRole}
          products={products}
          onLogout={() => router.push("/login")}
        />
      </div>

      {/* المحتوى الرئيسي */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto w-full">
        {activeTab === "dashboard" && (
          <DashboardOverview
            products={products}
            suppliers={suppliers}
            sales={sales}
            totalRevenue={totalRevenue}
            totalProfit={totalProfit}
            salesHistory={salesHistory}
          />
        )}

        {activeTab === "products" && (
          <ProductsView
            products={products}
            suppliers={suppliers}
            userRole={userRole}
            search={search}
            setSearch={setSearch}
            sortByPrice={sortByPrice}
            setSortByPrice={setSortByPrice}
            name={productName}
            setName={setProductName}
            price={productPrice}
            setPrice={setProductPrice}
            costPrice={productCostPrice}
            setCostPrice={setProductCostPrice}
            category={productCategory}
            setCategory={setProductCategory}
            size={productSize}
            setSize={setProductSize}
            color={productColor}
            setColor={setProductColor}
            quantity={productQuantity}
            setQuantity={setProductQuantity}
            imageUrl={productImageUrl}
            setImageUrl={setProductImageUrl}
            supplierId={productSupplierId}
            setSupplierId={setProductSupplierId}
            editingId={editingProductId}
            onAddOrUpdate={handleAddOrUpdateProduct}
            onCancelEdit={resetProductForm}
            onEditProduct={handleEditProduct}
            onDeleteProduct={handleDeleteProduct}
            onGeneratePO={handleGeneratePO}
            loading={loading}
          />
        )}

        {activeTab === "pos" && (
          <POSView
            products={products}
            setProducts={setProducts}
            addLog={addLog}
          />
        )}

        {activeTab === "suppliers" && (
          <SuppliersView
            suppliers={suppliers}
            setSuppliers={setSuppliers}
          />
        )}

        {activeTab === "customers" && <CustomersView />}

        {userRole === "ADMIN" && activeTab === "reports" && (
          <ReportsView
            products={products}
            totalRevenue={totalRevenue}
            totalProfit={totalProfit}
            salesHistory={salesHistory}
          />
        )}

        {userRole === "ADMIN" && activeTab === "audit-log" && (
          <AuditLogView logs={logs} />
        )}
      </main>
    </div>
  );
}