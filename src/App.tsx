import { useEffect, useRef, useState } from "react";
import ArtboardFrame from "./components/ArtboardFrame";
import {
  Screen1Login,
  Screen2Home,
  Screen3Products,
  Screen4Stores,
  Screen5Employees,
} from "./components/PrototypeScreens";

const CANVAS_WIDTH = 1350;
const CANVAS_HEIGHT = 590;

export default function App() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const updateScale = () => {
      const availableWidth = el.clientWidth;
      const nextScale = Math.min(1, availableWidth / CANVAS_WIDTH);
      setScale(nextScale);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen w-full prototype-dot-grid flex items-center justify-center px-4 py-6 overflow-x-hidden">
      <div
        ref={wrapperRef}
        className="w-full max-w-[1350px] flex justify-center"
        style={{ height: Math.round(CANVAS_HEIGHT * scale) }}
      >
        <div
          style={{
            width: CANVAS_WIDTH,
            height: CANVAS_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: "top center",
          }}
          className="relative shrink-0"
        >
          {/* Garis Konektor Alur Prototipe (SVG Presisi) */}
          <svg
            viewBox="0 0 1350 590"
            className="absolute inset-0 w-full h-full pointer-events-none z-20"
          >
            {/* ====== ALUR KEMBALI (MERAH PUTUS-PUTUS) ====== */}
            {/* Kembali dari Halaman 2 (kiri atas) ke Halaman 1 */}
            <line
              x1="306"
              y1="129"
              x2="255"
              y2="129"
              stroke="#E43B2D"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <polygon points="246,129 256,124 256,134" fill="#E43B2D" />

            {/* Jalur Balik Atas dari Tombol Kembali Hal 3, 4, 5 menuju Hal 2 */}
            <path
              d="M 1116 100 L 1116 34 L 498 34 L 498 91"
              fill="none"
              stroke="#E43B2D"
              strokeWidth="2"
              strokeDasharray="5 4"
              strokeLinejoin="round"
            />
            <line
              x1="850"
              y1="100"
              x2="850"
              y2="34"
              stroke="#E43B2D"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <line
              x1="584"
              y1="100"
              x2="584"
              y2="34"
              stroke="#E43B2D"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <polygon points="498,100 493,90 503,90" fill="#E43B2D" />

            {/* ====== ALUR UTAMA MAJU (GARIS SIKU PROTOTIPE) ====== */}
            {/* 1) Halaman 1 (Tombol Masuk y=451) -> Halaman 2 */}
            <circle cx="246" cy="451" r="4" fill="#34C759" stroke="#18222F" strokeWidth="1.8" />
            <path
              d="M 250 451 L 276 451 L 276 297 L 297 297"
              fill="none"
              stroke="#18222F"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon points="306,297 296,291.5 296,302.5" fill="#18222F" />

            {/* 2) Halaman 2 (Kelola Produk y=216) -> Halaman 3 */}
            <circle cx="512" cy="216" r="4" fill="#34C759" stroke="#18222F" strokeWidth="1.8" />
            <line
              x1="516"
              y1="216"
              x2="563"
              y2="216"
              stroke="#18222F"
              strokeWidth="2.5"
            />
            <polygon points="572,216 562,210.5 562,221.5" fill="#18222F" />

            {/* 3) Halaman 2 (Kelola Toko y=318) -> Halaman 4 */}
            <circle cx="512" cy="318" r="4" fill="#FFCC00" stroke="#18222F" strokeWidth="1.8" />
            <path
              d="M 516 318 L 544 318 L 544 528 L 808 528 L 808 297 L 829 297"
              fill="none"
              stroke="#18222F"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon points="838,297 828,291.5 828,302.5" fill="#18222F" />

            {/* 4) Halaman 2 (Kelola Pegawai y=420) -> Halaman 5 */}
            <circle cx="512" cy="420" r="4" fill="#34C759" stroke="#18222F" strokeWidth="1.8" />
            <path
              d="M 516 420 L 528 420 L 528 562 L 1074 562 L 1074 297 L 1095 297"
              fill="none"
              stroke="#18222F"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon points="1104,297 1094,291.5 1094,302.5" fill="#18222F" />
          </svg>

          {/* ====== 5 ARTBOARD HALAMAN PROTOTIPE (TANPA BINGKAI HP) ====== */}
          <ArtboardFrame left={40} top={100} title="Halaman 1 — Masuk Aplikasi">
            <Screen1Login />
          </ArtboardFrame>

          <ArtboardFrame left={306} top={100} title="Halaman 2 — Halaman Utama">
            <Screen2Home />
          </ArtboardFrame>

          <ArtboardFrame left={572} top={100} title="Halaman 3 — Kelola Produk">
            <Screen3Products />
          </ArtboardFrame>

          <ArtboardFrame left={838} top={100} title="Halaman 4 — Kelola Toko">
            <Screen4Stores />
          </ArtboardFrame>

          <ArtboardFrame left={1104} top={100} title="Halaman 5 — Kelola Pegawai">
            <Screen5Employees />
          </ArtboardFrame>
        </div>
      </div>
    </div>
  );
}
