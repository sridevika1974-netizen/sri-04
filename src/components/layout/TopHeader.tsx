import { Moon, Sun, Globe, Menu } from 'lucide-react';
import { MapleLeafIcon } from '../common/MapleLeafIcon';
import type { Language } from '../../types/civicard';

interface TopHeaderProps {
  language: Language;
  onToggleLanguage: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenMenu?: () => void;
}

export function TopHeader({
  language,
  onToggleLanguage,
  darkMode,
  onToggleDarkMode,
  onOpenMenu,
}: TopHeaderProps) {
  return (
    <header
      className={`relative z-20 shrink-0 px-4 py-3 border-b flex items-center justify-between backdrop-blur-xl transition-colors ${
        darkMode
          ? 'bg-[#0c091e]/75 border-violet-500/20'
          : 'bg-white/80 border-violet-200/70 shadow-sm shadow-violet-950/5'
      }`}
    >
      {/* Brand + Optional Sidebar Trigger */}
      <div className="flex items-center gap-2">
        {onOpenMenu && (
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label={language === 'en' ? 'Open navigation menu' : 'Ouvrir le menu'}
            className={`lg:hidden btn-press p-2 rounded-xl backdrop-blur-md cursor-pointer ${
              darkMode
                ? 'bg-white/10 hover:bg-white/15 text-slate-100 ring-1 ring-white/15'
                : 'bg-white/80 hover:bg-white text-slate-700 ring-1 ring-slate-200/80 shadow-xs'
            }`}
          >
            <Menu className="w-4 h-4" />
          </button>
        )}

        <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white flex items-center justify-center shadow-lg shadow-violet-600/35 ring-1 ring-white/30">
          <MapleLeafIcon className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-display font-extrabold text-base tracking-tight leading-none bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 dark:from-violet-400 dark:via-sky-400 dark:to-cyan-300 bg-clip-text text-transparent">
              CiviCard
            </span>
            <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-md bg-gradient-to-r from-violet-500/20 to-blue-500/20 text-violet-700 dark:text-sky-300 ring-1 ring-violet-500/25">
              CA
            </span>
          </div>
          <p
            className={`text-[10px] font-medium leading-tight mt-0.5 ${
              darkMode ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {language === 'en' ? 'Government of Canada' : 'Gouvernement du Canada'}
          </p>
        </div>
      </div>

      {/* Controls: Status Pill, EN/FR & Theme */}
      <div className="flex items-center gap-1.5">
        <span
          className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold mr-1 ${
            darkMode
              ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/25'
              : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          {language === 'en' ? 'GCKey Online' : 'CléGC en ligne'}
        </span>

        <button
          type="button"
          onClick={onToggleLanguage}
          aria-label="Switch language"
          className={`btn-press flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md cursor-pointer ${
            darkMode
              ? 'bg-white/10 hover:bg-white/15 text-slate-100 ring-1 ring-white/15'
              : 'bg-white/80 hover:bg-white text-slate-700 ring-1 ring-slate-200/80 shadow-xs'
          }`}
        >
          <Globe className="w-3.5 h-3.5 text-rose-500" />
          <span>{language === 'en' ? 'FR' : 'EN'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleDarkMode}
          aria-label={
            darkMode
              ? language === 'en'
                ? 'Switch to light theme'
                : 'Passer au thème clair'
              : language === 'en'
              ? 'Switch to dark theme'
              : 'Passer au thème sombre'
          }
          aria-pressed={darkMode}
          title={
            darkMode
              ? language === 'en'
                ? 'Light mode'
                : 'Mode clair'
              : language === 'en'
              ? 'Dark mode'
              : 'Mode sombre'
          }
          className={`btn-press flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md cursor-pointer ${
            darkMode
              ? 'bg-amber-400/15 hover:bg-amber-400/25 text-amber-300 ring-1 ring-amber-400/30'
              : 'bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 ring-1 ring-indigo-500/20'
          }`}
        >
          <span className="transition-transform duration-300">
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </span>
          <span>
            {darkMode
              ? language === 'en'
                ? 'Light'
                : 'Clair'
              : language === 'en'
              ? 'Dark'
              : 'Sombre'}
          </span>
        </button>
      </div>
    </header>
  );
}
