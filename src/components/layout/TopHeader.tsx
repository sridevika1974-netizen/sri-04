import { Moon, Sun, Globe } from 'lucide-react';
import { MapleLeafIcon } from '../common/MapleLeafIcon';
import type { Language } from '../../types/civicard';

interface TopHeaderProps {
  language: Language;
  onToggleLanguage: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function TopHeader({
  language,
  onToggleLanguage,
  darkMode,
  onToggleDarkMode,
}: TopHeaderProps) {
  return (
    <header
      className={`shrink-0 px-4 py-3 border-b flex items-center justify-between z-10 transition-colors ${
        darkMode
          ? 'bg-slate-950 border-slate-800/80'
          : 'bg-white border-slate-200/80'
      }`}
    >
      {/* Brand */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-[#d80621] text-white flex items-center justify-center shadow-sm shadow-red-600/30">
          <MapleLeafIcon className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-base tracking-tight leading-none">
              CiviCard
            </span>
            <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-red-500/15 text-[#d80621] dark:text-red-400">
              CA
            </span>
          </div>
          <p
            className={`text-[10px] leading-tight mt-0.5 ${
              darkMode ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {language === 'en' ? 'Government of Canada' : 'Gouvernement du Canada'}
          </p>
        </div>
      </div>

      {/* Controls: EN/FR & Theme */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleLanguage}
          aria-label="Switch language"
          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
            darkMode
              ? 'bg-slate-800 hover:bg-slate-700 text-slate-200'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
        >
          <Globe className="w-3.5 h-3.5 text-[#d80621]" />
          <span>{language === 'en' ? 'FR' : 'EN'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleDarkMode}
          aria-label="Toggle theme"
          className={`p-2 rounded-full transition-colors cursor-pointer ${
            darkMode
              ? 'bg-slate-800 hover:bg-slate-700 text-amber-400'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
}
