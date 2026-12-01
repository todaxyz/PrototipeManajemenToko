import React from "react";

interface PhoneFrameProps {
  left: number;
  top: number;
  stepNumber: string;
  stepTitle: string;
  children: React.ReactNode;
}

export default function PhoneFrame({
  left,
  top,
  stepNumber,
  stepTitle,
  children,
}: PhoneFrameProps) {
  return (
    <>
      {/* Label Halaman di Atas Bingkai Ponsel */}
      <div
        style={{ left: left + 26, top: top - 35, width: 160 }}
        className="absolute flex items-center gap-1.5 bg-white border-2 border-ink-frame rounded-full px-2.5 py-0.5 shadow-[2px_2px_0px_#18222F]"
      >
        <span className="w-4 h-4 rounded-full bg-brand-primary text-white text-[9px] font-extrabold flex items-center justify-center shrink-0">
          {stepNumber}
        </span>
        <span className="text-[10px] font-extrabold text-ink-frame truncate">
          {stepTitle}
        </span>
      </div>

      {/* Bodi Ponsel Gaya Prototype Illustration */}
      <div
        style={{ left, top, width: 210, height: 420 }}
        className="absolute bg-ink-frame rounded-[14px] p-[4px] flex flex-col shadow-[0_10px_24px_-10px_rgba(24,34,47,0.28)]"
      >
        {/* Bezel Atas & Kamera Tengah */}
        <div className="h-[20px] shrink-0 bg-ink-frame flex items-center justify-center">
          <div className="w-[7px] h-[7px] rounded-full bg-white" />
        </div>

        {/* Area Layar (202 x 390) */}
        <div className="w-[202px] h-[390px] shrink-0 bg-[#F6F8F7] rounded-[6px] overflow-hidden flex flex-col relative">
          {children}
        </div>

        {/* Bezel Bawah */}
        <div className="h-[2px] shrink-0 bg-ink-frame" />
      </div>
    </>
  );
}
