import React from "react";
import { BatteryFull, Signal, Wifi } from "lucide-react";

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

      <section
        id={id}
        aria-label={title}
        tabIndex={-1}
        hidden={!board && !active}
        style={board ? { left, top, width: 206, height: 394 } : undefined}
        className={`overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-green-800 ${board
          ? `absolute rounded-lg border-2 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.05)] ${active ? "border-green-700" : "border-neutral-300"}`
          : `${active ? "flex" : "hidden"} h-dvh min-h-[460px] flex-col bg-[#F8FAF9] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] sm:h-[min(740px,calc(100dvh-7rem))] sm:min-h-[520px] sm:rounded-[42px] sm:border-[8px] sm:border-[#18222F] sm:p-0 sm:shadow-[0_18px_48px_-12px_#18222f55]`}`}
      >
        {!board && (
          <div aria-hidden="true" className="relative hidden h-10 shrink-0 items-center justify-between px-5 pt-1 text-xs font-bold text-neutral-900 sm:flex">
            <span>9:41</span>
            <span className="absolute top-2 left-1/2 h-5 w-[74px] -translate-x-1/2 rounded-full bg-[#18222F]" />
            <span className="flex items-center gap-1">
              <Signal className="size-3.5" />
              <Wifi className="size-3.5" />
              <BatteryFull className="size-4" />
            </span>
          </div>
        )}
        <div className={`@container w-full relative flex flex-col ${board ? "h-[390px]" : "min-h-0 flex-1"}`}>
          {children}
        </div>
        {!board && (
          <div aria-hidden="true" className="hidden h-5 shrink-0 items-center justify-center sm:flex">
            <span className="h-1 w-24 rounded-full bg-[#18222F]" />
          </div>
        )}
      </section>
    </>
  );
}
