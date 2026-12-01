import { useState } from "react";
import { Check, Clock, MapPin, Pencil, Plus, Store, X } from "lucide-react";
import { formatRupiah, StoreItem } from "../data/mockData";
import TopHeader from "./TopHeader";

interface StoresPageProps {
  userName: string;
  stores: StoreItem[];
  onBackToHome: () => void;
  onAddStore: (item: Omit<StoreItem, "id">) => void;
  onUpdateStore: (item: StoreItem) => void;
}

export default function StoresPage({
  userName,
  stores,
  onBackToHome,
  onAddStore,
  onUpdateStore,
}: StoresPageProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<StoreItem | null>(null);

  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [newHours, setNewHours] = useState("08.00 - 22.00 WIB");
  const [newStatus, setNewStatus] = useState<"Buka" | "Tutup">("Buka");
  const [newRevenue, setNewRevenue] = useState("30000000");

  const startEdit = (store: StoreItem) => {
    setEditingId(store.id);
    setEditDraft({ ...store });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditDraft(null);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editDraft || !editDraft.name.trim()) return;
    onUpdateStore(editDraft);
    setEditingId(null);
    setEditDraft(null);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddStore({
      name: newName.trim(),
      address: newAddress.trim() || "Alamat belum ditentukan",
      operationalHours: newHours.trim() || "08.00 - 22.00 WIB",
      status: newStatus,
      monthlyRevenue: Math.max(0, Number(newRevenue) || 0),
    });
    setNewName("");
    setNewAddress("");
    setNewHours("08.00 - 22.00 WIB");
    setNewStatus("Buka");
    setNewRevenue("30000000");
    setIsAdding(false);
  };

  return (
    <div className="flex-1 flex flex-col">
      <TopHeader
        onBack={onBackToHome}
        backAriaLabel="Kembali ke Halaman Utama"
        welcomeText="Selamat Datang"
        userName={userName}
        pageTitle="Kelola Toko"
        pageSubtitle="Daftar cabang toko aktif, status operasional, dan target omzet bulanan"
      />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-7 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-500">
            Daftar Cabang Toko ({stores.length})
          </h2>
          <span className="text-xs font-medium text-brand-neutral">
            Klik tombol Edit untuk ubah detail toko
          </span>
        </div>

        {/* Daftar Toko */}
        <div className="space-y-3.5">
          {stores.map((store) => {
            const isEditing = editingId === store.id && editDraft !== null;

            if (isEditing) {
              return (
                <form
                  key={store.id}
                  onSubmit={saveEdit}
                  className="bg-white rounded-2xl p-5 border-2 border-brand-secondary shadow-md space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-secondary-soft text-amber-800">
                      Edit Data Toko
                    </span>
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="text-neutral-400 hover:text-neutral-700 p-1"
                      aria-label="Batal edit toko"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Nama Toko / Cabang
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
                        Omzet Bulanan (Rp)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={editDraft.monthlyRevenue}
                        onChange={(e) =>
                          setEditDraft({
                            ...editDraft,
                            monthlyRevenue: Number(e.target.value) || 0,
                          })
                        }
                        className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Alamat Toko
                      </label>
                      <input
                        type="text"
                        value={editDraft.address}
                        onChange={(e) =>
                          setEditDraft({
                            ...editDraft,
                            address: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Jam Operasional
                      </label>
                      <input
                        type="text"
                        value={editDraft.operationalHours}
                        onChange={(e) =>
                          setEditDraft({
                            ...editDraft,
                            operationalHours: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Status Toko
                      </label>
                      <select
                        value={editDraft.status}
                        onChange={(e) =>
                          setEditDraft({
                            ...editDraft,
                            status: e.target.value as "Buka" | "Tutup",
                          })
                        }
                        className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                      >
                        <option value="Buka">Buka</option>
                        <option value="Tutup">Tutup</option>
                      </select>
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

            const isOpen = store.status === "Buka";

            return (
              <article
                key={store.id}
                className="bg-white rounded-2xl p-5 border border-neutral-200/90 shadow-[0_4px_18px_-8px_rgba(23,23,23,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-brand-secondary-soft text-amber-800 flex items-center justify-center">
                    <Store className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          isOpen
                            ? "bg-brand-primary-soft text-brand-primary-dark"
                            : "bg-brand-accent-soft text-brand-accent"
                        }`}
                      >
                        {store.status}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-neutral">
                        <Clock className="w-3.5 h-3.5" />
                        {store.operationalHours}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-neutral-900 mt-1">
                      {store.name}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm text-neutral-500">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-brand-neutral" />
                      <span>{store.address}</span>
                    </p>
                    <div className="mt-1.5 text-sm font-extrabold text-brand-primary-dark">
                      Omzet: {formatRupiah(store.monthlyRevenue)} / bln
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(store)}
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

        {/* Bagian +1: Menambah Toko Baru */}
        <section className="pt-2" aria-label="Tambah Toko Baru">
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
                    Tambah Toko Baru
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">
                    Klik bagian ini untuk mendaftarkan cabang toko baru ke sistem
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 bg-brand-primary text-white text-xs font-bold px-3.5 py-2 rounded-xl">
                <Plus className="w-4 h-4" />
                Tambah Toko
              </span>
            </button>
          ) : (
            <form
              onSubmit={handleAddSubmit}
              className="bg-white rounded-2xl p-5 border-2 border-brand-primary shadow-md space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-neutral-900">
                  Form Tambah Cabang Toko
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="text-neutral-400 hover:text-neutral-700 p-1"
                  aria-label="Tutup form tambah toko"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Nama Toko / Cabang
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Cabang Dago Atas"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Estimasi Omzet Bulanan (Rp)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={newRevenue}
                    onChange={(e) => setNewRevenue(e.target.value)}
                    className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Alamat Lengkap
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Jl. Ir. H. Juanda No. 112, Bandung"
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Jam Operasional
                  </label>
                  <input
                    type="text"
                    value={newHours}
                    onChange={(e) => setNewHours(e.target.value)}
                    className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Status Awal
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) =>
                      setNewStatus(e.target.value as "Buka" | "Tutup")
                    }
                    className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                  >
                    <option value="Buka">Buka</option>
                    <option value="Tutup">Tutup</option>
                  </select>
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
                  Simpan Toko
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
