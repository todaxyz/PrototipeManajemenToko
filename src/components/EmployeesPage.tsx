import { useState } from "react";
import { Briefcase, Check, Clock, Pencil, Plus, Store, Users, X } from "lucide-react";
import { EmployeeItem, formatRupiah } from "../data/mockData";
import TopHeader from "./TopHeader";

interface EmployeesPageProps {
  userName: string;
  employees: EmployeeItem[];
  storeNames: string[];
  onBackToHome: () => void;
  onAddEmployee: (item: Omit<EmployeeItem, "id">) => void;
  onUpdateEmployee: (item: EmployeeItem) => void;
}

export default function EmployeesPage({
  userName,
  employees,
  storeNames,
  onBackToHome,
  onAddEmployee,
  onUpdateEmployee,
}: EmployeesPageProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<EmployeeItem | null>(null);

  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("Kasir & Layanan");
  const [newBranch, setNewBranch] = useState(
    storeNames[0] || "Toko Utama Sudirman"
  );
  const [newShift, setNewShift] = useState("Pagi (08.00 - 16.00)");
  const [newSalary, setNewSalary] = useState("4750000");

  const startEdit = (employee: EmployeeItem) => {
    setEditingId(employee.id);
    setEditDraft({ ...employee });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditDraft(null);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editDraft || !editDraft.name.trim()) return;
    onUpdateEmployee(editDraft);
    setEditingId(null);
    setEditDraft(null);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddEmployee({
      name: newName.trim(),
      role: newRole.trim() || "Staf Toko",
      storeBranch: newBranch || storeNames[0] || "Toko Utama",
      shift: newShift.trim() || "Pagi (08.00 - 16.00)",
      salary: Math.max(0, Number(newSalary) || 0),
    });
    setNewName("");
    setNewRole("Kasir & Layanan");
    setNewBranch(storeNames[0] || "Toko Utama Sudirman");
    setNewShift("Pagi (08.00 - 16.00)");
    setNewSalary("4750000");
    setIsAdding(false);
  };

  return (
    <div className="flex-1 flex flex-col">
      <TopHeader
        onBack={onBackToHome}
        backAriaLabel="Kembali ke Halaman Utama"
        welcomeText="Selamat Datang"
        userName={userName}
        pageTitle="Kelola Pegawai"
        pageSubtitle="Daftar pegawai aktif, penempatan cabang toko, dan kompensasi bulanan"
      />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-7 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-500">
            Daftar Pegawai ({employees.length})
          </h2>
          <span className="text-xs font-medium text-brand-neutral">
            Klik tombol Edit untuk ubah jabatan &amp; gaji
          </span>
        </div>

        {/* Daftar Pegawai */}
        <div className="space-y-3.5">
          {employees.map((employee) => {
            const isEditing = editingId === employee.id && editDraft !== null;

            if (isEditing) {
              return (
                <form
                  key={employee.id}
                  onSubmit={saveEdit}
                  className="bg-white rounded-2xl p-5 border-2 border-brand-secondary shadow-md space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-secondary-soft text-amber-800">
                      Edit Data Pegawai
                    </span>
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="text-neutral-400 hover:text-neutral-700 p-1"
                      aria-label="Batal edit pegawai"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Nama Lengkap Pegawai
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
                        Gaji Bulanan (Rp)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={editDraft.salary}
                        onChange={(e) =>
                          setEditDraft({
                            ...editDraft,
                            salary: Number(e.target.value) || 0,
                          })
                        }
                        className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Jabatan / Posisi
                      </label>
                      <input
                        type="text"
                        value={editDraft.role}
                        onChange={(e) =>
                          setEditDraft({ ...editDraft, role: e.target.value })
                        }
                        className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Penempatan Toko
                      </label>
                      <select
                        value={editDraft.storeBranch}
                        onChange={(e) =>
                          setEditDraft({
                            ...editDraft,
                            storeBranch: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                      >
                        {storeNames.map((name) => (
                          <option key={name} value={name}>
                            {name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-neutral-600 mb-1">
                        Jadwal Shift
                      </label>
                      <input
                        type="text"
                        value={editDraft.shift}
                        onChange={(e) =>
                          setEditDraft({ ...editDraft, shift: e.target.value })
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
                key={employee.id}
                className="bg-white rounded-2xl p-5 border border-neutral-200/90 shadow-[0_4px_18px_-8px_rgba(23,23,23,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-neutral-100 text-neutral-800 flex items-center justify-center font-extrabold text-sm">
                    <Users className="w-6 h-6 text-brand-primary-dark" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-brand-primary-soft text-brand-primary-dark">
                        <Briefcase className="w-3 h-3" />
                        {employee.role}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-neutral">
                        <Clock className="w-3.5 h-3.5" />
                        {employee.shift}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-neutral-900 mt-1">
                      {employee.name}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm text-neutral-500">
                      <Store className="w-3.5 h-3.5 shrink-0 text-brand-neutral" />
                      <span>{employee.storeBranch}</span>
                    </p>
                    <div className="mt-1.5 text-sm font-extrabold text-brand-primary-dark">
                      Gaji: {formatRupiah(employee.salary)} / bln
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(employee)}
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

        {/* Bagian +1: Menambah Pegawai Baru */}
        <section className="pt-2" aria-label="Tambah Pegawai Baru">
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
                    Tambah Pegawai Baru
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">
                    Klik bagian ini untuk menambahkan pegawai baru beserta penempatan toko
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 bg-brand-primary text-white text-xs font-bold px-3.5 py-2 rounded-xl">
                <Plus className="w-4 h-4" />
                Tambah Pegawai
              </span>
            </button>
          ) : (
            <form
              onSubmit={handleAddSubmit}
              className="bg-white rounded-2xl p-5 border-2 border-brand-primary shadow-md space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-neutral-900">
                  Form Tambah Pegawai Baru
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="text-neutral-400 hover:text-neutral-700 p-1"
                  aria-label="Tutup form tambah pegawai"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Nama Lengkap Pegawai
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Salsabila Maharani"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Gaji Bulanan (Rp)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={newSalary}
                    onChange={(e) => setNewSalary(e.target.value)}
                    className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Jabatan
                  </label>
                  <input
                    type="text"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Penempatan Cabang
                  </label>
                  <select
                    value={newBranch}
                    onChange={(e) => setNewBranch(e.target.value)}
                    className="w-full rounded-xl border border-brand-neutral/60 px-3.5 py-2.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
                  >
                    {storeNames.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Jadwal Shift
                  </label>
                  <input
                    type="text"
                    value={newShift}
                    onChange={(e) => setNewShift(e.target.value)}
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
                  Simpan Pegawai
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
