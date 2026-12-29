import { CheckCheck, Lock, UserCheck, BellRing, LogOut } from 'lucide-react';
import { CITIZEN_PROFILE } from '../../data/mockGovData';
import type { GovNotification, Language } from '../../types/civicard';

interface InboxViewProps {
  language: Language;
  darkMode: boolean;
  citizenName: string;
  citizenProvince: string;
  notifications: GovNotification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onTriggerPassportRenewal: () => void;
  onOpenCitizenForm: () => void;
  onSignOut: () => void;
}

export function InboxView({
  language,
  darkMode,
  citizenName,
  citizenProvince,
  notifications,
  onMarkRead,
  onMarkAllRead,
  onTriggerPassportRenewal,
  onOpenCitizenForm,
  onSignOut,
}: InboxViewProps) {
  const isEn = language === 'en';
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="p-4 space-y-5 relative z-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight">
            {isEn ? 'Official Inbox' : 'Boîte officielle'}
          </h1>
          <p
            className={`text-xs ${
              darkMode ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {isEn
              ? 'Secure notices from CRA, IRCC & Service Canada'
              : 'Avis sécurisés de l’ARC, IRCC et Service Canada'}
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            {isEn ? 'Mark all' : 'Tout lire'}
          </button>
        )}
      </div>

      {/* Notices */}
      <div className="space-y-2.5">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            onClick={() => onMarkRead(notif.id)}
            className={`rounded-2xl p-3.5 border backdrop-blur-xl transition-all cursor-pointer ${
              !notif.read
                ? darkMode
                  ? 'bg-gradient-to-br from-rose-500/15 to-indigo-500/10 border-rose-400/35 shadow-md shadow-rose-950/20'
                  : 'bg-white/90 border-rose-200 shadow-sm shadow-rose-500/10'
                : darkMode
                ? 'bg-white/5 border-white/10 opacity-75'
                : 'bg-white/60 border-white/70 opacity-85'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                {!notif.read ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 shadow-xs shadow-rose-500 shrink-0" />
                ) : (
                  <BellRing className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                )}
                <span className="text-[11px] font-bold bg-gradient-to-r from-rose-600 to-indigo-600 dark:from-rose-400 dark:to-indigo-400 bg-clip-text text-transparent truncate">
                  {isEn ? notif.senderEn : notif.senderFr}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 shrink-0">
                {notif.timestamp}
              </span>
            </div>

            <h2 className="font-display text-sm font-bold mt-1">
              {isEn ? notif.titleEn : notif.titleFr}
            </h2>
            <p
              className={`text-xs mt-1 leading-relaxed ${
                darkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {isEn ? notif.bodyEn : notif.bodyFr}
            </p>

            {notif.actionLabelEn && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onMarkRead(notif.id);
                  onTriggerPassportRenewal();
                }}
                className="mt-2.5 text-xs font-bold px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-500 via-[#d80621] to-pink-600 text-white shadow-md shadow-rose-500/25 hover:brightness-110 transition-all cursor-pointer"
              >
                {isEn ? notif.actionLabelEn : notif.actionLabelFr}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Citizen Account & Security Summary */}
      <section
        className={`rounded-2xl p-4 border backdrop-blur-xl space-y-2.5 ${
          darkMode
            ? 'bg-gradient-to-br from-indigo-500/10 to-emerald-500/10 border-white/15'
            : 'bg-white/80 border-white shadow-sm shadow-indigo-950/5'
        }`}
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
          <div className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-500">
            <Lock className="w-3.5 h-3.5" />
          </div>
          <span>{isEn ? 'GCKey Session & Profile' : 'Session CléGC et profil'}</span>
        </div>

        <div className="flex items-center justify-between text-xs pt-1">
          <span className="text-slate-400">{isEn ? 'Citizen' : 'Citoyen'}</span>
          <span className="font-bold flex items-center gap-1">
            <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
            {citizenName}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">{isEn ? 'Province' : 'Province'}</span>
          <span className="font-semibold">{citizenProvince}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">
            {isEn ? 'Last Verified Sign-In' : 'Dernière connexion'}
          </span>
          <span className="font-semibold">{CITIZEN_PROFILE.lastLogin}</span>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-2">
          <button
            type="button"
            onClick={onOpenCitizenForm}
            className="py-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 text-xs font-bold transition-colors cursor-pointer"
          >
            {isEn ? 'Edit Details' : 'Modifier profil'}
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="py-2 rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            {isEn ? 'Sign Out' : 'Déconnexion'}
          </button>
        </div>
      </section>
    </div>
  );
}
