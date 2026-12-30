import { useState, useMemo } from 'react';
import {
  Clock,
  ChevronRight,
  X,
  CheckCircle2,
  ExternalLink,
  FileText,
  Plane,
  HeartPulse,
  Gift,
  Briefcase,
  Zap,
  GitCompareArrows,
  Check,
  ShieldCheck,
  FileCheck2,
  ClipboardList,
  Heart,
  Bookmark,
  Trash2,
} from 'lucide-react';
import { GOV_SERVICES, filterGovServices } from '../../data/mockGovData';
import { SmartSearchBar } from '../../components/common/SmartSearchBar';
import { ServiceCompareModal } from './ServiceCompareModal';
import { StepByStepGuidance } from './StepByStepGuidance';
import type {
  GovService,
  Language,
  SavedComparison,
  ServiceCategory,
} from '../../types/civicard';

interface ServicesViewProps {
  language: Language;
  darkMode: boolean;
  initialServiceId: string | null;
  onClearInitialService: () => void;
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  savedComparisons: SavedComparison[];
  onSaveComparison: (title: string, serviceIds: string[]) => void;
  onRemoveComparison: (id: string) => void;
}

const CATEGORY_ACCENTS: Record<
  Exclude<ServiceCategory, 'all'>,
  {
    icon: typeof FileText;
    iconGradient: string;
    bar: string;
    badge: string;
  }
> = {
  tax: {
    icon: FileText,
    iconGradient: 'from-blue-500 to-cyan-500 shadow-blue-500/30',
    bar: 'from-blue-500 to-cyan-500',
    badge: 'text-blue-600 dark:text-blue-400 bg-blue-500/10',
  },
  travel: {
    icon: Plane,
    iconGradient: 'from-violet-500 to-indigo-600 shadow-violet-500/30',
    bar: 'from-violet-500 to-indigo-600',
    badge: 'text-violet-600 dark:text-violet-400 bg-violet-500/10',
  },
  health: {
    icon: HeartPulse,
    iconGradient: 'from-emerald-500 to-teal-500 shadow-emerald-500/30',
    bar: 'from-emerald-500 to-teal-500',
    badge: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10',
  },
  benefits: {
    icon: Gift,
    iconGradient: 'from-rose-500 to-pink-600 shadow-rose-500/30',
    bar: 'from-rose-500 to-pink-600',
    badge: 'text-rose-600 dark:text-rose-400 bg-rose-500/10',
  },
  employment: {
    icon: Briefcase,
    iconGradient: 'from-amber-500 to-orange-500 shadow-amber-500/30',
    bar: 'from-amber-500 to-orange-500',
    badge: 'text-amber-600 dark:text-amber-400 bg-amber-500/10',
  },
};

