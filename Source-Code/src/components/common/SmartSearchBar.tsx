import { Search, X, Sparkles } from 'lucide-react';
import type { GovService, Language, ServiceCategory } from '../../types/civicard';

interface SmartSearchBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  category: ServiceCategory;
  onCategoryChange: (c: ServiceCategory) => void;
  allServices: GovService[];
  filteredCount: number;
  language: Language;
  darkMode: boolean;
}

const QUICK_TAGS = [
  { query: 'CRA', labelEn: 'CRA', labelFr: 'ARC' },
  { query: 'Passport', labelEn: 'Passport', labelFr: 'Passeport' },
  { query: 'Instant', labelEn: 'Instant', labelFr: 'Instantané' },
  { query: 'Health', labelEn: 'Health', labelFr: 'Santé' },
  { query: 'Free', labelEn: 'Free', labelFr: 'Gratuit' },
];

export function SmartSearchBar({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  allServices,
  filteredCount,
  language,
  darkMode,
}: SmartSearchBarProps) {
  const isEn = language === 'en';

  const categories: { id: ServiceCategory; labelEn: string; labelFr: string }[] =
    [
      { id: 'all', labelEn: 'All', labelFr: 'Tout' },
      { id: 'tax', labelEn: 'Tax & CRA', labelFr: 'Impôts' },
      { id: 'travel', labelEn: 'Passport', labelFr: 'Passeport' },
      { id: 'health', labelEn: 'Health', labelFr: 'Santé' },
      { id: 'benefits', labelEn: 'Benefits', labelFr: 'Prestations' },
      { id: 'employment', labelEn: 'EI & Jobs', labelFr: 'Emploi' },
    ];

  const getCategoryCount = (catId: ServiceCategory) => {
    if (catId === 'all') return allServices.length;
    return allServices.filter((s) => s.category === catId).length;
  };

  return (
    <div className="space-y-2.5">
      {/* Smart Search Input */}
      <div
        className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border backdrop-blur-xl transition-all ${
          darkMode
            ? 'bg-white/5 border-white/15 focus-within:border-rose-400 focus-within:bg-white/10'
            : 'bg-white/85 border-white shadow-sm shadow-indigo-950/5 focus-within:border-rose-400 focus-within:bg-white'
        }`}
      >
        <Search className="w-4 h-4 text-rose-500 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={
            isEn
              ? 'Smart search: CRA, Passport, Instant, Free...'
              : 'Recherche intelligente : ARC, Passeport...'
          }
          className="w-full bg-transparent text-xs outline-none placeholder:text-slate-400"
        />

        <span
          className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${
            darkMode
              ? 'bg-white/10 text-slate-300'
              : 'bg-rose-50 text-rose-600'
          }`}
        >
          {filteredCount} {isEn ? 'found' : 'trouvé(s)'}
        </span>

        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Clear search"
            className="p-1 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 text-slate-400 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Smart Quick-Suggestion Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold text-slate-400 pr-0.5">
          <Sparkles className="w-3 h-3 text-amber-500" />
          {isEn ? 'Try:' : 'Essayer :'}
        </span>
        {QUICK_TAGS.map((tag) => {
          const isTagActive = query.toLowerCase() === tag.query.toLowerCase();
          return (
            <button
              key={tag.query}
              type="button"
              onClick={() =>
                onQueryChange(isTagActive ? '' : tag.query)
              }
              className={`shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-semibold transition-all cursor-pointer ${
                isTagActive
                  ? 'bg-amber-500 text-white shadow-2xs'
                  : darkMode
                  ? 'bg-white/5 text-slate-300 hover:bg-white/10 ring-1 ring-white/10'
                  : 'bg-white/70 text-slate-600 hover:bg-white ring-1 ring-slate-200/70'
              }`}
            >
              {isEn ? tag.labelEn : tag.labelFr}
            </button>
          );
        })}
      </div>

      {/* Category Filter Pills with Live Counts */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {categories.map((cat) => {
          const active = category === cat.id;
          const count = getCategoryCount(cat.id);
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategoryChange(cat.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-rose-500 via-[#d80621] to-indigo-600 text-white shadow-md shadow-rose-500/25'
                  : darkMode
                  ? 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 backdrop-blur-md'
                  : 'bg-white/75 text-slate-600 border border-white hover:bg-white shadow-xs backdrop-blur-md'
              }`}
            >
              <span>{isEn ? cat.labelEn : cat.labelFr}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  active
                    ? 'bg-white/25 text-white'
                    : darkMode
                    ? 'bg-white/10 text-slate-400'
                    : 'bg-slate-200/70 text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
