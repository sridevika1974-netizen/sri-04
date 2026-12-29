import { useState } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  CreditCard,
  FileText,
  Plane,
  HeartPulse,
  CalendarClock,
  AlertTriangle,
  Sparkles,
  Search,
  X,
  Clock,
  Briefcase,
  Gift,
  ChevronRight,
} from 'lucide-react';
import {
  BENEFIT_PAYMENTS,
  CITIZEN_PROFILE,
  GOV_SERVICES,
} from '../../data/mockGovData';
import type { Language, ServiceCategory, TabId } from '../../types/civicard';

interface HomeViewProps {
  language: Language;
  darkMode: boolean;
  citizenName: string;
  citizenProvince: string;
  onNavigate: (tab: TabId) => void;
  onOpenQuickService: (serviceId: string) => void;
  onOpenCitizenForm: () => void;
}

const SERVICE_CARD_THEMES: Record<
  Exclude<ServiceCategory, 'all'>,
  {
    icon: typeof FileText;
    iconGradient: string;
    cardGlow: string;
    tagColor: string;
  }
> = {
  tax: {
    icon: FileText,
    iconGradient: 'from-blue-500 to-cyan-500 shadow-blue-500/30',
    cardGlow: 'hover:border-blue-400/50',
    tagColor: 'text-blue-600 dark:text-blue-400 bg-blue-500/10',
  },
  travel: {
    icon: Plane,
    iconGradient: 'from-violet-500 to-indigo-600 shadow-violet-500/30',
    cardGlow: 'hover:border-violet-400/50',
    tagColor: 'text-violet-600 dark:text-violet-400 bg-violet-500/10',
  },
  health: {
    icon: HeartPulse,
    iconGradient: 'from-emerald-500 to-teal-500 shadow-emerald-500/30',
    cardGlow: 'hover:border-emerald-400/50',
    tagColor: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10',
  },
  benefits: {
    icon: Gift,
    iconGradient: 'from-rose-500 to-pink-600 shadow-rose-500/30',
    cardGlow: 'hover:border-rose-400/50',
    tagColor: 'text-rose-600 dark:text-rose-400 bg-rose-500/10',
  },
  employment: {
    icon: Briefcase,
    iconGradient: 'from-amber-500 to-orange-500 shadow-amber-500/30',
    cardGlow: 'hover:border-amber-400/50',
    tagColor: 'text-amber-600 dark:text-amber-400 bg-amber-500/10',
  },
};

