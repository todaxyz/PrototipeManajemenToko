import { ArrowLeft, Sparkles } from "lucide-react";

interface TopHeaderProps {
  onBack: () => void;
  backAriaLabel?: string;
  welcomeText?: string;
  userName?: string;
  pageTitle?: string;
  pageSubtitle?: string;
}

export default function TopHeader({
  onBack,
  backAriaLabel = "Kembali",
  welcomeText = "Selamat Datang",
  userName,
  pageTitle,
  pageSubtitle,
}: TopHeaderProps) {
  return (
    <header className="bg-brand-primary text-white shadow-sm">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
        {/* Top Row: Left Red Back Button + Text, Right Welcome Text */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBack}
              aria-label={backAriaLabel}
              className="inline-flex items-center gap-2 bg-brand-accent hover:bg-brand-accent-dark active:scale-[0.98] text-white font-semibold text-sm px-3.5 py-2 rounded-xl shadow-xs transition-all border border-white/20"
            >
              <span className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center">
                <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
              </span>
              <span>Kembali</span>
            </button>
          </div>

          <div className="text-right">
            <div className="inline-flex items-center gap-1.5 bg-white/18 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-brand-secondary fill-brand-secondary" />
              <span className="text-xs sm:text-sm font-bold tracking-tight text-white">
                {welcomeText}
                {userName?.trim() ? `, ${userName.trim()}` : ""}
              </span>
            </div>
          </div>
        </div>

        {/* Optional Contextual Page Title Banner Inside Primary Header */}
        {pageTitle && (
          <div className="mt-4 pt-3.5 border-t border-white/20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-1">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                {pageTitle}
              </h1>
              {pageSubtitle && (
                <p className="text-xs sm:text-sm text-white/90 mt-0.5">
                  {pageSubtitle}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
