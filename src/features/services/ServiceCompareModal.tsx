import { useState } from 'react';
import {
  X,
  GitCompareArrows,
  Sparkles,
  Check,
  AlertCircle,
  Zap,
  FileText,
  Trophy,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
} from 'lucide-react';
import type {
  GovService,
  Language,
  SavedComparison,
  ServiceCategory,
} from '../../types/civicard';

interface ServiceCompareModalProps {
  services: GovService[];
  language: Language;
  darkMode: boolean;
  savedComparisons: SavedComparison[];
  onSaveComparison: (title: string, serviceIds: string[]) => void;
  onClose: () => void;
  onRemoveService: (id: string) => void;
  onChooseService: (service: GovService) => void;
}

const CATEGORY_GRADIENTS: Record<Exclude<ServiceCategory, 'all'>, string> = {
  tax: 'from-blue-500 to-cyan-500',
  travel: 'from-violet-500 to-indigo-600',
  health: 'from-emerald-500 to-teal-500',
  benefits: 'from-rose-500 to-pink-600',
  employment: 'from-amber-500 to-orange-500',
};

interface CompareRow {
  key: string;
  labelEn: string;
  labelFr: string;
  getValue: (svc: GovService, isEn: boolean) => string;
  getBarPercent?: (svc: GovService) => number;
}

const getSpeedScore = (estimatedTime: string): number => {
  const lower = estimatedTime.toLowerCase();
  if (lower.includes('instant')) return 100;
  if (lower.includes('3 min')) return 88;
  if (lower.includes('5 min')) return 80;
  return 35;
};

