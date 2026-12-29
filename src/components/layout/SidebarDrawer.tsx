import { useEffect } from 'react';
import {
  X,
  Home,
  Wallet,
  Grid2x2,
  Bell,
  User,
  FileEdit,
  Globe,
  Moon,
  Sun,
  LogOut,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { MapleLeafIcon } from '../common/MapleLeafIcon';
import type { Language, TabId } from '../../types/civicard';

interface SidebarDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  unreadCount: number;
  language: Language;
  onToggleLanguage: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  citizenName: string;
  citizenProvince: string;
  onOpenCitizenForm: () => void;
  onSignOut: () => void;
}

const NAV_ITEMS: {
  id: TabId;
  labelEn: string;
  labelFr: string;
  descEn: string;
  descFr: string;
  icon: typeof Home;
  gradient: string;
}[] = [
  {
    id: 'home',
    labelEn: 'Home Dashboard',
    labelFr: 'Tableau de bord',
    descEn: 'Overview, deposits & alerts',
    descFr: 'Aperçu, dépôts et alertes',
    icon: Home,
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    id: 'wallet',
    labelEn: 'Digital Wallet',
    labelFr: 'Portefeuille numérique',
    descEn: 'ID, OHIP, Passport & SIN',
    descFr: 'ID, OHIP, Passeport et NAS',
    icon: Wallet,
    gradient: 'from-indigo-500 to-violet-600',
  },
  {
    id: 'services',
    labelEn: 'Gov Services',
    labelFr: 'Services gouv.',
    descEn: 'Browse, compare & apply',
    descFr: 'Explorer, comparer et postuler',
    icon: Grid2x2,
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'inbox',
    labelEn: 'Notification Center',
    labelFr: 'Centre de notifications',
    descEn: 'Official GCKey messages',
    descFr: 'Messages officiels CléGC',
    icon: Bell,
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 'profile',
    labelEn: 'Profile & Settings',
    labelFr: 'Profil et paramètres',
    descEn: 'Account & preferences',
    descFr: 'Compte et préférences',
    icon: User,
    gradient: 'from-cyan-500 to-blue-600',
  },
];

