import { useState, useMemo } from 'react';
import {
  Search,
  Clock,
  ChevronRight,
  X,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { GOV_SERVICES } from '../../data/mockGovData';
import type { GovService, Language, ServiceCategory } from '../../types/civicard';

interface ServicesViewProps {
  language: Language;
  darkMode: boolean;
  initialServiceId: string | null;
  onClearInitialService: () => void;
}

export function ServicesView({
  language,
  darkMode,
  initialServiceId,
  onClearInitialService,
}: ServicesViewProps) {
  const isEn = language === 'en';
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('all');
  const [submittedIds, setSubmittedIds] = useState<Record<string, boolean>>({});
  const [manualService, setManualService] = useState<GovService | null>(null);

  const activeService = useMemo(() => {
    if (manualService) return manualService;
    if (initialServiceId) {
      return GOV_SERVICES.find((s) => s.id === initialServiceId) ?? null;
    }
    return null;
  }, [manualService, initialServiceId]);

  const categories: { id: ServiceCategory; labelEn: string; labelFr: string }[] = [
    { id: 'all', labelEn: 'All', labelFr: 'Tout' },
    { id: 'tax', labelEn: 'Tax & CRA', labelFr: 'Impôts' },
    { id: 'travel', labelEn: 'Passport', labelFr: 'Passeport' },
    { id: 'health', labelEn: 'Health', labelFr: 'Santé' },
    { id: 'benefits', labelEn: 'Benefits', labelFr: 'Prestations' },
    { id: 'employment', labelEn: 'EI & Jobs', labelFr: 'Emploi' },
  ];

  const filtered = GOV_SERVICES.filter((svc) => {
    const matchesCat = category === 'all' || svc.category === category;
    const text = `${svc.titleEn} ${svc.titleFr} ${svc.departmentEn} ${svc.descriptionEn}`.toLowerCase();
    const matchesQuery = text.includes(query.trim().toLowerCase());
    return matchesCat && matchesQuery;
  });

  const closeSheet = () => {
    setManualService(null);
    onClearInitialService();
  };

  return (
    <div className="p-4 space-y-4">
      <div>
        <h1 className="text-lg font-bold tracking-tight">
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

      {/* Search Bar */}
      <div
        className={`flex items-center gap-2 px-3 py-2.5 rounded-2xl border ${
          darkMode
            ? 'bg-slate-900 border-slate-800'
            : 'bg-white border-slate-200 shadow-xs'
        }`}
      >
        <Search className="w-4 h-4 text-slate-400 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            isEn ? 'Search CRA, Passport, EI, Health...' : 'Rechercher ARC, Passeport, AE...'
          }
          className="w-full bg-transparent text-xs outline-none placeholder:text-slate-400"
        />
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {categories.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#d80621] text-white shadow-xs'
                  : darkMode
                  ? 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {isEn ? cat.labelEn : cat.labelFr}
            </button>
          );
        })}
      </div>

      {/* Service List */}
      <div className="space-y-2.5">
        {filtered.length === 0 ? (
          <div className="text-center py-10 text-xs text-slate-400">
            {isEn ? 'No matching services found.' : 'Aucun service trouvé.'}
          </div>
        ) : (
          filtered.map((svc) => {
            const isSubmitted = submittedIds[svc.id];
            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => setManualService(svc)}
                className={`w-full text-left rounded-2xl p-3.5 border transition-all cursor-pointer ${
                  darkMode
                    ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                    : 'bg-white border-slate-200/80 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#d80621]">
                      {isEn ? svc.departmentEn : svc.departmentFr}
                    </span>
                    <h2 className="text-sm font-bold mt-0.5 leading-snug">
                      {isEn ? svc.titleEn : svc.titleFr}
                    </h2>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                </div>

                <p
                  className={`text-xs mt-1.5 line-clamp-2 leading-relaxed ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {isEn ? svc.descriptionEn : svc.descriptionFr}
                </p>

                <div className="mt-3 flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    {svc.estimatedTime}
                  </span>
                  <span
                    className={`font-semibold px-2 py-0.5 rounded-full ${
                      isSubmitted
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : darkMode
                        ? 'bg-slate-800 text-slate-300'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {isSubmitted
                      ? isEn
                        ? 'Request Started'
                        : 'Demande lancée'
                      : isEn
                      ? svc.statusEn
                      : svc.statusFr}
                  </span>
                </div>
              </button>
            );
          })
        )}
      </div>

      {/* Interactive Service Action Sheet */}
      {activeService && (
        <div className="absolute inset-0 z-30 bg-black/60 backdrop-blur-xs flex items-end justify-center p-3">
          <div
            className={`w-full rounded-3xl p-4 shadow-2xl border ${
              darkMode
                ? 'bg-slate-900 border-slate-800 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-bold uppercase text-[#d80621]">
                  {isEn ? activeService.departmentEn : activeService.departmentFr}
                </span>
                <h3 className="font-bold text-base leading-snug mt-0.5">
                  {isEn ? activeService.titleEn : activeService.titleFr}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeSheet}
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p
              className={`text-xs mt-3 leading-relaxed ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {isEn ? activeService.descriptionEn : activeService.descriptionFr}
            </p>

            <div className="mt-3.5 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {isEn ? 'Digital Process Steps' : 'Étapes numériques'}
              </p>
              {(isEn ? activeService.stepsEn : activeService.stepsFr).map((step, i) => (
                <div key={step} className="flex items-start gap-2.5 text-xs">
                  <span className="w-5 h-5 rounded-full bg-red-500/15 text-[#d80621] font-bold text-[11px] flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </div>
              ))}
            </div>

            {submittedIds[activeService.id] ? (
              <div className="mt-4 p-3 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                {isEn
                  ? 'Authenticated session launched with GCKey!'
                  : 'Session authentifiée lancée avec CléGC !'}
              </div>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setSubmittedIds((prev) => ({ ...prev, [activeService.id]: true }))
                }
                className="w-full mt-4 py-2.5 rounded-2xl bg-[#d80621] hover:bg-[#b8051b] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{isEn ? 'Continue with GCKey' : 'Continuer avec CléGC'}</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
