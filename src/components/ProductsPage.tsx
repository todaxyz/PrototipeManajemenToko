import { useState } from "react";
import { Check, Package, Pencil, Plus, Tag, X } from "lucide-react";
import { formatRupiah, ProductItem } from "../data/mockData";
import TopHeader from "./TopHeader";

interface ProductsPageProps {
  userName: string;
  products: ProductItem[];
  onBackToHome: () => void;
  onAddProduct: (item: Omit<ProductItem, "id">) => void;
  onUpdateProduct: (item: ProductItem) => void;
}

export default function ProductsPage({
  userName,
  products,
  onBackToHome,
  onAddProduct,
  onUpdateProduct,
}: ProductsPageProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<ProductItem | null>(null);

  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState("Minuman & Bahan");
  const [newStock, setNewStock] = useState("25");
  const [newPrice, setNewPrice] = useState("55000");

  const startEdit = (product: ProductItem) => {
    setEditingId(product.id);
    setEditDraft({ ...product });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditDraft(null);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editDraft || !editDraft.name.trim()) return;
    onUpdateProduct(editDraft);
    setEditingId(null);
    setEditDraft(null);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const nextNumber = products.length + 1;
    onAddProduct({
      name: newName.trim(),
      category: newCategory.trim() || "Umum",
      sku: `PRD-00${nextNumber}`,
      stock: Math.max(0, Number(newStock) || 0),
      price: Math.max(0, Number(newPrice) || 0),
    });
    setNewName("");
    setNewCategory("Minuman & Bahan");
    setNewStock("25");
    setNewPrice("55000");
    setIsAdding(false);
  };

  return (
    <div className="flex-1 flex flex-col">
      <TopHeader
        onBack={onBackToHome}
        backAriaLabel="Kembali ke Halaman Utama"
        welcomeText="Selamat Datang"
        userName={userName}
        pageTitle="Kelola Produk"
        pageSubtitle="Daftar produk toko beserta harga jual dan pengaturan data produk"
      />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-7 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-500">
              Daftar Produk ({products.length})
            </h2>
          </div>
          <span className="text-xs font-medium text-brand-neutral">
            Klik tombol Edit untuk ubah harga &amp; detail
          </span>
        </div>

        {/* Daftar Produk */}
        <div className="space-y-3.5">
          {products.map((product) => {
            const isEditing = editingId === product.id && editDraft !== null;

            if (isEditing) {
              return (
                <form
                  key={product.id}
                  onSubmit={saveEdit}
                  className="bg-white rounded-2xl p-5 border-2 border-brand-secondary shadow-md space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-secondary-soft text-amber-800">
                      Edit Produk &bull; {product.sku}
                    </span>
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="text-neutral-400 hover:text-neutral-700 p-1"
                      aria-label="Batal edit"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Nama Produk
                      </label>
                      <input
                        type="text"
                        required
                        value={editDraft.name}
                        onChange={(e) =>
                          setEditDraft({ ...editDraft, name: e.target.value })
                        }
                        className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Harga Produk (Rp)
                      </label>
                      <input
                        type="number"
                        min={0}
                        required
                        value={editDraft.price}
                        onChange={(e) =>
                          setEditDraft({
                            ...editDraft,
                            price: Number(e.target.value) || 0,
                          })
                        }
                        className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Kategori
                      </label>
                      <input
                        type="text"
                        value={editDraft.category}
                        onChange={(e) =>
                          setEditDraft({
                            ...editDraft,
                            category: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Stok Tersedia
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={editDraft.stock}
                        onChange={(e) =>
                          setEditDraft({
                            ...editDraft,
                            stock: Number(e.target.value) || 0,
                          })
                        }
                        className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="px-4 py-2 rounded-xl text-sm font-semibold text-neutral-600 bg-neutral-100 hover:bg-neutral-200 transition"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-white bg-brand-primary hover:bg-brand-primary-dark transition"
                    >
                      <Check className="w-4 h-4" />
                      Simpan Perubahan
                    </button>
                  </div>
                </form>
              );
            }

            return (
              <article
                key={product.id}
                className="bg-white rounded-2xl p-5 border border-neutral-200/90 shadow-[0_4px_18px_-8px_rgba(23,23,23,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-brand-primary-soft text-brand-primary-dark flex items-center justify-center">
                    <Package className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-600">
                        {product.sku}
                      </span>
                      <span className="text-xs font-medium text-brand-neutral">
                        {product.category} &bull; Stok {product.stock} pcs
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-neutral-900 mt-1">
                      {product.name}
                    </h3>
                    <div className="mt-1.5 inline-flex items-center gap-1.5 text-brand-primary-dark font-extrabold text-base">
                      <Tag className="w-4 h-4" />
                      <span>{formatRupiah(product.price)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(product)}
                    className="inline-flex items-center gap-2 bg-brand-secondary hover:brightness-95 active:scale-[0.98] text-neutral-900 font-bold text-sm px-4 py-2.5 rounded-xl shadow-xs transition"
                  >
                    <Pencil className="w-4 h-4" />
                    <span>Edit</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bagian +1: Menambah Produk Baru */}
        <section className="pt-2" aria-label="Tambah Produk Baru">
          {!isAdding ? (
            <button
              type="button"
              onClick={() => setIsAdding(true)}
              className="w-full rounded-2xl border-2 border-dashed border-brand-primary/60 hover:border-brand-primary bg-brand-primary-soft/45 hover:bg-brand-primary-soft/80 p-5 flex items-center justify-between gap-4 text-left transition group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-brand-primary text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                  <Plus className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-neutral-900">
                    Tambah Produk Baru
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">
                    Klik bagian ini untuk menambahkan produk dan harga baru ke daftar
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 bg-brand-primary text-white text-xs font-bold px-3.5 py-2 rounded-xl">
                <Plus className="w-4 h-4" />
                Tambah Produk
              </span>
            </button>
          ) : (
            <form
              onSubmit={handleAddSubmit}
              className="bg-white rounded-2xl p-5 border-2 border-brand-primary shadow-md space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-neutral-900">
                  Form Tambah Produk Baru
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="text-neutral-400 hover:text-neutral-700 p-1"
                  aria-label="Tutup form tambah produk"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Nama Produk
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Sirup Karamel 750ml"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Harga Produk (Rp)
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Kategori
                  </label>
                  <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Stok Awal
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={newStock}
                    onChange={(e) => setNewStock(e.target.value)}
                    className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-neutral-600 bg-neutral-100 hover:bg-neutral-200 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-white bg-brand-primary hover:bg-brand-primary-dark transition"
                >
                  <Plus className="w-4 h-4" />
                  Simpan Produk
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
