import React from "react";

interface ArtboardFrameProps {
  left: number;
  top: number;
  title: string;
  children: React.ReactNode;
}

export default function ArtboardFrame({
  left,
  top,
  title,
  children,
}: ArtboardFrameProps) {
  return (
    <>
      {/* Nama Frame Halaman ala Kanvas Figma */}
      <div
        style={{ left: left + 20, top: top - 24, width: 166 }}
        className="absolute text-[11px] font-bold text-neutral-500 tracking-tight truncate"
      >
        {title}
      </div>

      {/* Artboard Halaman Datar Tanpa Bingkai Handphone */}
      <div
        style={{ left, top, width: 206, height: 394 }}
        className="absolute bg-white border-2 border-neutral-300 rounded-lg shadow-[0_4px_16px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col"
      >
        <div className="w-[202px] h-[390px] relative flex flex-col">
          {children}
        </div>
      </div>
    </>
  );
}
