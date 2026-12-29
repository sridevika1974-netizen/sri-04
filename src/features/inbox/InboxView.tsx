import { CheckCheck, Lock, UserCheck, BellRing } from 'lucide-react';
import { CITIZEN_PROFILE } from '../../data/mockGovData';
import type { GovNotification, Language } from '../../types/civicard';

interface InboxViewProps {
  language: Language;
  darkMode: boolean;
  notifications: GovNotification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onTriggerPassportRenewal: () => void;
}

export function InboxView({
  language,
  darkMode,
  notifications,
  onMarkRead,
  onMarkAllRead,
  onTriggerPassportRenewal,
}: InboxViewProps) {
  const isEn = language === 'en';
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="p-4 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold tracking-tight">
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
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#d80621] hover:underline cursor-pointer"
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
            className={`rounded-2xl p-3.5 border transition-colors cursor-pointer ${
              !notif.read
                ? darkMode
                  ? 'bg-slate-900 border-red-900/60'
                  : 'bg-white border-red-200 shadow-xs'
                : darkMode
                ? 'bg-slate-900/60 border-slate-800/80 opacity-80'
                : 'bg-white/70 border-slate-200/70 opacity-85'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                {!notif.read ? (
                  <span className="w-2 h-2 rounded-full bg-[#d80621] shrink-0" />
                ) : (
                  <BellRing className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                )}
                <span className="text-[11px] font-bold text-[#d80621] truncate">
                  {isEn ? notif.senderEn : notif.senderFr}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 shrink-0">
                {notif.timestamp}
              </span>
            </div>

            <h2 className="text-sm font-bold mt-1">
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
                className="mt-2.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-[#d80621] text-white hover:bg-[#b8051b] transition-colors cursor-pointer"
              >
                {isEn ? notif.actionLabelEn : notif.actionLabelFr}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Citizen Account & Security Summary */}
      <section
        className={`rounded-2xl p-4 border space-y-2.5 ${
          darkMode
            ? 'bg-slate-900 border-slate-800'
            : 'bg-white border-slate-200/80 shadow-xs'
        }`}
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
          <Lock className="w-3.5 h-3.5 text-emerald-500" />
          <span>{isEn ? 'GCKey Session & Profile' : 'Session CléGC et profil'}</span>
        </div>

        <div className="flex items-center justify-between text-xs pt-1">
          <span className="text-slate-400">{isEn ? 'Citizen' : 'Citoyen'}</span>
          <span className="font-semibold flex items-center gap-1">
            <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
            {CITIZEN_PROFILE.fullName}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">{isEn ? 'Province' : 'Province'}</span>
          <span className="font-semibold">{CITIZEN_PROFILE.province}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">
            {isEn ? 'Last Verified Sign-In' : 'Dernière connexion'}
          </span>
          <span className="font-semibold">{CITIZEN_PROFILE.lastLogin}</span>
        </div>
      </section>
    </div>
  );
}
