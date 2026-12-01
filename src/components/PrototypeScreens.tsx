import {
  ArrowLeft,
  Package,
  Pencil,
  Plus,
  Store,
  Users,
} from "lucide-react";

function SubScreenHeader({ title }: { title: string }) {
  return (
    <div className="h-[54px] shrink-0 bg-brand-primary px-2.5 flex items-center justify-between border-b-2 border-ink-frame/15">
      <div className="flex items-center gap-1.5">
        <div className="w-5 h-5 rounded-md bg-brand-accent border border-white/50 flex items-center justify-center text-white shadow-2xs">
          <ArrowLeft className="w-3 h-3 stroke-[2.8]" />
        </div>
        <span className="text-[9.5px] font-extrabold text-white tracking-tight">
          Kembali
        </span>
      </div>
      <span className="text-[10px] font-extrabold text-white bg-black/15 px-2 py-0.5 rounded-full">
        {title}
      </span>
    </div>
  );
}

export function Screen1Login() {
  return (
    <div className="w-full h-full bg-brand-primary-soft/75 relative flex flex-col items-center px-3.5 pt-7">
      {/* Dekorasi Bar Wireframe Atas */}
      <div className="w-16 h-2 rounded-full bg-brand-primary/30 mb-5" />

      {/* Emblem Lingkaran Utama ala Ilustrasi Prototype */}
      <div className="w-[74px] h-[74px] rounded-full bg-brand-primary/20 flex items-center justify-center mb-4">
        <div className="w-[54px] h-[54px] rounded-full bg-brand-primary border-2 border-ink-frame flex items-center justify-center text-white shadow-[0_4px_0_#18222F]">
          <Store className="w-6 h-6 stroke-[2.3]" />
        </div>
      </div>

      {/* Kartu Judul Aplikasi */}
      <div className="w-full bg-white rounded-xl border-2 border-ink-frame p-3 text-center shadow-[0_3px_0_#18222F]">
        <p className="text-[8.5px] font-bold uppercase tracking-wider text-brand-neutral mb-1">
          Halaman Masuk
        </p>
        <h2 className="text-[12.5px] font-extrabold leading-snug text-ink-frame">
          Manajemen Toko dan Produk
        </h2>
        <div className="mt-2.5 flex flex-col items-center gap-1.5">
          <div className="w-4/5 h-2 rounded-full bg-brand-neutral/40" />
          <div className="w-3/5 h-2 rounded-full bg-brand-neutral/30" />
        </div>
      </div>

      {/* Placeholder Wireframe Input */}
      <div className="w-full mt-3.5 space-y-2">
        <div className="h-6 rounded-lg bg-white border border-brand-neutral/60 px-2.5 flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-neutral/60" />
          <div className="w-20 h-2 rounded-full bg-brand-neutral/40" />
        </div>
      </div>

      {/* Tombol Masuk Warna Primary (y tengah eksak = 116 + 349 = 465) */}
      <div className="absolute left-[14px] right-[14px] top-[330px] h-[38px] rounded-xl bg-brand-primary border-2 border-ink-frame shadow-[0_3px_0_#18222F] flex items-center justify-center">
        <span className="text-[12px] font-extrabold text-white tracking-wide">
          Masuk
        </span>
      </div>
    </div>
  );
}

