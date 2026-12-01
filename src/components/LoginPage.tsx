import { useState } from "react";
import { ArrowRight, Package, Store, Users, ShieldCheck } from "lucide-react";

interface LoginPageProps {
  userName: string;
  onChangeUserName: (name: string) => void;
  onEnterApp: () => void;
}

export default function LoginPage({
  userName,
  onChangeUserName,
  onEnterApp,
}: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState("Manajer Operasional");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onEnterApp();
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_16px_40px_-12px_rgba(23,23,23,0.08)] border border-neutral-200/80 overflow-hidden">
        {/* Top Decorative Primary Banner */}
        <div className="bg-brand-primary px-7 pt-8 pb-7 text-white relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/15 pointer-events-none" />
          <div className="absolute right-10 -bottom-10 w-24 h-24 rounded-full bg-brand-secondary/30 pointer-events-none" />

          <div className="relative z-10 flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-2xl bg-white text-brand-primary flex items-center justify-center shadow-sm">
              <Store className="w-6 h-6 stroke-[2.2]" />
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider bg-white/20 backdrop-blur-xs px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" />
              Portal Internal v1.0
            </span>
          </div>

          <h1 className="relative z-10 text-2xl sm:text-[26px] font-extrabold tracking-tight leading-snug">
            Manajemen Toko dan Produk
          </h1>
          <p className="relative z-10 mt-2 text-sm text-white/90 leading-relaxed">
            Kelola katalog produk, operasional cabang toko, dan data pegawai dalam satu dasbor terpadu.
          </p>
        </div>

        {/* Form & Quick Preview Pills */}
        <form onSubmit={handleSubmit} className="p-7 space-y-6">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl bg-brand-primary-soft/70 border border-brand-primary/20 p-3 text-center">
              <Package className="w-4 h-4 text-brand-primary-dark mx-auto mb-1" />
              <p className="text-[11px] font-semibold text-neutral-700">Produk</p>
            </div>
            <div className="rounded-2xl bg-brand-secondary-soft border border-brand-secondary/40 p-3 text-center">
              <Store className="w-4 h-4 text-amber-700 mx-auto mb-1" />
              <p className="text-[11px] font-semibold text-neutral-700">Cabang Toko</p>
            </div>
            <div className="rounded-2xl bg-neutral-100 border border-brand-neutral/30 p-3 text-center">
              <Users className="w-4 h-4 text-neutral-600 mx-auto mb-1" />
              <p className="text-[11px] font-semibold text-neutral-700">Pegawai</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="userName"
                className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5"
              >
                Nama Pengguna
              </label>
              <input
                id="userName"
                type="text"
                value={userName}
                onChange={(e) => onChangeUserName(e.target.value)}
                placeholder="Masukkan nama Anda"
                className="w-full rounded-xl border border-brand-neutral/50 bg-neutral-50/60 px-4 py-3 text-sm font-medium text-neutral-900 placeholder:text-brand-neutral focus:bg-white focus:border-brand-primary focus:outline-none focus:ring-3 focus:ring-brand-primary/20 transition"
              />
            </div>

            <div>
              <label
                htmlFor="userRole"
                className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5"
              >
                Akses Sesi
              </label>
              <select
                id="userRole"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full rounded-xl border border-brand-neutral/50 bg-neutral-50/60 px-4 py-3 text-sm font-medium text-neutral-900 focus:bg-white focus:border-brand-primary focus:outline-none focus:ring-3 focus:ring-brand-primary/20 transition"
              >
                <option value="Manajer Operasional">Manajer Operasional</option>
                <option value="Pemilik Toko">Pemilik Toko</option>
                <option value="Supervisor Inventaris">Supervisor Inventaris</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-primary hover:bg-brand-primary-dark active:scale-[0.99] text-white font-bold text-base py-3.5 px-6 rounded-2xl shadow-[0_8px_20px_-4px_rgba(52,199,89,0.55)] flex items-center justify-center gap-2.5 transition-all"
          >
            <span>Masuk</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <p className="text-center text-xs text-brand-neutral">
            Klik tombol <span className="font-semibold text-neutral-600">Masuk</span> untuk membuka Halaman Utama
          </p>
        </form>
      </div>
    </div>
  );
}