const COMPARE_ROWS: CompareRow[] = [
  {
    key: 'time',
    labelEn: 'Processing Speed',
    labelFr: 'Rapidité',
    getValue: (s) => s.estimatedTime,
    getBarPercent: (s) => getSpeedScore(s.estimatedTime),
  },
  {
    key: 'docs',
    labelEn: 'Required Docs',
    labelFr: 'Documents requis',
    getValue: (s, isEn) =>
      `${s.requiredDocsEn.length} ${isEn ? 'documents' : 'documents'}`,
    getBarPercent: (s) => Math.min(100, s.requiredDocsEn.length * 30),
  },
  {
    key: 'steps',
    labelEn: 'Process Steps',
    labelFr: 'Étapes',
    getValue: (s, isEn) => `${s.stepsEn.length} ${isEn ? 'steps' : 'étapes'}`,
    getBarPercent: (s) => Math.min(100, s.stepsEn.length * 30),
  },
  {
    key: 'department',
    labelEn: 'Department',
    labelFr: 'Ministère',
    getValue: (s, isEn) => (isEn ? s.departmentEn : s.departmentFr),
  },
  {
    key: 'status',
    labelEn: 'Current Status',
    labelFr: 'Statut actuel',
    getValue: (s, isEn) => (isEn ? s.statusEn : s.statusFr),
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
  savedComparisons,
  onSaveComparison,
  onClose,
  onRemoveService,
  onChooseService,
}: ServiceCompareModalProps) {
  const isEn = language === 'en';
  const [onlyDifferences, setOnlyDifferences] = useState(false);

  const currentKey = [...services.map((s) => s.id)].sort().join('|');
  const isAlreadySaved = savedComparisons.some(
    (c) => [...c.serviceIds].sort().join('|') === currentKey
  );

  const handleSave = () => {
    const title = services
      .map((s) => (isEn ? s.titleEn.split(' ')[0] : s.titleFr.split(' ')[0]))
      .join(' vs ');
    onSaveComparison(
      title,
      services.map((s) => s.id)
    );
  };

  const rowsWithDiff = COMPARE_ROWS.map((row) => {
    const values = services.map((s) => row.getValue(s, isEn));
    const hasDiff = new Set(values).size > 1;
    return { ...row, values, hasDiff };
  });

  const visibleRows = onlyDifferences
    ? rowsWithDiff.filter((r) => r.hasDiff)
    : rowsWithDiff;

  const diffCount = rowsWithDiff.filter((r) => r.hasDiff).length;

  // Smart winners
  const fastestService = [...services].sort(
    (a, b) => getSpeedScore(b.estimatedTime) - getSpeedScore(a.estimatedTime)
  )[0];
  const fewestDocsService = [...services].sort(
    (a, b) => a.requiredDocsEn.length - b.requiredDocsEn.length
  )[0];

  return (
    <div className="fixed sm:absolute inset-0 z-30 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-2.5">
      <div
        className={`w-full max-h-[90%] flex flex-col rounded-3xl shadow-2xl border backdrop-blur-2xl overflow-hidden ${
          darkMode
            ? 'bg-slate-900/95 border-white/15 text-slate-100'
            : 'bg-white/95 border-white text-slate-900'
        }`}
      >
        {/* Vibrant Header */}
        <div className="px-4 py-3.5 bg-gradient-to-r from-indigo-600 via-violet-600 to-rose-600 text-white flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md">
              <GitCompareArrows className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm leading-tight">
                {isEn ? 'Smart Service Comparison' : 'Comparaison intelligente'}
              </h3>
              <p className="text-[11px] text-white/80">
                {services.length} {isEn ? 'services' : 'services'} • {diffCount}{' '}
                {isEn ? 'key differences' : 'différences clés'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="p-1.5 rounded-full hover:bg-white/20 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Smart Insights Summary Strip */}
        <div
          className={`px-3.5 py-2.5 border-b flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0 ${
            darkMode
              ? 'bg-white/5 border-white/10'
              : 'bg-indigo-50/70 border-indigo-100'
          }`}
        >
          <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-2xs">
            <Zap className="w-3 h-3" />
            {isEn ? 'Fastest:' : 'Plus rapide :'}{' '}
            {isEn ? fastestService.titleEn.split(' ')[0] : fastestService.titleFr.split(' ')[0]}{' '}
            ({fastestService.estimatedTime})
          </span>
          <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-2xs">
            <FileText className="w-3 h-3" />
            {isEn ? 'Fewest Docs:' : 'Moins de docs :'}{' '}
            {fewestDocsService.requiredDocsEn.length}
          </span>
        </div>

        {/* Filter Bar */}
        <div className="px-4 py-2 flex items-center justify-between gap-2 border-b border-slate-200/50 dark:border-white/5 shrink-0">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
            <Sparkles className="w-3.5 h-3.5" />
            {isEn ? 'Smart highlights active' : 'Surlignage intelligent actif'}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleSave}
              disabled={isAlreadySaved}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                isAlreadySaved
                  ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 cursor-default'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs cursor-pointer'
              }`}
            >
              {isAlreadySaved ? (
                <>
                  <BookmarkCheck className="w-3 h-3" />
                  {isEn ? 'Saved' : 'Enregistré'}
                </>
              ) : (
                <>
                  <Bookmark className="w-3 h-3" />
                  {isEn ? 'Save' : 'Enregistrer'}
                </>
              )}
            </button>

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
              {isEn ? 'Diffs Only' : 'Différences'}
            </button>
          </div>
        </div>

        {/* Scrollable Comparison Body */}
        <div className="flex-1 overflow-auto no-scrollbar p-3 space-y-2.5">
          {/* Colorful Service Header Cards */}
          <div
            className="grid gap-2"
            style={{
              gridTemplateColumns: `repeat(${services.length}, minmax(140px, 1fr))`,
            }}
          >
            {services.map((svc) => {
              const grad = CATEGORY_GRADIENTS[svc.category];
              const isFastest = svc.id === fastestService.id;
              return (
                <div
                  key={svc.id}
                  className={`rounded-2xl p-3 text-white bg-gradient-to-br ${grad} shadow-md relative`}
                >
                  {services.length > 2 && (
                    <button
                      type="button"
                      onClick={() => onRemoveService(svc.id)}
                      aria-label="Remove from comparison"
                      className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/20 hover:bg-black/35 text-white cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}

                  {isFastest && (
                    <span className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-white/25 backdrop-blur-sm mb-1.5">
                      <Trophy className="w-2.5 h-2.5 text-amber-300" />
                      {isEn ? 'Top Speed' : 'Plus rapide'}
                    </span>
                  )}

                  <p className="font-display text-xs font-bold leading-snug pr-3">
                    {isEn ? svc.titleEn : svc.titleFr}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Visual Multi-Metric Comparison Chart */}
          <div
            className={`rounded-2xl p-3 border space-y-2.5 ${
              darkMode
                ? 'bg-white/5 border-white/10'
                : 'bg-slate-50/90 border-slate-200/80'
            }`}
          >
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {isEn ? 'Overall Efficiency Chart' : 'Graphique d’efficacité'}
            </p>
            {services.map((svc) => {
              const speed = getSpeedScore(svc.estimatedTime);
              const simplicity = Math.max(25, 100 - svc.requiredDocsEn.length * 18);
              const overall = Math.round((speed + simplicity) / 2);
              const grad = CATEGORY_GRADIENTS[svc.category];
              return (
                <div key={`chart-${svc.id}`} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="truncate pr-2">
                      {isEn ? svc.titleEn : svc.titleFr}
                    </span>
                    <span className="shrink-0 text-rose-500">{overall}%</span>
                  </div>
                  <div
                    className={`w-full h-2 rounded-full overflow-hidden ${
                      darkMode ? 'bg-white/10' : 'bg-slate-200/80'
                    }`}
                  >
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${grad} transition-all duration-500`}
                      style={{ width: `${overall}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Attribute Comparison Rows with Visual Bars */}
          {visibleRows.map((row) => (
            <div
              key={row.key}
              className={`rounded-2xl p-2.5 border transition-colors ${
                row.hasDiff
                  ? darkMode
                    ? 'bg-gradient-to-br from-amber-500/15 to-rose-500/10 border-amber-400/35'
                    : 'bg-gradient-to-br from-amber-50 to-rose-50/60 border-amber-300/80'
                  : darkMode
                  ? 'bg-white/5 border-white/10'
                  : 'bg-slate-50/80 border-slate-200/70'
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
                    {isEn ? 'Match' : 'Identique'}
                  </span>
                )}
              </div>

              <div
                className="grid gap-2"
                style={{
                  gridTemplateColumns: `repeat(${services.length}, minmax(140px, 1fr))`,
                }}
              >
                {row.values.map((val, idx) => {
                  const svc = services[idx];
                  const pct = row.getBarPercent ? row.getBarPercent(svc) : null;
                  const grad = CATEGORY_GRADIENTS[svc.category];
                  return (
                    <div
                      key={`${row.key}-${svc.id}`}
                      className={`text-xs font-semibold rounded-xl px-2.5 py-2 space-y-1.5 ${
                        row.hasDiff
                          ? darkMode
                            ? 'bg-slate-950/65 text-amber-200'
                            : 'bg-white text-slate-900 shadow-2xs'
                          : darkMode
                          ? 'bg-white/5 text-slate-300'
                          : 'bg-white/75 text-slate-600'
                      }`}
                    >
                      <div className="leading-snug">{val}</div>
                      {pct !== null && (
                        <div className="w-full h-1.5 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${grad}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Action Buttons per Compared Service */}
          <div
            className="grid gap-2 pt-1"
            style={{
              gridTemplateColumns: `repeat(${services.length}, minmax(140px, 1fr))`,
            }}
          >
            {services.map((svc) => (
              <button
                key={`pick-${svc.id}`}
                type="button"
                onClick={() => onChooseService(svc)}
                className="py-2 px-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-indigo-600 hover:brightness-110 text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-sm cursor-pointer"
              >
                <span>{isEn ? 'Open Service' : 'Ouvrir'}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
