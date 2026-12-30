import { Home, Wallet, Grid2x2, Bell, User } from 'lucide-react';
import type { Language, TabId } from '../../types/civicard';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  unreadCount: number;
  language: Language;
  darkMode: boolean;
}

const TABS: {
  id: TabId;
  labelEn: string;
  labelFr: string;
  icon: typeof Home;
}[] = [
  { id: 'home', labelEn: 'Home', labelFr: 'Accueil', icon: Home },
  { id: 'wallet', labelEn: 'Wallet', labelFr: 'Portefeuille', icon: Wallet },
  { id: 'services', labelEn: 'Services', labelFr: 'Services', icon: Grid2x2 },
  { id: 'inbox', labelEn: 'Inbox', labelFr: 'Boîte', icon: Bell },
  { id: 'profile', labelEn: 'Profile', labelFr: 'Profil', icon: User },
];

export function BottomNav({
  activeTab,
  onSelectTab,
  unreadCount,
  language,
  darkMode,
}: BottomNavProps) {
  const activeIndex = Math.max(
    0,
    TABS.findIndex((t) => t.id === activeTab)
  );

  return (
    <div
      className={`lg:hidden relative z-20 shrink-0 px-3 pt-1.5 pb-1.5 backdrop-blur-xl border-t ${
        darkMode
          ? 'bg-[#0b081b]/75 border-violet-500/20'
          : 'bg-white/75 border-violet-200/70'
      }`}
    >
      <nav
        aria-label="Mobile Navigation"
        className={`relative grid grid-cols-5 items-center rounded-2xl p-1 backdrop-blur-xl ${
          darkMode
            ? 'bg-white/5 ring-1 ring-violet-400/20'
            : 'bg-white/90 ring-1 ring-violet-200/80 shadow-md shadow-violet-950/10'
        }`}
      >
        {/* Sliding Active Pill Indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 shadow-lg shadow-violet-600/35 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            width: 'calc((100% - 0.5rem) / 5)',
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        />

        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`relative z-10 flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all duration-200 active:scale-92 cursor-pointer ${
                isActive
                  ? 'text-white'
                  : darkMode
                  ? 'text-slate-400 hover:text-slate-200'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <div className="relative">
                <Icon
                  className={`w-4 h-4 transition-all duration-300 ${
                    isActive
                      ? 'scale-110 -translate-y-0.5 stroke-[2.3]'
                      : 'stroke-[1.9]'
                  }`}
                />
                {tab.id === 'inbox' && unreadCount > 0 && (
                  <span
                    className={`absolute -top-1.5 -right-2.5 min-w-[15px] h-[15px] px-1 rounded-full text-[9px] font-bold flex items-center justify-center shadow-xs transition-transform duration-200 ${
                      isActive
                        ? 'bg-white text-rose-600 scale-105'
                        : 'bg-gradient-to-r from-rose-500 to-pink-600 text-white animate-pulse'
                    }`}
                  >
                    {unreadCount}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] mt-0.5 tracking-tight transition-all duration-200 ${
                  isActive ? 'font-bold' : 'font-medium'
                }`}
              >
                {language === 'en' ? tab.labelEn : tab.labelFr}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
