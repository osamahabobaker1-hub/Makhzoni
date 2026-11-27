// types/index.ts

// أضف هذه الأنواع إلى types/index.ts

export type MonthlySalesRecord = {
  month: string;
  sales: number;
  cost: number;
  profit: number;
  ordersCount: number;
};

export type InventoryHealth = {
  totalCostValue: number;    // قيمة المخزون الحالية بسعر التكلفة
  totalRetailValue: number;  // قيمة المخزون الحالية بسعر البيع
  potentialProfit: number;   // الأرباح المتوقعة عند بيع كل المخزون
  lowStockItemsCount: number;
  outOfStockItemsCount: number;
};


// الصلاحيات والأدوار المعتمدة في النظام
export type UserRole = "ADMIN" | "CASHIER";

// أقسام التبويبات في لوحة التحكم
export type TabType = 
  | "dashboard" 
  | "products" 
  | "pos" 
  | "suppliers" 
  | "reports" 
  | "customers" 
  | "audit-log";

// نموذج المنتج الأساسي المتوافق مع الواجهات وقاعدة البيانات
export type Product = {
  id: number | string;
  name: string;
  price: string | number;
  cost_price?: string | number;
  category: string;
  size?: string;
  color?: string;
  quantity: number | string;
  image_url?: string;
  supplier_id?: number | string;
};

// نموذج المورد الأساسي
export type Supplier = {
  id: number | string;
  name: string;
  company_name?: string;
  phone: string;
  product?: string;
};

// نموذج سجل المبيعات والأرباح (للتقارير)
export type SalesRecord = {
  day: string;
  sales: number;
  profit: number;
};

// نموذج سجل حركات النظام (Audit Log)
export type LogEntry = {
  id: string;
  action: string;
  details: string;
  user: UserRole;
  timestamp: string;
  type: "sale" | "inventory" | "system";
};

// نموذج العملاء
export type Customer = {
  id: number | string;
  name: string;
  phone: string;
  total_spent?: number;
};

// نموذج بيانات لوحة التحكم (Dashboard Overview)
export type DashboardOverviewProps = {
  products: Product[];
  suppliers: Supplier[];
  totalRevenue: number;
  totalProfit: number;
  salesHistory: SalesRecord[];
};