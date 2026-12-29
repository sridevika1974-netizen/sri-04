import { useState } from 'react';
import { X, GitCompareArrows, Sparkles, Check, AlertCircle } from 'lucide-react';
import type { GovService, Language } from '../../types/civicard';

interface ServiceCompareModalProps {
  services: GovService[];
  language: Language;
  darkMode: boolean;
  onClose: () => void;
  onRemoveService: (id: string) => void;
}

interface CompareRow {
  key: string;
  labelEn: string;
  labelFr: string;
  getValue: (svc: GovService, isEn: boolean) => string;
}

const COMPARE_ROWS: CompareRow[] = [
  {
    key: 'department',
    labelEn: 'Department',
    labelFr: 'Ministère',
    getValue: (s, isEn) => (isEn ? s.departmentEn : s.departmentFr),
  },
  {
    key: 'category',
    labelEn: 'Category',
    labelFr: 'Catégorie',
    getValue: (s) => s.category.toUpperCase(),
  },
  {
    key: 'time',
    labelEn: 'Processing Time',
    labelFr: 'Délai',
    getValue: (s) => s.estimatedTime,
  },
  {
    key: 'status',
    labelEn: 'Current Status',
    labelFr: 'Statut actuel',
    getValue: (s, isEn) => (isEn ? s.statusEn : s.statusFr),
  },
  {
    key: 'steps',
    labelEn: 'Process Steps',
    labelFr: 'Étapes',
    getValue: (s, isEn) =>
      `${s.stepsEn.length} ${isEn ? 'steps' : 'étapes'}`,
  },
  {
    key: 'docs',
    labelEn: 'Required Docs',
    labelFr: 'Documents requis',
    getValue: (s, isEn) =>
      `${s.requiredDocsEn.length} ${isEn ? 'documents' : 'documents'}`,
  },
  {
    key: 'online',
    labelEn: 'Online Access',
    labelFr: 'Accès en ligne',
    getValue: (s, isEn) =>
      s.onlineAvailable
        ? isEn
          ? 'Available 24/7'
          : 'Disponible 24/7'
        : isEn
        ? 'In-Person Only'
        : 'En personne',
  },
];

export function ServiceCompareModal({
  services,
  language,
  darkMode,
  onClose,
  onRemoveService,
}: ServiceCompareModalProps) {
  const isEn = language === 'en';
  const [onlyDifferences, setOnlyDifferences] = useState(false);

  const rowsWithDiff = COMPARE_ROWS.map((row) => {
    const values = services.map((s) => row.getValue(s, isEn));
    const hasDiff = new Set(values).size > 1;
    return { ...row, values, hasDiff };
  });

  const visibleRows = onlyDifferences
    ? rowsWithDiff.filter((r) => r.hasDiff)
    : rowsWithDiff;

  const diffCount = rowsWithDiff.filter((r) => r.hasDiff).length;

  return (
    <div className="fixed sm:absolute inset-0 z-30 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-2.5">
      <div
        className={`w-full max-h-[88%] flex flex-col rounded-3xl shadow-2xl border backdrop-blur-2xl overflow-hidden ${
          darkMode
            ? 'bg-slate-900/95 border-white/15 text-slate-100'
            : 'bg-white/95 border-white text-slate-900'
        }`}
      >
        {/* Header */}
        <div className="px-4 py-3.5 border-b border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-rose-500 to-indigo-600 text-white shadow-sm">
              <GitCompareArrows className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm leading-tight">
                {isEn ? 'Compare Civic Services' : 'Comparer les services'}
              </h3>
              <p className="text-[11px] text-slate-400">
                {diffCount}{' '}
                {isEn ? 'highlighted differences' : 'différences surlignées'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="p-1.5 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="px-4 py-2.5 flex items-center justify-between gap-2 border-b border-slate-200/50 dark:border-white/5 shrink-0">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
            <Sparkles className="w-3.5 h-3.5" />
            {isEn ? 'Differences highlighted' : 'Différences surlignées'}
          </span>

          <button
            type="button"
            onClick={() => setOnlyDifferences((v) => !v)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
              onlyDifferences
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xs'
                : darkMode
                ? 'bg-white/10 text-slate-300'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {isEn ? 'Only Differences' : 'Différences seulement'}
          </button>
        </div>

        {/* Scrollable Side-by-Side Table */}
        <div className="flex-1 overflow-auto no-scrollbar p-3 space-y-2.5">
          {/* Selected Service Headers */}
          <div
            className="grid gap-2"
            style={{
              gridTemplateColumns: `repeat(${services.length}, minmax(135px, 1fr))`,
            }}
          >
            {services.map((svc) => (
              <div
                key={svc.id}
                className={`rounded-2xl p-2.5 border relative ${
                  darkMode
                    ? 'bg-white/5 border-white/10'
                    : 'bg-slate-50 border-slate-200/80'
                }`}
              >
                {services.length > 2 && (
                  <button
                    type="button"
                    onClick={() => onRemoveService(svc.id)}
                    aria-label="Remove from comparison"
                    className="absolute top-1.5 right-1.5 p-1 rounded-full hover:bg-slate-200/70 dark:hover:bg-white/10 text-slate-400 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
                <p className="font-display text-xs font-bold leading-snug pr-4">
                  {isEn ? svc.titleEn : svc.titleFr}
                </p>
              </div>
            ))}
          </div>

          {/* Attribute Rows */}
          {visibleRows.map((row) => (
            <div
              key={row.key}
              className={`rounded-2xl p-2.5 border transition-colors ${
                row.hasDiff
                  ? darkMode
                    ? 'bg-amber-500/10 border-amber-400/30'
                    : 'bg-amber-50/90 border-amber-300/70'
                  : darkMode
                  ? 'bg-white/5 border-white/10'
                  : 'bg-slate-50/70 border-slate-200/60'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {isEn ? row.labelEn : row.labelFr}
                </span>
                {row.hasDiff ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300">
                    <AlertCircle className="w-3 h-3" />
                    {isEn ? 'Differs' : 'Diffère'}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <Check className="w-3 h-3" />
                    {isEn ? 'Same' : 'Identique'}
                  </span>
                )}
              </div>

              <div
                className="grid gap-2"
                style={{
                  gridTemplateColumns: `repeat(${services.length}, minmax(135px, 1fr))`,
                }}
              >
                {row.values.map((val, idx) => (
                  <div
                    key={`${row.key}-${services[idx].id}`}
                    className={`text-xs font-semibold rounded-xl px-2.5 py-1.5 ${
                      row.hasDiff
                        ? darkMode
                          ? 'bg-slate-950/60 text-amber-200'
                          : 'bg-white text-slate-900 shadow-2xs'
                        : darkMode
                        ? 'bg-white/5 text-slate-300'
                        : 'bg-white/70 text-slate-600'
                    }`}
                  >
                    {val}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
