import React from 'react';
import { Wifi, BatteryFull, Signal } from 'lucide-react';

interface MobilePhoneShellProps {
  children: React.ReactNode;
  darkMode: boolean;
}

export function MobilePhoneShell({ children, darkMode }: MobilePhoneShellProps) {
  return (
    <div
      className={`min-h-dvh w-full flex flex-col items-center justify-center sm:py-6 sm:px-4 transition-colors duration-300 ${
        darkMode
          ? 'bg-gradient-to-br from-slate-950 via-zinc-900 to-slate-950'
          : 'bg-gradient-to-br from-slate-200 via-red-50/40 to-slate-200'
      }`}
    >
      {/* Smartphone Device Frame */}
      <div
        className={`relative w-full h-dvh sm:w-[402px] sm:h-[836px] sm:max-h-[92vh] sm:rounded-[48px] sm:p-[11px] shadow-2xl transition-all duration-300 ${
          darkMode
            ? 'sm:bg-zinc-800 sm:ring-1 sm:ring-white/15 sm:shadow-black/80'
            : 'sm:bg-zinc-900 sm:ring-1 sm:ring-black/20 sm:shadow-slate-900/30'
        }`}
      >
        {/* Inner Phone Screen */}
        <div
          className={`relative w-full h-full sm:rounded-[38px] overflow-hidden flex flex-col transition-colors duration-300 ${
            darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
          }`}
        >
          {/* Phone Status Bar + Dynamic Island (visible on desktop frame & mobile) */}
          <div
            className={`shrink-0 px-6 pt-3 pb-2 flex items-center justify-between text-xs font-semibold select-none z-20 ${
              darkMode ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900'
            }`}
          >
            <span className="tracking-tight w-12">9:41</span>

            {/* Dynamic Island */}
            <div className="hidden sm:flex items-center justify-center w-24 h-6 bg-black rounded-full shadow-inner">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-900 ring-1 ring-slate-700/60 mr-2" />
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
            </div>

            <div className="flex items-center gap-1.5 w-14 justify-end">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <BatteryFull className="w-4 h-4" />
            </div>
          </div>

          {/* Main App Content Area */}
          {children}

          {/* Home Indicator Bar */}
          <div
            className={`hidden sm:flex shrink-0 justify-center py-2 ${
              darkMode ? 'bg-slate-900/95' : 'bg-white'
            }`}
          >
            <div
              className={`w-32 h-1 rounded-full ${
                darkMode ? 'bg-slate-700' : 'bg-slate-300'
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