export function SidebarDrawer({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
  unreadCount,
  language,
  onToggleLanguage,
  darkMode,
  onToggleDarkMode,
  citizenName,
  citizenProvince,
  onOpenCitizenForm,
  onSignOut,
}: SidebarDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const initials = citizenName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  const handleNavigate = (tab: TabId) => {
    onSelectTab(tab);
    onClose();
  };

  return (
    <div
      aria-hidden={!isOpen}
      className={`absolute inset-0 z-40 transition-all duration-300 ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      {/* Blurred Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 backdrop-blur-sm transition-opacity duration-300 ${
          darkMode ? 'bg-black/65' : 'bg-slate-900/40'
        } ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Sliding Drawer Panel */}
      <aside
        aria-label={language === 'en' ? 'Main Sidebar' : 'Menu latéral'}
        className={`relative h-full w-[82%] max-w-[318px] flex flex-col border-r shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } ${
          darkMode
            ? 'bg-[#0e1122]/95 border-white/10 text-slate-100 shadow-black/80'
            : 'bg-white/95 border-slate-200/80 text-slate-900 shadow-indigo-950/20'
        } backdrop-blur-2xl`}
      >
        {/* Drawer Header */}
        <div
          className={`relative px-4 pt-4 pb-4 border-b overflow-hidden ${
            darkMode ? 'border-white/10' : 'border-slate-200/70'
          }`}
        >
          <div className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-rose-500/20 to-indigo-500/20 blur-2xl" />

          <div className="relative flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white flex items-center justify-center shadow-md shadow-violet-600/35">
                <MapleLeafIcon className="w-4 h-4" />
              </div>
              <span className="font-display font-extrabold text-sm tracking-tight bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 dark:from-violet-400 dark:via-sky-400 dark:to-cyan-300 bg-clip-text text-transparent">
                CiviCard Menu
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={language === 'en' ? 'Close menu' : 'Fermer le menu'}
              className={`p-1.5 rounded-xl transition-all duration-200 hover:rotate-90 active:scale-90 cursor-pointer ${
                darkMode
                  ? 'bg-white/10 hover:bg-white/15 text-slate-300'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Citizen Mini Card */}
          <div
            className={`relative flex items-center gap-3 p-2.5 rounded-2xl border ${
              darkMode
                ? 'bg-violet-500/10 border-violet-400/20'
                : 'bg-gradient-to-br from-violet-100/80 via-white to-sky-100/80 border-violet-200/80 shadow-xs'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white font-display font-bold text-sm flex items-center justify-center shadow-md shadow-violet-600/25 shrink-0">
              {initials || 'CA'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold truncate">{citizenName}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="w-3 h-3" />
                  GCKey
                </span>
                <span
                  className={`text-[10px] ${
                    darkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  • {citizenProvince}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-3 py-3 space-y-1.5">
          <p
            className={`px-2 pb-1 text-[10px] font-bold uppercase tracking-wider ${
              darkMode ? 'text-slate-400' : 'text-slate-400'
            }`}
          >
            {language === 'en' ? 'Navigation' : 'Navigation'}
          </p>

          {NAV_ITEMS.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                style={{
                  transitionDelay: isOpen ? `${index * 35}ms` : '0ms',
                }}
                className={`group w-full flex items-center gap-3 p-2.5 rounded-2xl text-left transition-all duration-300 cursor-pointer ${
                  isOpen
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 -translate-x-3'
                } ${
                  isActive
                    ? darkMode
                      ? 'bg-white/12 ring-1 ring-white/20 shadow-md shadow-black/20'
                      : 'bg-gradient-to-r from-rose-50 via-white to-indigo-50 ring-1 ring-rose-200/80 shadow-sm'
                    : darkMode
                    ? 'hover:bg-white/5 text-slate-300'
                    : 'hover:bg-slate-100/80 text-slate-700'
                }`}
              >
                <div
                  className={`relative w-9 h-9 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                    isActive
                      ? `bg-gradient-to-br ${item.gradient} text-white shadow-md`
                      : darkMode
                      ? 'bg-white/8 text-slate-300'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.id === 'inbox' && unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-white dark:ring-[#0e1122]">
                      {unreadCount}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-xs font-bold leading-tight ${
                      isActive
                        ? darkMode
                          ? 'text-white'
                          : 'text-slate-900'
                        : ''
                    }`}
                  >
                    {language === 'en' ? item.labelEn : item.labelFr}
                  </p>
                  <p
                    className={`text-[10px] truncate mt-0.5 ${
                      darkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {language === 'en' ? item.descEn : item.descFr}
                  </p>
                </div>

                <ChevronRight
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isActive
                      ? 'text-rose-500 translate-x-0.5'
                      : 'opacity-0 group-hover:opacity-60 group-hover:translate-x-0.5'
                  }`}
                />
              </button>
            );
          })}

          {/* Quick Actions */}
          <div className="pt-3 mt-2 border-t border-slate-200/60 dark:border-white/10 space-y-1.5">
            <p
              className={`px-2 pb-1 text-[10px] font-bold uppercase tracking-wider ${
                darkMode ? 'text-slate-400' : 'text-slate-400'
              }`}
            >
              {language === 'en' ? 'Quick Controls' : 'Contrôles rapides'}
            </p>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCitizenForm();
              }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all active:scale-98 cursor-pointer ${
                darkMode
                  ? 'hover:bg-white/8 text-slate-200'
                  : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              <FileEdit className="w-4 h-4 text-indigo-500" />
              <span>
                {language === 'en'
                  ? 'Update Citizen Details'
                  : 'Mettre à jour le profil'}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={onToggleLanguage}
                className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                  darkMode
                    ? 'bg-white/8 hover:bg-white/12 text-slate-200'
                    : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
                }`}
              >
                <Globe className="w-3.5 h-3.5 text-rose-500" />
                <span>{language === 'en' ? 'Français' : 'English'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleDarkMode}
                className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                  darkMode
                    ? 'bg-amber-400/15 hover:bg-amber-400/25 text-amber-300'
                    : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700'
                }`}
              >
                {darkMode ? (
                  <Sun className="w-3.5 h-3.5" />
                ) : (
                  <Moon className="w-3.5 h-3.5" />
                )}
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
          </div>
        </div>

        {/* Drawer Footer */}
        <div
          className={`px-3 py-3 border-t ${
            darkMode ? 'border-white/10' : 'border-slate-200/70'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              onClose();
              onSignOut();
            }}
            className={`w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all active:scale-98 cursor-pointer ${
              darkMode
                ? 'bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 ring-1 ring-rose-500/25'
                : 'bg-rose-50 hover:bg-rose-100 text-rose-600 ring-1 ring-rose-200'
            }`}
          >
            <LogOut className="w-4 h-4" />
            <span>{language === 'en' ? 'Sign Out' : 'Déconnexion'}</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
