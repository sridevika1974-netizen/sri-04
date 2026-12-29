import { useState } from 'react';
import {
  CheckCheck,
  Lock,
  UserCheck,
  BellRing,
  LogOut,
  AlertTriangle,
  FileText,
  Plane,
  Trash2,
  Sparkles,
} from 'lucide-react';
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
  onDismissNotification: (id: string) => void;
  onTriggerPassportRenewal: () => void;
  onOpenCitizenForm: () => void;
  onSignOut: () => void;
}

type NotifFilter = 'all' | 'unread' | 'high';

export function InboxView({
  language,
  darkMode,
  citizenName,
  citizenProvince,
  notifications,
  onMarkRead,
  onMarkAllRead,
  onDismissNotification,
  onTriggerPassportRenewal,
  onOpenCitizenForm,
  onSignOut,
}: InboxViewProps) {
  const isEn = language === 'en';
  const [filter, setFilter] = useState<NotifFilter>('all');

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'unread') return !n.read;
    if (filter === 'high') return n.priority === 'high';
    return true;
  });

  const getNotifTheme = (notif: GovNotification) => {
    if (notif.priority === 'high') {
      return {
        icon: AlertTriangle,
        iconGrad: 'from-rose-500 to-amber-500 shadow-rose-500/30',
        barGrad: 'from-rose-500 via-pink-500 to-amber-500',
        senderColor: 'text-rose-600 dark:text-rose-400',
      };
    }
    if (notif.senderEn.toLowerCase().includes('passport')) {
      return {
        icon: Plane,
        iconGrad: 'from-violet-500 to-indigo-600 shadow-violet-500/30',
        barGrad: 'from-violet-500 to-indigo-600',
        senderColor: 'text-violet-600 dark:text-violet-400',
      };
    }
    return {
      icon: FileText,
      iconGrad: 'from-blue-500 to-cyan-500 shadow-blue-500/30',
      barGrad: 'from-blue-500 to-cyan-500',
      senderColor: 'text-blue-600 dark:text-blue-400',
    };
  };

  return (
    <div className="p-4 space-y-4 relative z-10">
      {/* Header + Unread Summary */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-lg font-extrabold tracking-tight">
              {isEn ? 'Notification Center' : 'Centre de notifications'}
            </h1>
            {unreadCount > 0 && (
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-xs">
                {unreadCount} {isEn ? 'New' : 'Nouveau'}
              </span>
            )}
          </div>
          <p
            className={`text-xs mt-0.5 ${
              darkMode ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {isEn
              ? 'Official alerts from CRA, IRCC & Service Canada'
              : 'Alertes officielles de l’ARC, IRCC et Service Canada'}
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="shrink-0 inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1.5 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            {isEn ? 'Mark all' : 'Tout lire'}
          </button>
        )}
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-1.5">
        {[
          { id: 'all' as const, labelEn: 'All', labelFr: 'Tout' },
          {
            id: 'unread' as const,
            labelEn: `Unread (${unreadCount})`,
            labelFr: `Non lus (${unreadCount})`,
          },
          { id: 'high' as const, labelEn: 'Priority', labelFr: 'Prioritaire' },
        ].map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-rose-500 via-[#d80621] to-indigo-600 text-white shadow-sm'
                  : darkMode
                  ? 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
                  : 'bg-white/75 text-slate-600 border border-white hover:bg-white shadow-xs'
              }`}
            >
              {isEn ? tab.labelEn : tab.labelFr}
            </button>
          );
        })}
      </div>

      {/* Colourful Notification Cards */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <div
            className={`rounded-3xl p-6 text-center border backdrop-blur-xl space-y-2 ${
              darkMode
                ? 'bg-white/5 border-white/10 text-slate-400'
                : 'bg-white/80 border-white text-slate-500'
            }`}
          >
            <Sparkles className="w-6 h-6 mx-auto text-emerald-500" />
            <p className="text-xs font-bold">
              {isEn ? 'All caught up!' : 'Vous êtes à jour !'}
            </p>
            <p className="text-[11px] opacity-80">
              {isEn
                ? 'No notifications match this filter.'
                : 'Aucune notification pour ce filtre.'}
            </p>
          </div>
        ) : (
          filteredNotifications.map((notif) => {
            const theme = getNotifTheme(notif);
            const Icon = theme.icon;

            return (
              <div
                key={notif.id}
                onClick={() => onMarkRead(notif.id)}
                className={`rounded-2xl p-3.5 pl-4 border backdrop-blur-xl relative overflow-hidden transition-all cursor-pointer ${
                  !notif.read
                    ? darkMode
                      ? 'bg-white/10 border-white/20 shadow-lg shadow-rose-950/20'
                      : 'bg-white/95 border-white shadow-md shadow-indigo-950/5'
                    : darkMode
                    ? 'bg-white/5 border-white/10 opacity-75'
                    : 'bg-white/65 border-white/70 opacity-85'
                }`}
              >
                {/* Unread Left Gradient Accent Bar */}
                {!notif.read && (
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${theme.barGrad}`}
                  />
                )}

                <div className="flex items-start gap-3">
                  {/* Gradient Icon Badge */}
                  <div
                    className={`p-2.5 rounded-2xl bg-gradient-to-br ${theme.iconGrad} text-white shadow-md shrink-0 mt-0.5 relative`}
                  >
                    <Icon className="w-4 h-4" />
                    {!notif.read && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider truncate ${theme.senderColor}`}
                      >
                        {isEn ? notif.senderEn : notif.senderFr}
                      </span>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {!notif.read ? (
                          <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-300">
                            {isEn ? 'Unread' : 'Non lu'}
                          </span>
                        ) : (
                          <BellRing className="w-3 h-3 text-slate-400" />
                        )}
                        <span className="text-[10px] text-slate-400">
                          {notif.timestamp}
                        </span>
                      </div>
                    </div>

                    <h2 className="font-display text-sm font-bold mt-1 leading-snug">
                      {isEn ? notif.titleEn : notif.titleFr}
                    </h2>

                    <p
                      className={`text-xs mt-1 leading-relaxed ${
                        darkMode ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {isEn ? notif.bodyEn : notif.bodyFr}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      {notif.actionLabelEn ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onMarkRead(notif.id);
                            onTriggerPassportRenewal();
                          }}
                          className="text-xs font-bold px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-500 via-[#d80621] to-pink-600 text-white shadow-sm hover:brightness-110 transition-all cursor-pointer"
                        >
                          {isEn ? notif.actionLabelEn : notif.actionLabelFr}
                        </button>
                      ) : (
                        <span />
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDismissNotification(notif.id);
                        }}
                        aria-label="Dismiss notification"
                        className="p-1.5 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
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