export function HomeView({
  language,
  darkMode,
  citizenName,
  citizenProvince,
  onNavigate,
  onOpenQuickService,
  onOpenCitizenForm,
}: HomeViewProps) {
  const isEn = language === 'en';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>('all');

  const quickActions = [
    {
      id: 'wallet',
      labelEn: 'Digital ID',
      labelFr: 'ID numérique',
      icon: CreditCard,
      gradient: 'from-rose-500 to-pink-600 shadow-rose-500/30',
      onClick: () => onNavigate('wallet'),
    },
    {
      id: 'cra-tax',
      labelEn: 'CRA Tax',
      labelFr: 'Impôts ARC',
      icon: FileText,
      gradient: 'from-blue-500 to-cyan-500 shadow-blue-500/30',
      onClick: () => onOpenQuickService('cra-tax'),
    },
    {
      id: 'passport-renew',
      labelEn: 'Passport',
      labelFr: 'Passeport',
      icon: Plane,
      gradient: 'from-violet-500 to-indigo-600 shadow-violet-500/30',
      onClick: () => onOpenQuickService('passport-renew'),
    },
    {
      id: 'health-immunization',
      labelEn: 'Health',
      labelFr: 'Santé',
      icon: HeartPulse,
      gradient: 'from-emerald-500 to-teal-500 shadow-emerald-500/30',
      onClick: () => onOpenQuickService('health-immunization'),
    },
  ];

  const categories: { id: ServiceCategory; labelEn: string; labelFr: string }[] =
    [
      { id: 'all', labelEn: 'All', labelFr: 'Tout' },
      { id: 'tax', labelEn: 'Tax', labelFr: 'Impôts' },
      { id: 'travel', labelEn: 'Passport', labelFr: 'Passeport' },
      { id: 'health', labelEn: 'Health', labelFr: 'Santé' },
      { id: 'benefits', labelEn: 'Benefits', labelFr: 'Prestations' },
      { id: 'employment', labelEn: 'EI', labelFr: 'AE' },
    ];

  const filteredServices = GOV_SERVICES.filter((svc) => {
    const matchesCat =
      selectedCategory === 'all' || svc.category === selectedCategory;
    const text =
      `${svc.titleEn} ${svc.titleFr} ${svc.departmentEn} ${svc.departmentFr} ${svc.descriptionEn} ${svc.descriptionFr}`.toLowerCase();
    const matchesQuery = text.includes(searchQuery.trim().toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="p-4 space-y-5 relative z-10">
      {/* Citizen Hero Card */}
      <div className="rounded-3xl p-4.5 bg-gradient-to-br from-rose-600 via-[#d80621] to-indigo-700 text-white shadow-xl shadow-rose-600/25 relative overflow-hidden ring-1 ring-white/25">
        <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-amber-400/25 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 w-40 h-40 rounded-full bg-fuchsia-500/25 blur-2xl" />

        <div className="relative z-10 flex items-start justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full ring-1 ring-white/25">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              {isEn ? 'GCKey Verified' : 'CléGC vérifiée'}
            </span>
            <h1 className="font-display text-xl font-extrabold mt-3 tracking-tight">
              {isEn ? 'Welcome back,' : 'Bonjour,'}{' '}
              {citizenName.split(' ')[0]}
            </h1>
            <p className="text-xs text-white/80 mt-0.5 font-medium">
              {citizenProvince} • ID {CITIZEN_PROFILE.gckeyId}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('wallet')}
            className="text-xs font-bold bg-white/95 hover:bg-white text-rose-600 px-3.5 py-1.5 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
          >
            {isEn ? 'Open ID' : 'Ouvrir ID'}
          </button>
        </div>

        <div className="relative z-10 mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs text-white/90">
          <button
            type="button"
            onClick={onOpenCitizenForm}
            className="inline-flex items-center gap-1.5 font-semibold hover:underline cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            {isEn ? 'Update Citizen Form' : 'Formulaire citoyen'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1 font-bold text-white hover:underline cursor-pointer"
          >
            {isEn ? 'Full Directory' : 'Répertoire'}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Dashboard Search Bar */}
      <div
        className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border backdrop-blur-xl transition-all ${
          darkMode
            ? 'bg-white/5 border-white/15 focus-within:border-rose-400'
            : 'bg-white/85 border-white shadow-sm shadow-indigo-950/5 focus-within:border-rose-400'
        }`}
      >
        <Search className="w-4 h-4 text-rose-500 shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={
            isEn
              ? 'Search services (CRA, Passport, EI, Health)...'
              : 'Rechercher un service (ARC, Passeport, AE)...'
          }
          className="w-full bg-transparent text-xs outline-none placeholder:text-slate-400"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
            className="p-1 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 text-slate-400 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Urgent Action Glass Banner */}
      <button
        type="button"
        onClick={() => onOpenQuickService('passport-renew')}
        className={`w-full text-left rounded-2xl p-3.5 border backdrop-blur-xl flex items-start gap-3 transition-all active:scale-[0.99] cursor-pointer ${
          darkMode
            ? 'bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-rose-500/10 border-amber-400/30 hover:border-amber-400/50'
            : 'bg-gradient-to-r from-amber-50/90 via-orange-50/80 to-rose-50/80 border-amber-300/70 hover:border-amber-400 shadow-sm shadow-amber-500/10'
        }`}
      >
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md shadow-amber-500/30 shrink-0">
          <AlertTriangle className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-display text-xs font-bold text-amber-900 dark:text-amber-300">
            {isEn ? 'Passport Expiring Soon' : 'Passeport expire bientôt'}
          </p>
          <p
            className={`text-[11px] mt-0.5 leading-snug ${
              darkMode ? 'text-amber-200/80' : 'text-amber-800/90'
            }`}
          >
            {isEn
              ? 'GA492817 expires Feb 11, 2027. Tap to start simplified online renewal.'
              : 'GA492817 expire le 11 févr. 2027. Touchez pour renouveler en ligne.'}
          </p>
        </div>
      </button>

      {/* Quick Actions Grid */}
      <section>
        <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 px-0.5">
          {isEn ? 'Quick Actions' : 'Actions rapides'}
        </h2>
        <div className="grid grid-cols-4 gap-2.5">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                type="button"
                onClick={action.onClick}
                className={`flex flex-col items-center justify-center py-3 px-1 rounded-2xl border backdrop-blur-xl transition-all active:scale-95 cursor-pointer ${
                  darkMode
                    ? 'bg-white/5 border-white/10 hover:bg-white/10'
                    : 'bg-white/75 border-white/80 hover:bg-white shadow-sm shadow-indigo-950/5'
                }`}
              >
                <div
                  className={`p-2.5 rounded-xl mb-1.5 bg-gradient-to-br ${action.gradient} text-white shadow-md`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-semibold text-center leading-tight">
                  {isEn ? action.labelEn : action.labelFr}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Colourful Government Services Cards + Category Filter */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-400">
            {isEn ? 'Explore Citizen Services' : 'Explorer les services'}
          </h2>
          <span className="text-[11px] font-bold bg-gradient-to-r from-rose-500 to-indigo-500 bg-clip-text text-transparent">
            {filteredServices.length} {isEn ? 'Available' : 'Disponibles'}
          </span>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-rose-500 via-[#d80621] to-indigo-600 text-white shadow-md shadow-rose-500/25'
                    : darkMode
                    ? 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
                    : 'bg-white/75 text-slate-600 border border-white hover:bg-white shadow-xs'
                }`}
              >
                {isEn ? cat.labelEn : cat.labelFr}
              </button>
            );
          })}
        </div>

        {/* Service Cards */}
        <div className="space-y-2.5">
          {filteredServices.length === 0 ? (
            <div
              className={`rounded-2xl p-6 text-center border backdrop-blur-xl ${
                darkMode
                  ? 'bg-white/5 border-white/10 text-slate-400'
                  : 'bg-white/75 border-white text-slate-500'
              }`}
            >
              <p className="text-xs font-medium">
                {isEn
                  ? 'No services match your search.'
                  : 'Aucun service ne correspond à votre recherche.'}
              </p>
            </div>
          ) : (
            filteredServices.map((svc) => {
              const theme = SERVICE_CARD_THEMES[svc.category];
              const Icon = theme.icon;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => onOpenQuickService(svc.id)}
                  className={`w-full text-left rounded-2xl p-3.5 border backdrop-blur-xl transition-all active:scale-[0.99] flex items-start gap-3 cursor-pointer ${
                    theme.cardGlow
                  } ${
                    darkMode
                      ? 'bg-white/5 border-white/10 hover:bg-white/10'
                      : 'bg-white/85 border-white shadow-sm shadow-indigo-950/5'
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-2xl bg-gradient-to-br ${theme.iconGradient} text-white shadow-md shrink-0 mt-0.5`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full truncate ${theme.tagColor}`}
                      >
                        {isEn ? svc.departmentEn : svc.departmentFr}
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </div>

                    <h3 className="font-display text-sm font-bold mt-1 leading-snug">
                      {isEn ? svc.titleEn : svc.titleFr}
                    </h3>

                    <p
                      className={`text-[11px] mt-1 line-clamp-2 leading-relaxed ${
                        darkMode ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {isEn ? svc.descriptionEn : svc.descriptionFr}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between text-[10px]">
                      <span className="inline-flex items-center gap-1 text-slate-400 font-medium">
                        <Clock className="w-3 h-3" />
                        {svc.estimatedTime}
                      </span>
                      <span
                        className={`font-bold px-2 py-0.5 rounded-full ${
                          darkMode
                            ? 'bg-white/10 text-slate-200'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {isEn ? svc.statusEn : svc.statusFr}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </section>

      {/* Upcoming Federal Deposits */}
      <section>
        <div className="flex items-center justify-between mb-2.5 px-0.5">
          <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-400">
            {isEn ? 'Federal Benefits & Deposits' : 'Prestations et dépôts'}
          </h2>
          <span className="text-[11px] font-bold bg-gradient-to-r from-rose-500 to-indigo-500 bg-clip-text text-transparent">
            {isEn ? 'Direct Deposit' : 'Dépôt direct'}
          </span>
        </div>

        <div className="space-y-2.5">
          {BENEFIT_PAYMENTS.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl p-3.5 border backdrop-blur-xl flex items-center justify-between transition-all ${
                darkMode
                  ? 'bg-white/5 border-white/10 hover:bg-white/10'
                  : 'bg-white/75 border-white/80 shadow-sm shadow-indigo-950/5'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`p-2.5 rounded-xl shrink-0 text-white shadow-md ${
                    item.status === 'scheduled'
                      ? 'bg-gradient-to-br from-emerald-400 to-teal-600 shadow-emerald-500/25'
                      : 'bg-gradient-to-br from-slate-400 to-slate-600 shadow-slate-500/20'
                  }`}
                >
                  <CalendarClock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold truncate">
                    {isEn ? item.nameEn : item.nameFr}
                  </p>
                  <p
                    className={`text-[11px] truncate ${
                      darkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {item.agency} • {item.depositDate}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0 ml-2">
                <p className="font-display text-sm font-extrabold">
                  {item.amount}
                </p>
                <span
                  className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full mt-0.5 ${
                    item.status === 'scheduled'
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/25'
                      : darkMode
                      ? 'bg-white/10 text-slate-300'
                      : 'bg-slate-200/70 text-slate-600'
                  }`}
                >
                  {item.status === 'scheduled'
                    ? isEn
                      ? 'Scheduled'
                      : 'Prévu'
                    : isEn
                    ? 'Deposited'
                    : 'Déposé'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
