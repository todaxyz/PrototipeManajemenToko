import { useEffect, useRef, useState } from "react";
import PhoneFrame from "./components/PhoneFrame";
import {
  Screen1Login,
  Screen2Home,
  Screen3Products,
  Screen4Stores,
  Screen5Employees,
} from "./components/PrototypeScreens";

const BOARD_WIDTH = 1404; // 1360 canvas + 24 inner frame + 20 outer border/shadow
const BOARD_HEIGHT = 704;

export default function App() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const updateScale = () => {
      const availableWidth = el.clientWidth;
      const nextScale = Math.min(1, availableWidth / BOARD_WIDTH);
      setScale(nextScale);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#36D6B3] flex flex-col items-center justify-center px-4 sm:px-8 py-8 overflow-x-hidden">
      <div
        ref={wrapperRef}
        className="w-full max-w-[1404px] flex justify-center"
        style={{ height: Math.round(BOARD_HEIGHT * scale) }}
      >
        {/* Artboard Skala Proporsional */}
        <div
          style={{
            width: BOARD_WIDTH,
            height: BOARD_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: "top center",
          }}
          className="relative shrink-0"
        >
          {/* Offset Kartu Kuning di Belakang Kanan-Bawah (Secondary #FFCC00) */}
          <div
            style={{
              left: 20,
              top: 20,
              width: BOARD_WIDTH - 20,
              height: BOARD_HEIGHT - 20,
            }}
            className="absolute rounded-[18px] bg-brand-secondary border-[3.5px] border-ink-frame"
          />

          {/* Jendela Utama Prototype UI/UX Board */}
          <div
            style={{
              left: 0,
              top: 0,
              width: BOARD_WIDTH - 20,
              height: BOARD_HEIGHT - 20,
            }}
            className="absolute rounded-[18px] bg-ink-frame border-[3.5px] border-ink-frame overflow-hidden flex flex-col"
          >
            {/* Bar Atas Jendela (Window Chrome + Legenda Warna) */}
            <div className="h-[44px] shrink-0 bg-ink-frame px-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#36D6B3]" />
                  <span className="w-3.5 h-3.5 rounded-full bg-[#36D6B3]" />
                  <span className="w-3.5 h-3.5 rounded-full bg-[#36D6B3]" />
                </div>
                <span className="ml-2 text-xs font-bold tracking-wide text-white/90">
                  UI/UX Prototype Wireflow &mdash; Manajemen Toko dan Produk (5 Halaman)
                </span>
              </div>

              {/* Legenda Palet Warna Spesifikasi */}
              <div className="flex items-center gap-3 text-[11px] font-semibold text-white/85">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-primary border border-white/40" />
                  Primary #34C759
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-neutral border border-white/40" />
                  Netral #A3A3A3
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-secondary border border-white/40" />
                  Secondary #FFCC00
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-accent border border-white/40" />
                  Accent #E43B2D
                </span>
              </div>
            </div>

            {/* Bingkai Abu-Abu Dalam + Kanvas Kertas Dot-Grid (1360 x 620) */}
            <div className="flex-1 bg-[#EAECEF] p-[8.5px]">
              <div className="w-[1360px] h-[616px] prototype-dot-grid rounded-[8px] relative overflow-hidden">
                {/* Lapisan Garis & Panah Alur Prototipe (SVG Presisi) */}
                <svg
                  viewBox="0 0 1360 616"
                  className="absolute inset-0 w-full h-full pointer-events-none z-20"
                >
                  {/* ====== ALUR KEMBALI (MERAH PUTUS-PUTUS) ====== */}
                  {/* Kembali dari Halaman 2 (kiri atas) ke Halaman 1 */}
                  <line
                    x1="309"
                    y1="143"
                    x2="262"
                    y2="143"
                    stroke="#E43B2D"
                    strokeWidth="2.4"
                    strokeDasharray="5 4"
                  />
                  <polygon points="253,143 263,137.5 263,148.5" fill="#E43B2D" />

                  {/* Jalur Balik Atas dari Tombol Kembali Hal 3, 4, 5 menuju Hal 2 */}
                  <path
                    d="M 1120 92 L 1120 26 L 506 26 L 506 83"
                    fill="none"
                    stroke="#E43B2D"
                    strokeWidth="2.2"
                    strokeDasharray="5 4"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="854"
                    y1="92"
                    x2="854"
                    y2="26"
                    stroke="#E43B2D"
                    strokeWidth="2.2"
                    strokeDasharray="5 4"
                  />
                  <line
                    x1="588"
                    y1="92"
                    x2="588"
                    y2="26"
                    stroke="#E43B2D"
                    strokeWidth="2.2"
                    strokeDasharray="5 4"
                  />
                  <polygon points="506,92 500.5,82 511.5,82" fill="#E43B2D" />

                  {/* Badge Label Jalur Kembali Atas */}
                  <g transform="translate(742, 14)">
                    <rect
                      x="0"
                      y="0"
                      width="148"
                      height="22"
                      rx="11"
                      fill="#FDEDEB"
                      stroke="#E43B2D"
                      strokeWidth="1.5"
                    />
                    <text
                      x="74"
                      y="14.5"
                      textAnchor="middle"
                      fill="#E43B2D"
                      fontSize="9.5"
                      fontWeight="800"
                    >
                      Alur Tombol Kembali &rarr; Hal 2
                    </text>
                  </g>

                  {/* ====== ALUR UTAMA MAJU (GARIS SIKU HITAM TEGAS) ====== */}

                  {/* 1) Halaman 1 (Tombol Masuk y=465) -> Halaman 2 */}
                  <circle cx="253" cy="465" r="4.5" fill="#34C759" stroke="#18222F" strokeWidth="2" />
                  <path
                    d="M 257 465 L 281 465 L 281 302 L 300 302"
                    fill="none"
                    stroke="#18222F"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <polygon points="309,302 298,295.5 298,308.5" fill="#18222F" />

                  {/* 2) Halaman 2 (Kelola Produk y=230) -> Halaman 3 */}
                  <circle cx="519" cy="230" r="4.5" fill="#34C759" stroke="#18222F" strokeWidth="2" />
                  <line
                    x1="523"
                    y1="230"
                    x2="566"
                    y2="230"
                    stroke="#18222F"
                    strokeWidth="3"
                  />
                  <polygon points="575,230 564,223.5 564,236.5" fill="#18222F" />

                  {/* 3) Halaman 2 (Kelola Toko y=332) -> Halaman 4 */}
                  <circle cx="519" cy="332" r="4.5" fill="#FFCC00" stroke="#18222F" strokeWidth="2" />
                  <path
                    d="M 523 332 L 551 332 L 551 548 L 813 548 L 813 302 L 832 302"
                    fill="none"
                    stroke="#18222F"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <polygon points="841,302 830,295.5 830,308.5" fill="#18222F" />
                  <g transform="translate(625, 536)">
                    <rect
                      x="0"
                      y="0"
                      width="114"
                      height="22"
                      rx="11"
                      fill="#FFF9E0"
                      stroke="#18222F"
                      strokeWidth="1.8"
                    />
                    <text
                      x="57"
                      y="14.5"
                      textAnchor="middle"
                      fill="#18222F"
                      fontSize="9.5"
                      fontWeight="800"
                    >
                      Klik Kelola Toko
                    </text>
                  </g>

                  {/* 4) Halaman 2 (Kelola Pegawai y=434) -> Halaman 5 */}
                  <circle cx="519" cy="434" r="4.5" fill="#34C759" stroke="#18222F" strokeWidth="2" />
                  <path
                    d="M 523 434 L 535 434 L 535 586 L 1079 586 L 1079 302 L 1098 302"
                    fill="none"
                    stroke="#18222F"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <polygon points="1107,302 1096,295.5 1096,308.5" fill="#18222F" />
                  <g transform="translate(866, 574)">
                    <rect
                      x="0"
                      y="0"
                      width="128"
                      height="22"
                      rx="11"
                      fill="#EAF9EE"
                      stroke="#18222F"
                      strokeWidth="1.8"
                    />
                    <text
                      x="64"
                      y="14.5"
                      textAnchor="middle"
                      fill="#18222F"
                      fontSize="9.5"
                      fontWeight="800"
                    >
                      Klik Kelola Pegawai
                    </text>
                  </g>
                </svg>

                {/* ====== 5 BINGKAI PONSEL PROTOTIPE UI/UX ====== */}
                <PhoneFrame
                  left={43}
                  top={92}
                  stepNumber="1"
                  stepTitle="Halaman Masuk"
                >
                  <Screen1Login />
                </PhoneFrame>

                <PhoneFrame
                  left={309}
                  top={92}
                  stepNumber="2"
                  stepTitle="Halaman Utama"
                >
                  <Screen2Home />
                </PhoneFrame>

                <PhoneFrame
                  left={575}
                  top={92}
                  stepNumber="3"
                  stepTitle="Kelola Produk"
                >
                  <Screen3Products />
                </PhoneFrame>

                <PhoneFrame
                  left={841}
                  top={92}
                  stepNumber="4"
                  stepTitle="Kelola Toko"
                >
                  <Screen4Stores />
                </PhoneFrame>

                <PhoneFrame
                  left={1107}
                  top={92}
                  stepNumber="5"
                  stepTitle="Kelola Pegawai"
                >
                  <Screen5Employees />
                </PhoneFrame>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
