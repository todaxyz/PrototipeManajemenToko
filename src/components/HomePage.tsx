import { ChevronRight, Package, Store, Users } from "lucide-react";
import TopHeader from "./TopHeader";

interface HomePageProps {
  userName: string;
  productCount: number;
  storeCount: number;
  employeeCount: number;
  onBackToLogin: () => void;
  onOpenProducts: () => void;
  onOpenStores: () => void;
  onOpenEmployees: () => void;
}

export default function HomePage({
  userName,
  productCount,
  storeCount,
  employeeCount,
  onBackToLogin,
  onOpenProducts,
  onOpenStores,
  onOpenEmployees,
}: HomePageProps) {
  return (
    <div className="flex-1 flex flex-col">
      <TopHeader
        onBack={onBackToLogin}
        backAriaLabel="Kembali ke halaman masuk"
        welcomeText="Selamat Datang"
        userName={userName}
        pageTitle="Halaman Utama"
        pageSubtitle="Pilih modul manajemen untuk mengelola operasional toko Anda"
      />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-7 space-y-5">
        {/* Bagian 1 (Atas): Kelola Produk */}
        <section aria-label="Bagian Kelola Produk">
          <button
            type="button"
            onClick={onOpenProducts}
            className="group w-full text-left bg-white hover:bg-brand-primary-soft/35 rounded-3xl p-5 sm:p-6 border border-neutral-200/90 hover:border-brand-primary shadow-[0_6px_24px_-8px_rgba(23,23,23,0.07)] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-brand-primary text-white flex items-center justify-center shadow-[0_8px_18px_-4px_rgba(52,199,89,0.5)] group-hover:scale-105 transition-transform">
                <Package className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-primary-soft text-brand-primary-dark">
                    Bagian 1 &bull; Katalog
                  </span>
                  <span className="text-xs font-semibold text-brand-neutral">
                    {productCount} Produk Terdaftar
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-neutral-900 mt-1">
                  Kelola Produk
                </h2>
                <p className="text-sm text-neutral-500 mt-0.5">
                  Lihat daftar produk, perbarui harga jual, dan tambahkan produk baru.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center justify-center gap-2 self-end sm:self-center shrink-0 bg-brand-primary group-hover:bg-brand-primary-dark text-white font-bold text-sm px-4 py-2.5 rounded-xl transition-colors">
              <span>Kelola Produk</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>
        </section>

        {/* Bagian 2 (Tengah): Kelola Toko */}
        <section aria-label="Bagian Kelola Toko">
          <button
            type="button"
            onClick={onOpenStores}
            className="group w-full text-left bg-white hover:bg-brand-secondary-soft/45 rounded-3xl p-5 sm:p-6 border border-neutral-200/90 hover:border-brand-secondary shadow-[0_6px_24px_-8px_rgba(23,23,23,0.07)] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-brand-secondary text-neutral-900 flex items-center justify-center shadow-[0_8px_18px_-4px_rgba(255,204,0,0.55)] group-hover:scale-105 transition-transform">
                <Store className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-secondary-soft text-amber-800">
                    Bagian 2 &bull; Cabang
                  </span>
                  <span className="text-xs font-semibold text-brand-neutral">
                    {storeCount} Lokasi Toko
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-neutral-900 mt-1">
                  Kelola Toko
                </h2>
                <p className="text-sm text-neutral-500 mt-0.5">
                  Atur profil cabang toko, alamat lokasi, jam operasional, dan omzet.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center justify-center gap-2 self-end sm:self-center shrink-0 bg-brand-primary group-hover:bg-brand-primary-dark text-white font-bold text-sm px-4 py-2.5 rounded-xl transition-colors">
              <span>Kelola Toko</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>
        </section>

        {/* Bagian 3 (Bawah): Kelola Pegawai */}
        <section aria-label="Bagian Kelola Pegawai">
          <button
            type="button"
            onClick={onOpenEmployees}
            className="group w-full text-left bg-white hover:bg-neutral-50 rounded-3xl p-5 sm:p-6 border border-neutral-200/90 hover:border-brand-primary shadow-[0_6px_24px_-8px_rgba(23,23,23,0.07)] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-neutral-800 text-white flex items-center justify-center shadow-[0_8px_18px_-4px_rgba(23,23,23,0.28)] group-hover:scale-105 transition-transform">
                <Users className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700">
                    Bagian 3 &bull; Tim SDM
                  </span>
                  <span className="text-xs font-semibold text-brand-neutral">
                    {employeeCount} Pegawai Aktif
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-neutral-900 mt-1">
                  Kelola Pegawai
                </h2>
                <p className="text-sm text-neutral-500 mt-0.5">
                  Kelola penempatan staf toko, jadwal shift kerja, dan data pegawai.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center justify-center gap-2 self-end sm:self-center shrink-0 bg-brand-primary group-hover:bg-brand-primary-dark text-white font-bold text-sm px-4 py-2.5 rounded-xl transition-colors">
              <span>Kelola Pegawai</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>
        </section>
      </main>
    </div>
  );
}
