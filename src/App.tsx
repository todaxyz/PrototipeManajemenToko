import { useState } from "react";
import { Layers } from "lucide-react";
import EmployeesPage from "./components/EmployeesPage";
import HomePage from "./components/HomePage";
import LoginPage from "./components/LoginPage";
import ProductsPage from "./components/ProductsPage";
import StoresPage from "./components/StoresPage";
import {
  EmployeeItem,
  initialEmployees,
  initialProducts,
  initialStores,
  PageId,
  ProductItem,
  StoreItem,
} from "./data/mockData";

const prototypePages: { id: PageId; label: string; shortLabel: string }[] = [
  { id: "login", label: "1. Masuk Aplikasi", shortLabel: "Hal 1" },
  { id: "home", label: "2. Halaman Utama", shortLabel: "Hal 2" },
  { id: "products", label: "3. Kelola Produk", shortLabel: "Hal 3" },
  { id: "stores", label: "4. Kelola Toko", shortLabel: "Hal 4" },
  { id: "employees", label: "5. Kelola Pegawai", shortLabel: "Hal 5" },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>("login");
  const [userName, setUserName] = useState("Admin Toko");

  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [stores, setStores] = useState<StoreItem[]>(initialStores);
  const [employees, setEmployees] = useState<EmployeeItem[]>(initialEmployees);

  const handleAddProduct = (item: Omit<ProductItem, "id">) => {
    setProducts((prev) => [
      ...prev,
      { ...item, id: `prd-${Date.now()}` },
    ]);
  };

  const handleUpdateProduct = (updated: ProductItem) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  };

  const handleAddStore = (item: Omit<StoreItem, "id">) => {
    setStores((prev) => [
      ...prev,
      { ...item, id: `str-${Date.now()}` },
    ]);
  };

  const handleUpdateStore = (updated: StoreItem) => {
    setStores((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  };

  const handleAddEmployee = (item: Omit<EmployeeItem, "id">) => {
    setEmployees((prev) => [
      ...prev,
      { ...item, id: `emp-${Date.now()}` },
    ]);
  };

  const handleUpdateEmployee = (updated: EmployeeItem) => {
    setEmployees((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F5] text-neutral-900">
      {/* Konten Halaman Aktif */}
      {currentPage === "login" && (
        <LoginPage
          userName={userName}
          onChangeUserName={setUserName}
          onEnterApp={() => setCurrentPage("home")}
        />
      )}

      {currentPage === "home" && (
        <HomePage
          userName={userName}
          productCount={products.length}
          storeCount={stores.length}
          employeeCount={employees.length}
          onBackToLogin={() => setCurrentPage("login")}
          onOpenProducts={() => setCurrentPage("products")}
          onOpenStores={() => setCurrentPage("stores")}
          onOpenEmployees={() => setCurrentPage("employees")}
        />
      )}

      {currentPage === "products" && (
        <ProductsPage
          userName={userName}
          products={products}
          onBackToHome={() => setCurrentPage("home")}
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
        />
      )}

      {currentPage === "stores" && (
        <StoresPage
          userName={userName}
          stores={stores}
          onBackToHome={() => setCurrentPage("home")}
          onAddStore={handleAddStore}
          onUpdateStore={handleUpdateStore}
        />
      )}

      {currentPage === "employees" && (
        <EmployeesPage
          userName={userName}
          employees={employees}
          storeNames={stores.map((s) => s.name)}
          onBackToHome={() => setCurrentPage("home")}
          onAddEmployee={handleAddEmployee}
          onUpdateEmployee={handleUpdateEmployee}
        />
      )}

      {/* Bar Indikator & Lompat Cepat Prototipe 5 Halaman */}
      <footer className="border-t border-neutral-200/80 bg-white/90 backdrop-blur-xs py-2.5 px-4">
        <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-neutral">
            <Layers className="w-3.5 h-3.5 text-brand-primary" />
            <span>Navigasi Prototipe:</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {prototypePages.map((page) => {
              const isActive = currentPage === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => setCurrentPage(page.id)}
                  className={`text-xs px-2.5 py-1 rounded-lg font-semibold transition ${
                    isActive
                      ? "bg-brand-primary text-white shadow-2xs"
                      : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                  }`}
                >
                  <span className="hidden sm:inline">{page.label}</span>
                  <span className="sm:hidden">{page.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </footer>
    </div>
  );
}
