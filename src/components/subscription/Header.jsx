import { useTranslation } from "react-i18next";
import LanguageSelector from "./LanguageSelector";

export default function Header() {
  const { t } = useTranslation();

  return (
    <header
      aria-label={t("header.navigation", "Site Header")}
      className="fixed top-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-xs border-b border-slate-200/90 shadow-2xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
        <a
          href="https://www.ifaceh.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md"
        >
          <span className="font-bold text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-slate-800 transition-colors">
            Interface <span className="text-indigo-600">Hub</span>
          </span>
        </a>

        <div className="flex items-center gap-3 shrink-0">
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
}