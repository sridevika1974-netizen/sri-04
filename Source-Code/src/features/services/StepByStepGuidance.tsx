import { useState } from 'react';
import {
  CheckCircle2,
  ShieldCheck,
  FileCheck2,
  Send,
  ArrowRight,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { Language } from '../../types/civicard';

interface StepByStepGuidanceProps {
  steps: string[];
  language: Language;
  darkMode: boolean;
  onAllStepsComplete?: () => void;
}

const STEP_ICONS = [ShieldCheck, FileCheck2, Send];

export function StepByStepGuidance({
  steps,
  language,
  darkMode,
  onAllStepsComplete,
}: StepByStepGuidanceProps) {
  const isEn = language === 'en';
  const [completedCount, setCompletedCount] = useState(0);

  const total = steps.length;
  const percent = total > 0 ? Math.round((completedCount / total) * 100) : 0;
  const isDone = completedCount >= total;

  const handleAdvance = () => {
    if (completedCount < total) {
      const next = completedCount + 1;
      setCompletedCount(next);
      if (next >= total && onAllStepsComplete) {
        onAllStepsComplete();
      }
    }
  };

  const handleReset = () => {
    setCompletedCount(0);
  };

  return (
    <div
      className={`rounded-2xl p-3.5 border space-y-3 ${
        darkMode
          ? 'bg-white/5 border-white/10'
          : 'bg-slate-50/90 border-slate-200/80'
      }`}
    >
      {/* Header + Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-bold uppercase tracking-wider text-slate-400">
            {isEn ? 'Step-by-Step Guidance' : 'Guide étape par étape'}
          </span>
          <span className="font-bold text-rose-500">
            {completedCount}/{total} • {percent}%
          </span>
        </div>

        <div
          className={`w-full h-2 rounded-full overflow-hidden ${
            darkMode ? 'bg-white/10' : 'bg-slate-200/80'
          }`}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-indigo-600 transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* Interactive Steps Timeline */}
      <div className="space-y-2.5">
        {steps.map((step, idx) => {
          const isCompleted = idx < completedCount;
          const isCurrent = idx === completedCount;
          const StepIcon = STEP_ICONS[idx % STEP_ICONS.length];

          return (
            <button
              key={step}
              type="button"
              onClick={() => setCompletedCount(idx + 1)}
              className={`w-full text-left flex items-start gap-3 p-2.5 rounded-xl border transition-all cursor-pointer ${
                isCompleted
                  ? darkMode
                    ? 'bg-emerald-500/10 border-emerald-400/30'
                    : 'bg-emerald-50/80 border-emerald-200'
                  : isCurrent
                  ? darkMode
                    ? 'bg-rose-500/15 border-rose-400/40 shadow-sm'
                    : 'bg-white border-rose-300 shadow-xs'
                  : darkMode
                  ? 'bg-white/5 border-white/5 opacity-65'
                  : 'bg-white/60 border-slate-200/60 opacity-75'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                  isCompleted
                    ? 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-xs'
                    : isCurrent
                    ? 'bg-gradient-to-br from-rose-500 to-indigo-600 text-white shadow-sm'
                    : darkMode
                    ? 'bg-white/10 text-slate-400'
                    : 'bg-slate-200/80 text-slate-500'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <StepIcon className="w-4 h-4" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {isEn ? `Step ${idx + 1}` : `Étape ${idx + 1}`}
                  </span>
                  {isCurrent && (
                    <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-300">
                      {isEn ? 'Current' : 'En cours'}
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold leading-snug mt-0.5">
                  {step}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Step Action Footer */}
      {isDone ? (
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <Sparkles className="w-4 h-4" />
            {isEn ? 'All steps completed!' : 'Toutes les étapes terminées !'}
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            {isEn ? 'Reset' : 'Réinitialiser'}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleAdvance}
          className="w-full py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-rose-600 hover:brightness-110 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
        >
          <span>
            {isEn
              ? `Complete Step ${completedCount + 1}`
              : `Terminer l’étape ${completedCount + 1}`}
          </span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
