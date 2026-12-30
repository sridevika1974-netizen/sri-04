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
  Clock,
  Briefcase,
  Gift,
  ChevronRight,
  Heart,
} from 'lucide-react';
import {
  BENEFIT_PAYMENTS,
  CITIZEN_PROFILE,
  GOV_SERVICES,
  filterGovServices,
} from '../../data/mockGovData';
import { SmartSearchBar } from '../../components/common/SmartSearchBar';
import { UserActivityStats } from '../../components/common/AnalyticsCharts';
import type { Language, ServiceCategory, TabId } from '../../types/civicard';

interface HomeViewProps {
  language: Language;
  darkMode: boolean;
  citizenName: string;
  citizenProvince: string;
  favoriteIds: string[];
  comparisonsCount: number;
  readNoticesCount: number;
  totalNoticesCount: number;
  onNavigate: (tab: TabId) => void;
  onOpenQuickService: (serviceId: string) => void;
  onOpenCitizenForm: () => void;
  onToggleFavorite: (id: string) => void;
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
  favoriteIds,
  comparisonsCount,
  readNoticesCount,
  totalNoticesCount,
  onNavigate,
  onOpenQuickService,
  onOpenCitizenForm,
  onToggleFavorite,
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

  const filteredServices = filterGovServices(
    GOV_SERVICES,
    searchQuery,
    selectedCategory
  );

  return (
    <div className="p-4 space-y-5 relative z-10">
      {/* Citizen Hero Card */}
      <div className="rounded-3xl p-4.5 bg-gradient-to-br from-violet-700 via-indigo-700 to-blue-600 text-white shadow-xl shadow-violet-700/30 relative overflow-hidden ring-1 ring-white/25">
        <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-cyan-400/30 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 w-40 h-40 rounded-full bg-fuchsia-500/30 blur-2xl" />

        <div className="relative z-10 flex items-start justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full ring-1 ring-white/25">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              {isEn ? 'GCKey Verified' : 'CléGC vérifiée'}
            </span>
            <h1 className="font-display text-xl md:text-2xl font-extrabold mt-3 tracking-tight">
              {isEn ? 'Welcome back,' : 'Bonjour,'}{' '}
              {citizenName.split(' ')[0]}
            </h1>
            <p className="text-xs text-white/85 mt-0.5 font-medium">
              {citizenProvince} • ID {CITIZEN_PROFILE.gckeyId}
            </p>

            {/* Hero Pill Metrics */}
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md ring-1 ring-white/20">
                <Heart className="w-3 h-3 text-rose-200 fill-rose-200" />
                {favoriteIds.length} {isEn ? 'Saved' : 'Favoris'}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md ring-1 ring-white/20">
                <CalendarClock className="w-3 h-3 text-amber-200" />
                {comparisonsCount} {isEn ? 'Comparisons' : 'Comparaisons'}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('wallet')}
            className="btn-press btn-shimmer text-xs font-bold bg-white/95 hover:bg-white text-violet-700 px-3.5 py-1.5 rounded-xl shadow-md cursor-pointer"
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

      {/* Smart Search Bar + Category Filters */}
      <SmartSearchBar
        query={searchQuery}
        onQueryChange={setSearchQuery}
        category={selectedCategory}
        onCategoryChange={setSelectedCategory}
        allServices={GOV_SERVICES}
        filteredCount={filteredServices.length}
        language={language}
        darkMode={darkMode}
      />

      {/* Urgent Action Glass Banner */}
      <button
        type="button"
        onClick={() => onOpenQuickService('passport-renew')}
        className={`card-interactive w-full text-left rounded-2xl p-3.5 border backdrop-blur-xl flex items-start gap-3 cursor-pointer ${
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
                className={`group card-interactive flex flex-col items-center justify-center py-3 px-1 rounded-2xl border backdrop-blur-xl cursor-pointer ${
                  darkMode
                    ? 'bg-white/5 border-white/10 hover:bg-white/10'
                    : 'bg-white/75 border-white/80 hover:bg-white shadow-sm shadow-indigo-950/5'
                }`}
              >
                <div
                  className={`p-2.5 rounded-xl mb-1.5 bg-gradient-to-br ${action.gradient} text-white shadow-md transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3`}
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

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {filteredServices.length === 0 ? (
            <div
              className={`col-span-full rounded-2xl p-6 text-center border backdrop-blur-xl ${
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
                      <div className="flex items-center gap-1 shrink-0">
                        <span
                          role="button"
                          tabIndex={0}
                          aria-label="Toggle favorite"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(svc.id);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.stopPropagation();
                              onToggleFavorite(svc.id);
                            }
                          }}
                          className={`p-1 rounded-full transition-colors cursor-pointer ${
                            favoriteIds.includes(svc.id)
                              ? 'text-rose-500 bg-rose-500/10'
                              : 'text-slate-400 hover:text-rose-500'
                          }`}
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${
                              favoriteIds.includes(svc.id) ? 'fill-current' : ''
                            }`}
                          />
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </div>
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

      {/* User Activity & Service Analytics Charts */}
      <UserActivityStats
        language={language}
        darkMode={darkMode}
        favoritesCount={favoriteIds.length}
        comparisonsCount={comparisonsCount}
        readNoticesCount={readNoticesCount}
        totalNoticesCount={totalNoticesCount}
      />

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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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
