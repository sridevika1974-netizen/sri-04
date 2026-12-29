import {
  ShieldCheck,
  ArrowRight,
  CreditCard,
  FileText,
  Plane,
  HeartPulse,
  CalendarClock,
  AlertTriangle,
} from 'lucide-react';
import { BENEFIT_PAYMENTS, CITIZEN_PROFILE } from '../../data/mockGovData';
import type { Language, TabId } from '../../types/civicard';

interface HomeViewProps {
  language: Language;
  darkMode: boolean;
  onNavigate: (tab: TabId) => void;
  onOpenQuickService: (serviceId: string) => void;
}

export function HomeView({
  language,
  darkMode,
  onNavigate,
  onOpenQuickService,
}: HomeViewProps) {
  const isEn = language === 'en';

  const quickActions = [
    {
      id: 'wallet',
      labelEn: 'Digital ID',
      labelFr: 'ID numérique',
      icon: CreditCard,
      color: 'bg-red-500/10 text-[#d80621]',
      onClick: () => onNavigate('wallet'),
    },
    {
      id: 'cra-tax',
      labelEn: 'CRA Tax',
      labelFr: 'Impôts ARC',
      icon: FileText,
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
      onClick: () => onOpenQuickService('cra-tax'),
    },
    {
      id: 'passport-renew',
      labelEn: 'Passport',
      labelFr: 'Passeport',
      icon: Plane,
      color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
      onClick: () => onOpenQuickService('passport-renew'),
    },
    {
      id: 'health-immunization',
      labelEn: 'Health',
      labelFr: 'Santé',
      icon: HeartPulse,
      color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      onClick: () => onOpenQuickService('health-immunization'),
    },
  ];

  return (
    <div className="p-4 space-y-5">
      {/* Citizen Hero Card */}
      <div className="rounded-3xl p-4 bg-gradient-to-br from-[#d80621] via-[#b8051b] to-[#7a0412] text-white shadow-lg shadow-red-900/20">
        <div className="flex items-start justify-between">
          <div>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" />
              {isEn ? 'GCKey Verified' : 'CléGC vérifiée'}
            </span>
            <h1 className="text-xl font-bold mt-2.5 tracking-tight">
              {isEn ? 'Welcome back,' : 'Bonjour,'} {CITIZEN_PROFILE.fullName.split(' ')[0]}
            </h1>
            <p className="text-xs text-red-100/90 mt-0.5">
              {CITIZEN_PROFILE.province} • ID {CITIZEN_PROFILE.gckeyId}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('wallet')}
            className="text-xs font-semibold bg-white text-[#d80621] px-3 py-1.5 rounded-xl shadow-sm hover:bg-red-50 transition-colors cursor-pointer"
          >
            {isEn ? 'Open ID' : 'Ouvrir ID'}
          </button>
        </div>

        <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs text-red-100">
          <span>{isEn ? '4 Active Credentials' : '4 justificatifs actifs'}</span>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1 font-semibold text-white hover:underline cursor-pointer"
          >
            {isEn ? 'All Services' : 'Tous les services'}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Urgent Action Banner */}
      <button
        type="button"
        onClick={() => onOpenQuickService('passport-renew')}
        className={`w-full text-left rounded-2xl p-3.5 border flex items-start gap-3 transition-colors cursor-pointer ${
          darkMode
            ? 'bg-amber-950/30 border-amber-800/60 hover:bg-amber-950/50'
            : 'bg-amber-50 border-amber-200 hover:bg-amber-100/70'
        }`}
      >
        <div className="p-2 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 shrink-0">
          <AlertTriangle className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-amber-900 dark:text-amber-300">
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
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 px-0.5">
          {isEn ? 'Quick Actions' : 'Actions rapides'}
        </h2>
        <div className="grid grid-cols-4 gap-2">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                type="button"
                onClick={action.onClick}
                className={`flex flex-col items-center justify-center py-3 px-1 rounded-2xl border transition-all active:scale-95 cursor-pointer ${
                  darkMode
                    ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                    : 'bg-white border-slate-200/80 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div className={`p-2.5 rounded-xl mb-1.5 ${action.color}`}>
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

      {/* Upcoming Federal Deposits */}
      <section>
        <div className="flex items-center justify-between mb-2.5 px-0.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {isEn ? 'Federal Benefits & Deposits' : 'Prestations et dépôts'}
          </h2>
          <span className="text-[11px] font-medium text-[#d80621]">
            {isEn ? 'Direct Deposit' : 'Dépôt direct'}
          </span>
        </div>

        <div className="space-y-2.5">
          {BENEFIT_PAYMENTS.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl p-3.5 border flex items-center justify-between ${
                darkMode
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-white border-slate-200/80 shadow-xs'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`p-2.5 rounded-xl shrink-0 ${
                    item.status === 'scheduled'
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : 'bg-slate-500/10 text-slate-500'
                  }`}
                >
                  <CalendarClock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate">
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
                <p className="text-sm font-bold">{item.amount}</p>
                <span
                  className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mt-0.5 ${
                    item.status === 'scheduled'
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : darkMode
                      ? 'bg-slate-800 text-slate-400'
                      : 'bg-slate-100 text-slate-600'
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
