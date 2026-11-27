// types/index.ts

export type UserRole = "ADMIN" | "CASHIER";

export type TabType = 
  | "dashboard" 
  | "products" 
  | "pos" 
  | "suppliers" 
  | "reports" 
  | "customers" 
  | "audit-log";

export type Product = {
  quantity(quantity: any): unknown;
  cost_price: number;
  image_url: string | Blob | undefined;
  id: number | string;
  name: string;
  price: number;
  cost: number;
  stock: number;
  category: string;
};

export type Supplier = {
  id: number | string;
  name: string;
  company_name?: string;
  phone: string;
  product: string;
};

export type SalesRecord = {
  day: string;
  sales: number;
  profit: number;
};

export type LogEntry = {
  id: string;
  action: string;
  details: string;
  user: UserRole;
  timestamp: string;
  type: "sale" | "inventory" | "system";
};