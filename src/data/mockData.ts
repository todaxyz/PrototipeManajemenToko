export type PageId = "login" | "home" | "products" | "stores" | "employees";

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  sku: string;
  stock: number;
  price: number;
}

export interface StoreItem {
  id: string;
  name: string;
  address: string;
  operationalHours: string;
  status: "Buka" | "Tutup";
  monthlyRevenue: number;
}

export interface EmployeeItem {
  id: string;
  name: string;
  role: string;
  storeBranch: string;
  shift: string;
  salary: number;
}

export const initialProducts: ProductItem[] = [
  {
    id: "prd-1",
    name: "Kopi Arabika Gayo 250g",
    category: "Minuman & Biji Kopi",
    sku: "PRD-001",
    stock: 48,
    price: 85000,
  },
  {
    id: "prd-2",
    name: "Susu Oat Barista Blend 1L",
    category: "Bahan Baku",
    sku: "PRD-002",
    stock: 32,
    price: 46000,
  },
  {
    id: "prd-3",
    name: "Matcha Ceremonial Tin 100g",
    category: "Teh & Bubuk",
    sku: "PRD-003",
    stock: 19,
    price: 125000,
  },
];

export const initialStores: StoreItem[] = [
  {
    id: "str-1",
    name: "Toko Utama Sudirman",
    address: "Jl. Jend. Sudirman No. 45, Jakarta Pusat",
    operationalHours: "07.00 - 22.00 WIB",
    status: "Buka",
    monthlyRevenue: 48500000,
  },
  {
    id: "str-2",
    name: "Cabang Kemang Selatan",
    address: "Jl. Kemang Raya No. 18, Jakarta Selatan",
    operationalHours: "08.00 - 23.00 WIB",
    status: "Buka",
    monthlyRevenue: 36200000,
  },
  {
    id: "str-3",
    name: "Cabang Braga Heritage",
    address: "Jl. Braga No. 72, Kota Bandung",
    operationalHours: "08.00 - 21.00 WIB",
    status: "Tutup",
    monthlyRevenue: 29800000,
  },
];

export const initialEmployees: EmployeeItem[] = [
  {
    id: "emp-1",
    name: "Nadia Putri Pratama",
    role: "Kepala Toko",
    storeBranch: "Toko Utama Sudirman",
    shift: "Pagi (07.00 - 15.00)",
    salary: 6500000,
  },
  {
    id: "emp-2",
    name: "Rizky Ramadhan",
    role: "Kasir & Inventaris",
    storeBranch: "Cabang Kemang Selatan",
    shift: "Siang (14.00 - 22.00)",
    salary: 4800000,
  },
  {
    id: "emp-3",
    name: "Dimas Arya Saputra",
    role: "Staf Operasional Produk",
    storeBranch: "Cabang Braga Heritage",
    shift: "Pagi (08.00 - 16.00)",
    salary: 4500000,
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
