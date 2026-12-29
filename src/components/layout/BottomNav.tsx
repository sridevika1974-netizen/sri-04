import { Home, Wallet, Grid2x2, Bell } from 'lucide-react';
import type { Language, TabId } from '../../types/civicard';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  unreadCount: number;
  language: Language;
  darkMode: boolean;
}

export function BottomNav({
  activeTab,
  onSelectTab,
  unreadCount,
  language,
  darkMode,
}: BottomNavProps) {
  const tabs: {
    id: TabId;
    labelEn: string;
    labelFr: string;
    icon: typeof Home;
  }[] = [
    { id: 'home', labelEn: 'Home', labelFr: 'Accueil', icon: Home },
    { id: 'wallet', labelEn: 'Wallet', labelFr: 'Portefeuille', icon: Wallet },
    { id: 'services', labelEn: 'Services', labelFr: 'Services', icon: Grid2x2 },
    { id: 'inbox', labelEn: 'Inbox', labelFr: 'Boîte', icon: Bell },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className={`shrink-0 border-t px-2 py-1.5 flex items-center justify-around z-10 transition-colors ${
        darkMode
          ? 'bg-slate-900/95 border-slate-800'
          : 'bg-white border-slate-200'
      }`}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all cursor-pointer ${
              isActive
                ? 'text-[#d80621]'
                : darkMode
                ? 'text-slate-400 hover:text-slate-200'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className="relative">
              <Icon
                className={`w-5 h-5 transition-transform ${
                  isActive ? 'scale-110 stroke-[2.4]' : 'stroke-[1.8]'
                }`}
              />
              {tab.id === 'inbox' && unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#d80621] text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </div>
            <span
              className={`text-[10px] mt-1 font-medium ${
                isActive ? 'font-bold' : ''
              }`}
            >
              {language === 'en' ? tab.labelEn : tab.labelFr}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
