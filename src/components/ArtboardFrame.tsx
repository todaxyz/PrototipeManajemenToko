import React from "react";

interface ArtboardFrameProps {
  id: string;
  left: number;
  top: number;
  title: string;
  active: boolean;
  board: boolean;
  children: React.ReactNode;
}

export default function ArtboardFrame({
  id,
  left,
  top,
  title,
  active,
  board,
  children,
}: ArtboardFrameProps) {
  return (
    <>
      {/* Nama Frame Halaman ala Kanvas Figma */}
      {board && <div
        style={{ left: left + 20, top: top - 24, width: 166 }}
        className={`absolute text-[11px] font-bold tracking-tight truncate ${active ? "text-green-800" : "text-neutral-600"}`}
      >
        {title}
      </div>}

      {/* Artboard Halaman Datar Tanpa Bingkai Handphone */}
      <section
        id={id}
        aria-label={title}
        tabIndex={-1}
        hidden={!board && !active}
        style={board ? { left, top, width: 206, height: 394 } : undefined}
        className={`bg-white border-2 rounded-lg shadow-[0_4px_16px_rgba(0,0,0,0.05)] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800 ${board ? "absolute" : ""} ${active ? "border-green-700" : "border-neutral-300"}`}
      >
        <div className={`@container w-full relative flex flex-col ${board ? "h-[390px]" : ""}`}>
          {children}
        </div>
      </section>
    </>
  );
}
