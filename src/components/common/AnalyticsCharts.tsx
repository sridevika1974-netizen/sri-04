import { TrendingUp, Bookmark, Heart, ShieldCheck, Bell } from 'lucide-react';
import type { Language } from '../../types/civicard';

interface UserActivityStatsProps {
  language: Language;
  darkMode: boolean;
  favoritesCount: number;
  comparisonsCount: number;
  readNoticesCount: number;
  totalNoticesCount: number;
}

const WEEKLY_ACTIVITY = [
  { dayEn: 'Mon', dayFr: 'Lun', value: 45, label: '2' },
  { dayEn: 'Tue', dayFr: 'Mar', value: 70, label: '4' },
  { dayEn: 'Wed', dayFr: 'Mer', value: 55, label: '3' },
  { dayEn: 'Thu', dayFr: 'Jeu', value: 92, label: '6' },
  { dayEn: 'Fri', dayFr: 'Ven', value: 80, label: '5' },
  { dayEn: 'Sat', dayFr: 'Sam', value: 35, label: '2' },
  { dayEn: 'Sun', dayFr: 'Dim', value: 62, label: '4' },
];

const CATEGORY_SEGMENTS = [
  { labelEn: 'Tax & CRA', labelFr: 'Impôts', pct: 32, color: '#3b82f6' },
  { labelEn: 'Passport', labelFr: 'Passeport', pct: 24, color: '#8b5cf6' },
  { labelEn: 'Health', labelFr: 'Santé', pct: 22, color: '#10b981' },
  { labelEn: 'Benefits', labelFr: 'Prestations', pct: 22, color: '#f43f5e' },
];

export function UserActivityStats({
  language,
  darkMode,
  favoritesCount,
  comparisonsCount,
  readNoticesCount,
  totalNoticesCount,
}: UserActivityStatsProps) {
  const isEn = language === 'en';

  const kpis = [
    {
      labelEn: 'Credentials',
      labelFr: 'Cartes',
      value: '4',
      icon: ShieldCheck,
      grad: 'from-emerald-500 to-teal-500',
    },
    {
      labelEn: 'Favorites',
      labelFr: 'Favoris',
      value: String(favoritesCount),
      icon: Heart,
      grad: 'from-rose-500 to-pink-600',
    },
    {
      labelEn: 'Saved Cmp',
      labelFr: 'Comp.',
      value: String(comparisonsCount),
      icon: Bookmark,
      grad: 'from-indigo-500 to-violet-600',
    },
    {
      labelEn: 'Read',
      labelFr: 'Lus',
      value: `${readNoticesCount}/${totalNoticesCount}`,
      icon: Bell,
      grad: 'from-amber-500 to-orange-500',
    },
  ];

  // SVG Donut calculation (r=32, circumference ≈ 201.06)
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const segmentsWithOffsets = CATEGORY_SEGMENTS.reduce<
    Array<(typeof CATEGORY_SEGMENTS)[number] & { offset: number; dash: number }>
  >((acc, seg) => {
    const prevPct = acc.reduce((sum, item) => sum + item.pct, 0);
    acc.push({
      ...seg,
      dash: (seg.pct / 100) * circumference,
      offset: -((prevPct / 100) * circumference),
    });
    return acc;
  }, []);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between px-0.5">
        <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-400">
          {isEn ? 'Activity & Service Analytics' : 'Activité et statistiques'}
        </h2>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-500">
          <TrendingUp className="w-3.5 h-3.5" />
          +18% {isEn ? 'this week' : 'cette sem.'}
        </span>
      </div>

      {/* 4 Compact KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.labelEn}
              className={`rounded-2xl p-2.5 border backdrop-blur-xl text-center ${
                darkMode
                  ? 'bg-white/5 border-white/10'
                  : 'bg-white/80 border-white shadow-xs'
              }`}
            >
              <div
                className={`w-7 h-7 mx-auto rounded-xl bg-gradient-to-br ${kpi.grad} text-white flex items-center justify-center shadow-xs mb-1.5`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
              <p className="font-display text-sm font-extrabold leading-none">
                {kpi.value}
              </p>
              <p className="text-[9px] font-semibold text-slate-400 mt-1 truncate">
                {isEn ? kpi.labelEn : kpi.labelFr}
              </p>
            </div>
          );
        })}
      </div>

      {/* Weekly Activity Bar Chart + Service Breakdown Donut */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {/* Weekly Bar Chart */}
        <div
          className={`rounded-2xl p-3 border backdrop-blur-xl ${
            darkMode
              ? 'bg-white/5 border-white/10'
              : 'bg-white/80 border-white shadow-xs'
          }`}
        >
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            {isEn ? 'Weekly Activity' : 'Activité hebdo'}
          </p>
          <div className="h-24 flex items-end justify-between gap-1.5 pt-2">
            {WEEKLY_ACTIVITY.map((d) => (
              <div
                key={d.dayEn}
                className="flex-1 flex flex-col items-center gap-1 h-full justify-end"
              >
                <div className="w-full flex-1 flex items-end">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-rose-500 via-pink-500 to-indigo-500 transition-all duration-500"
                    style={{ height: `${d.value}%` }}
                    title={`${d.label} actions`}
                  />
                </div>
                <span className="text-[9px] font-semibold text-slate-400">
                  {isEn ? d.dayEn : d.dayFr}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Service Usage Donut Chart */}
        <div
          className={`rounded-2xl p-3 border backdrop-blur-xl flex flex-col justify-between ${
            darkMode
              ? 'bg-white/5 border-white/10'
              : 'bg-white/80 border-white shadow-xs'
          }`}
        >
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {isEn ? 'Top Categories' : 'Catégories'}
          </p>

          <div className="flex items-center gap-2 my-1">
            <svg viewBox="0 0 84 84" className="w-16 h-16 -rotate-90 shrink-0">
              {segmentsWithOffsets.map((seg) => (
                  <circle
                    key={seg.labelEn}
                    cx="42"
                    cy="42"
                    r={radius}
                    fill="transparent"
                    stroke={seg.color}
                    strokeWidth="10"
                    strokeDasharray={`${seg.dash} ${circumference}`}
                    strokeDashoffset={seg.offset}
                    strokeLinecap="round"
                  />
              ))}
            </svg>

            <div className="space-y-1 min-w-0 flex-1">
              {CATEGORY_SEGMENTS.map((seg) => (
                <div
                  key={seg.labelEn}
                  className="flex items-center justify-between text-[9px] font-semibold"
                >
                  <span className="flex items-center gap-1 truncate">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="truncate">
                      {isEn ? seg.labelEn : seg.labelFr}
                    </span>
                  </span>
                  <span className="text-slate-400 ml-1">{seg.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