export function ServicesView({
  language,
  darkMode,
  initialServiceId,
  onClearInitialService,
  favoriteIds,
  onToggleFavorite,
  savedComparisons,
  onSaveComparison,
  onRemoveComparison,
}: ServicesViewProps) {
  const isEn = language === 'en';
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [submittedIds, setSubmittedIds] = useState<Record<string, boolean>>({});
  const [manualService, setManualService] = useState<GovService | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isComparing, setIsComparing] = useState(false);

  const compareServices = useMemo(
    () => GOV_SERVICES.filter((s) => compareIds.includes(s.id)),
    [compareIds]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const activeService = useMemo(() => {
    if (manualService) return manualService;
    if (initialServiceId) {
      return GOV_SERVICES.find((s) => s.id === initialServiceId) ?? null;
    }
    return null;
  }, [manualService, initialServiceId]);

  const baseFiltered = filterGovServices(GOV_SERVICES, query, category);
  const filtered = onlyFavorites
    ? baseFiltered.filter((s) => favoriteIds.includes(s.id))
    : baseFiltered;

  const closeSheet = () => {
    setManualService(null);
    onClearInitialService();
  };

  return (
    <div className="p-4 space-y-4 relative z-10">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight">
            {isEn ? 'Government Services' : 'Services gouvernementaux'}
          </h1>
          <p
            className={`text-xs ${
              darkMode ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {isEn
              ? 'Federal & provincial e-services via Canada.ca'
              : 'Services fédéraux et provinciaux via Canada.ca'}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setOnlyFavorites((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
              onlyFavorites
                ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-sm'
                : darkMode
                ? 'bg-white/10 hover:bg-white/15 text-slate-200 ring-1 ring-white/15'
                : 'bg-white/85 hover:bg-white text-rose-600 ring-1 ring-rose-200 shadow-xs'
            }`}
          >
            <Heart
              className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-current' : ''}`}
            />
            <span>{favoriteIds.length}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (compareIds.length < 2) {
                setCompareIds(['cra-tax', 'passport-renew']);
              }
              setIsComparing(true);
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
              darkMode
                ? 'bg-white/10 hover:bg-white/15 text-slate-200 ring-1 ring-white/15'
                : 'bg-white/85 hover:bg-white text-indigo-600 ring-1 ring-indigo-200 shadow-xs'
            }`}
          >
            <GitCompareArrows className="w-3.5 h-3.5" />
            {isEn ? 'Compare' : 'Comparer'}
          </button>
        </div>
      </div>

      {/* Smart Search Bar + Quick Suggestions + Category Pills */}
      <SmartSearchBar
        query={query}
        onQueryChange={setQuery}
        category={category}
        onCategoryChange={setCategory}
        allServices={GOV_SERVICES}
        filteredCount={filtered.length}
        language={language}
        darkMode={darkMode}
      />

      {/* Saved Comparisons Strip */}
      {savedComparisons.length > 0 && (
        <div
          className={`rounded-2xl p-3 border backdrop-blur-xl space-y-2 ${
            darkMode
              ? 'bg-white/5 border-white/10'
              : 'bg-white/80 border-white shadow-xs'
          }`}
        >
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <Bookmark className="w-3 h-3 text-indigo-500" />
            <span>
              {isEn ? 'Saved Comparisons' : 'Comparaisons enregistrées'}
            </span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {savedComparisons.map((cmp) => (
              <div
                key={cmp.id}
                className={`shrink-0 flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-xl border text-[11px] font-semibold ${
                  darkMode
                    ? 'bg-indigo-500/15 border-indigo-400/30 text-indigo-200'
                    : 'bg-indigo-50 border-indigo-200 text-indigo-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setCompareIds(cmp.serviceIds);
                    setIsComparing(true);
                  }}
                  className="hover:underline cursor-pointer"
                >
                  {cmp.title}
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveComparison(cmp.id)}
                  aria-label="Remove saved comparison"
                  className="p-0.5 rounded-full hover:bg-rose-500/20 text-rose-500 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Service List with Icons, Descriptions & Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-10 text-xs text-slate-400">
            {isEn ? 'No matching services found.' : 'Aucun service trouvé.'}
          </div>
        ) : (
          filtered.map((svc) => {
            const isSubmitted = submittedIds[svc.id];
            const accent = CATEGORY_ACCENTS[svc.category];
            const Icon = accent.icon;
            return (
              <div
                key={svc.id}
                onClick={() => setManualService(svc)}
                className={`w-full text-left rounded-2xl p-3.5 pl-4 border backdrop-blur-xl transition-all active:scale-[0.99] relative overflow-hidden cursor-pointer ${
                  darkMode
                    ? 'bg-white/5 border-white/10 hover:bg-white/10'
                    : 'bg-white/85 border-white hover:bg-white shadow-sm shadow-indigo-950/5'
                }`}
              >
                {/* Colorful Left Gradient Accent Bar */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${accent.bar}`}
                />

                <div className="flex items-start gap-3">
                  {/* Gradient Icon Badge */}
                  <div
                    className={`p-2.5 rounded-2xl bg-gradient-to-br ${accent.iconGradient} text-white shadow-md shrink-0 mt-0.5`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full truncate ${accent.badge}`}
                      >
                        {isEn ? svc.departmentEn : svc.departmentFr}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(svc.id);
                          }}
                          aria-label="Toggle favorite service"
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
                        </button>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </div>
                    </div>

                    <h2 className="font-display text-sm font-bold mt-1 leading-snug">
                      {isEn ? svc.titleEn : svc.titleFr}
                    </h2>

                    <p
                      className={`text-xs mt-1 line-clamp-2 leading-relaxed ${
                        darkMode ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {isEn ? svc.descriptionEn : svc.descriptionFr}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1 text-slate-400 font-medium">
                        <Clock className="w-3.5 h-3.5" />
                        {svc.estimatedTime} • {svc.requiredDocsEn.length}{' '}
                        {isEn ? 'docs' : 'docs'}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCompare(svc.id);
                          }}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
                            compareIds.includes(svc.id)
                              ? 'bg-indigo-600 text-white shadow-xs'
                              : darkMode
                              ? 'bg-white/10 text-slate-300 hover:bg-white/15'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {compareIds.includes(svc.id) ? (
                            <>
                              <Check className="w-3 h-3" />
                              {isEn ? 'Added' : 'Ajouté'}
                            </>
                          ) : (
                            <>
                              <GitCompareArrows className="w-3 h-3" />
                              {isEn ? 'Compare' : 'Comparer'}
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSubmittedIds((prev) => ({
                              ...prev,
                              [svc.id]: true,
                            }));
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white text-[10px] font-bold shadow-xs hover:brightness-110 transition-all cursor-pointer"
                        >
                          <Zap className="w-3 h-3" />
                          {isSubmitted
                            ? isEn
                              ? 'Active'
                              : 'Actif'
                            : isEn
                            ? 'Quick Start'
                            : 'Démarrer'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Floating Compare Bar */}
      {compareIds.length > 0 && (
        <div
          className={`sticky bottom-2 z-20 rounded-2xl p-2.5 border backdrop-blur-xl flex items-center justify-between gap-2 shadow-lg ${
            darkMode
              ? 'bg-slate-900/90 border-indigo-400/30 text-slate-100'
              : 'bg-white/95 border-indigo-200 text-slate-900'
          }`}
        >
          <span className="text-xs font-bold pl-1">
            {compareIds.length}/3{' '}
            {isEn ? 'selected' : 'sélectionnés'}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="px-2.5 py-1 rounded-xl text-[11px] font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              {isEn ? 'Clear' : 'Effacer'}
            </button>
            <button
              type="button"
              disabled={compareIds.length < 2}
              onClick={() => setIsComparing(true)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                compareIds.length >= 2
                  ? 'bg-gradient-to-r from-indigo-600 to-rose-600 text-white shadow-md cursor-pointer'
                  : 'bg-slate-200 dark:bg-white/10 text-slate-400 cursor-not-allowed'
              }`}
            >
              {compareIds.length >= 2
                ? isEn
                  ? 'Compare Now'
                  : 'Comparer'
                : isEn
                ? 'Pick 1 more'
                : '+1 requis'}
            </button>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {isComparing && compareServices.length >= 2 && (
        <ServiceCompareModal
          services={compareServices}
          language={language}
          darkMode={darkMode}
          savedComparisons={savedComparisons}
          onSaveComparison={onSaveComparison}
          onClose={() => setIsComparing(false)}
          onRemoveService={(id) =>
            setCompareIds((prev) => prev.filter((item) => item !== id))
          }
          onChooseService={(svc) => {
            setIsComparing(false);
            setManualService(svc);
          }}
        />
      )}

      {/* Interactive Service Action Sheet with Eligibility, Docs & Requirements */}
      {activeService && (
        <div className="fixed sm:absolute inset-0 z-30 bg-black/55 backdrop-blur-sm flex items-end justify-center p-3">
          <div
            className={`w-full max-h-[88%] flex flex-col rounded-3xl shadow-2xl border backdrop-blur-2xl overflow-hidden ${
              darkMode
                ? 'bg-slate-900/95 border-white/15 text-slate-100'
                : 'bg-white/95 border-white text-slate-900'
            }`}
          >
            <div className="p-4 pb-3 border-b border-slate-200/70 dark:border-white/10 flex items-start justify-between gap-2 shrink-0">
              <div>
                <span className="text-[10px] font-bold uppercase text-rose-500">
                  {isEn ? activeService.departmentEn : activeService.departmentFr}
                </span>
                <h3 className="font-display font-bold text-base leading-snug mt-0.5">
                  {isEn ? activeService.titleEn : activeService.titleFr}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeSheet}
                className="p-1.5 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3.5">
              <p
                className={`text-xs leading-relaxed ${
                  darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {isEn ? activeService.descriptionEn : activeService.descriptionFr}
              </p>

              {/* Service Eligibility */}
              <div
                className={`rounded-2xl p-3 border ${
                  darkMode
                    ? 'bg-emerald-500/10 border-emerald-400/25'
                    : 'bg-emerald-50/80 border-emerald-200/80'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Service Eligibility' : 'Admissibilité'}</span>
                </div>
                <ul className="space-y-1.5">
                  {(isEn
                    ? activeService.eligibilityEn
                    : activeService.eligibilityFr
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Required Documents */}
              <div
                className={`rounded-2xl p-3 border ${
                  darkMode
                    ? 'bg-blue-500/10 border-blue-400/25'
                    : 'bg-blue-50/80 border-blue-200/80'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Required Documents' : 'Documents requis'}</span>
                </div>
                <ul className="space-y-1.5">
                  {(isEn
                    ? activeService.requiredDocsEn
                    : activeService.requiredDocsFr
                  ).map((doc) => (
                    <li key={doc} className="flex items-start gap-2 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-1.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Application Requirements */}
              <div
                className={`rounded-2xl p-3 border ${
                  darkMode
                    ? 'bg-violet-500/10 border-violet-400/25'
                    : 'bg-violet-50/80 border-violet-200/80'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 mb-2">
                  <ClipboardList className="w-3.5 h-3.5" />
                  <span>
                    {isEn ? 'Application Requirements' : 'Exigences de la demande'}
                  </span>
                </div>
                <ul className="space-y-1.5">
                  {(isEn
                    ? activeService.requirementsEn
                    : activeService.requirementsFr
                  ).map((req) => (
                    <li key={req} className="flex items-start gap-2 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0 mt-1.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Step-by-Step Guidance */}
              <StepByStepGuidance
                key={activeService.id}
                steps={isEn ? activeService.stepsEn : activeService.stepsFr}
                language={language}
                darkMode={darkMode}
              />
            </div>

            <div className="p-4 pt-2 border-t border-slate-200/70 dark:border-white/10 shrink-0">
              {submittedIds[activeService.id] ? (
                <div className="p-3 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 ring-1 ring-emerald-500/25 text-xs font-bold flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  {isEn
                    ? 'Authenticated session launched with GCKey!'
                    : 'Session authentifiée lancée avec CléGC !'}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setSubmittedIds((prev) => ({
                      ...prev,
                      [activeService.id]: true,
                    }))
                  }
                  className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-rose-500 via-[#d80621] to-pink-600 hover:brightness-110 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-rose-500/30 transition-all cursor-pointer"
                >
                  <span>
                    {isEn ? 'Continue with GCKey' : 'Continuer avec CléGC'}
                  </span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