export function Screen2Home() {
  return (
    <div className="w-full h-full bg-[#F3F6F4] relative">
      {/* Bagian Atas Berwarna Primary (height 54px -> y: 116..170) */}
      <div className="h-[54px] bg-brand-primary px-2.5 flex items-center justify-between border-b-2 border-ink-frame/20">
        {/* Kiri Atas: Tombol Kembali Merah + Tulisan Kembali di Sebelahnya */}
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-md bg-brand-accent border border-white/70 flex items-center justify-center text-white shadow-2xs">
            <ArrowLeft className="w-3 h-3 stroke-[2.8]" />
          </div>
          <span className="text-[9.5px] font-extrabold text-white tracking-tight">
            Kembali
          </span>
        </div>

        {/* Kanan Atas: Tulisan Selamat Datang */}
        <span className="text-[9px] font-extrabold text-white bg-black/15 px-2 py-1 rounded-full">
          Selamat Datang
        </span>
      </div>

      {/* Bagian 1 (Atas): Tombol Kelola Produk -> top 70, height 88 (center y = 230) */}
      <div className="absolute left-[12px] right-[12px] top-[70px] h-[88px] bg-white rounded-xl border-2 border-ink-frame p-2.5 flex flex-col justify-between shadow-[0_3px_0_#18222F]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-brand-primary-soft border border-brand-primary/40 flex items-center justify-center text-brand-primary-dark shrink-0">
            <Package className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0 space-y-1">
            <div className="w-16 h-2 rounded-full bg-brand-neutral/45" />
            <div className="w-24 h-1.5 rounded-full bg-brand-neutral/30" />
          </div>
        </div>
        <div className="h-[28px] rounded-lg bg-brand-primary border border-ink-frame flex items-center justify-center">
          <span className="text-[10px] font-extrabold text-white">
            Kelola Produk
          </span>
        </div>
      </div>

      {/* Bagian 2 (Tengah): Tombol Kelola Toko -> top 172, height 88 (center y = 332) */}
      <div className="absolute left-[12px] right-[12px] top-[172px] h-[88px] bg-white rounded-xl border-2 border-ink-frame p-2.5 flex flex-col justify-between shadow-[0_3px_0_#18222F]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-brand-secondary-soft border border-brand-secondary flex items-center justify-center text-amber-800 shrink-0">
            <Store className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0 space-y-1">
            <div className="w-14 h-2 rounded-full bg-brand-neutral/45" />
            <div className="w-20 h-1.5 rounded-full bg-brand-neutral/30" />
          </div>
        </div>
        <div className="h-[28px] rounded-lg bg-brand-primary border border-ink-frame flex items-center justify-center">
          <span className="text-[10px] font-extrabold text-white">
            Kelola Toko
          </span>
        </div>
      </div>

      {/* Bagian 3 (Bawah): Tombol Kelola Pegawai -> top 274, height 88 (center y = 434) */}
      <div className="absolute left-[12px] right-[12px] top-[274px] h-[88px] bg-white rounded-xl border-2 border-ink-frame p-2.5 flex flex-col justify-between shadow-[0_3px_0_#18222F]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-neutral-100 border border-brand-neutral/50 flex items-center justify-center text-ink-frame shrink-0">
            <Users className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0 space-y-1">
            <div className="w-16 h-2 rounded-full bg-brand-neutral/45" />
            <div className="w-22 h-1.5 rounded-full bg-brand-neutral/30" />
          </div>
        </div>
        <div className="h-[28px] rounded-lg bg-brand-primary border border-ink-frame flex items-center justify-center">
          <span className="text-[10px] font-extrabold text-white">
            Kelola Pegawai
          </span>
        </div>
      </div>
    </div>
  );
}

export function Screen3Products() {
  const products = [
    { name: "Produk 1 • Kopi Gayo", price: "Rp 85.000" },
    { name: "Produk 2 • Susu Oat", price: "Rp 46.000" },
    { name: "Produk 3 • Matcha", price: "Rp 125.000" },
  ];

  return (
    <div className="w-full h-full bg-[#F3F6F4] flex flex-col">
      <SubScreenHeader title="Kelola Produk" />

      <div className="flex-1 p-2.5 flex flex-col justify-between">
        {/* 3 Daftar Produk Placeholder */}
        <div className="space-y-2">
          {products.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-xl border-2 border-ink-frame p-2 flex items-center justify-between gap-1.5 shadow-[0_2px_0_#18222F]"
            >
              <div className="min-w-0">
                <p className="text-[9.5px] font-extrabold text-ink-frame truncate">
                  {item.name}
                </p>
                <p className="text-[9.5px] font-extrabold text-brand-primary-dark mt-0.5">
                  {item.price}
                </p>
              </div>
              <div className="shrink-0 inline-flex items-center gap-1 bg-brand-secondary border border-ink-frame px-2 py-1 rounded-md">
                <Pencil className="w-2.5 h-2.5 text-ink-frame" />
                <span className="text-[8.5px] font-extrabold text-ink-frame">
                  Edit
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* +1 Bagian Menambah Produk */}
        <div className="rounded-xl border-2 border-dashed border-brand-primary-dark bg-brand-primary-soft p-2.5 flex items-center justify-center gap-1.5">
          <div className="w-5 h-5 rounded-md bg-brand-primary border border-ink-frame text-white flex items-center justify-center">
            <Plus className="w-3.5 h-3.5 stroke-[2.8]" />
          </div>
          <span className="text-[10px] font-extrabold text-ink-frame">
            Tambah Produk
          </span>
        </div>
      </div>
    </div>
  );
}

export function Screen4Stores() {
  const stores = [
    { name: "Toko 1 • Sudirman", meta: "Pusat • Buka" },
    { name: "Toko 2 • Kemang", meta: "Selatan • Buka" },
    { name: "Toko 3 • Braga", meta: "Bandung • Tutup" },
  ];

  return (
    <div className="w-full h-full bg-[#F3F6F4] flex flex-col">
      <SubScreenHeader title="Kelola Toko" />

      <div className="flex-1 p-2.5 flex flex-col justify-between">
        {/* 3 Daftar Toko Placeholder */}
        <div className="space-y-2">
          {stores.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-xl border-2 border-ink-frame p-2 flex items-center justify-between gap-1.5 shadow-[0_2px_0_#18222F]"
            >
              <div className="min-w-0">
                <p className="text-[9.5px] font-extrabold text-ink-frame truncate">
                  {item.name}
                </p>
                <p className="text-[9px] font-bold text-brand-neutral mt-0.5">
                  {item.meta}
                </p>
              </div>
              <div className="shrink-0 inline-flex items-center gap-1 bg-brand-secondary border border-ink-frame px-2 py-1 rounded-md">
                <Pencil className="w-2.5 h-2.5 text-ink-frame" />
                <span className="text-[8.5px] font-extrabold text-ink-frame">
                  Edit
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* +1 Bagian Menambah Toko */}
        <div className="rounded-xl border-2 border-dashed border-brand-primary-dark bg-brand-primary-soft p-2.5 flex items-center justify-center gap-1.5">
          <div className="w-5 h-5 rounded-md bg-brand-primary border border-ink-frame text-white flex items-center justify-center">
            <Plus className="w-3.5 h-3.5 stroke-[2.8]" />
          </div>
          <span className="text-[10px] font-extrabold text-ink-frame">
            Tambah Toko
          </span>
        </div>
      </div>
    </div>
  );
}

export function Screen5Employees() {
  const employees = [
    { name: "Pegawai 1 • Nadia", role: "Kepala Toko" },
    { name: "Pegawai 2 • Rizky", role: "Kasir & Stok" },
    { name: "Pegawai 3 • Dimas", role: "Staf Produk" },
  ];

  return (
    <div className="w-full h-full bg-[#F3F6F4] flex flex-col">
      <SubScreenHeader title="Kelola Pegawai" />

      <div className="flex-1 p-2.5 flex flex-col justify-between">
        {/* 3 Daftar Pegawai Placeholder */}
        <div className="space-y-2">
          {employees.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-xl border-2 border-ink-frame p-2 flex items-center justify-between gap-1.5 shadow-[0_2px_0_#18222F]"
            >
              <div className="min-w-0">
                <p className="text-[9.5px] font-extrabold text-ink-frame truncate">
                  {item.name}
                </p>
                <p className="text-[9px] font-bold text-brand-primary-dark mt-0.5">
                  {item.role}
                </p>
              </div>
              <div className="shrink-0 inline-flex items-center gap-1 bg-brand-secondary border border-ink-frame px-2 py-1 rounded-md">
                <Pencil className="w-2.5 h-2.5 text-ink-frame" />
                <span className="text-[8.5px] font-extrabold text-ink-frame">
                  Edit
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* +1 Bagian Menambah Pegawai */}
        <div className="rounded-xl border-2 border-dashed border-brand-primary-dark bg-brand-primary-soft p-2.5 flex items-center justify-center gap-1.5">
          <div className="w-5 h-5 rounded-md bg-brand-primary border border-ink-frame text-white flex items-center justify-center">
            <Plus className="w-3.5 h-3.5 stroke-[2.8]" />
          </div>
          <span className="text-[10px] font-extrabold text-ink-frame">
            Tambah Pegawai
          </span>
        </div>
      </div>
    </div>
  );
}
