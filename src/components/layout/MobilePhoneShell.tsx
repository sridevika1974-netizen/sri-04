import React from 'react';
import { Wifi, BatteryFull, Signal } from 'lucide-react';

interface MobilePhoneShellProps {
  children: React.ReactNode;
  darkMode: boolean;
}

export function MobilePhoneShell({ children, darkMode }: MobilePhoneShellProps) {
  return (
    <div
      className={`min-h-dvh w-full flex flex-col items-center justify-center sm:py-6 sm:px-4 relative overflow-hidden transition-colors duration-500 ${
        darkMode
          ? 'bg-gradient-to-br from-[#090617] via-[#17092b] to-[#081226]'
          : 'bg-gradient-to-br from-rose-100 via-indigo-100 to-cyan-100'
      }`}
    >
      {/* Ambient Outer Glow Orbs (Desktop Backdrop) */}
      <div className="hidden sm:block pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className={`absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl opacity-45 ${
            darkMode ? 'bg-rose-600/30' : 'bg-rose-400/50'
          }`}
        />
        <div
          className={`absolute top-1/3 -right-24 w-96 h-96 rounded-full blur-3xl opacity-45 ${
            darkMode ? 'bg-violet-600/30' : 'bg-indigo-400/50'
          }`}
        />
        <div
          className={`absolute -bottom-24 left-1/3 w-96 h-96 rounded-full blur-3xl opacity-40 ${
            darkMode ? 'bg-cyan-600/25' : 'bg-teal-300/50'
          }`}
        />
      </div>

      {/* Smartphone Device Frame */}
      <div
        className={`relative z-10 w-full h-dvh sm:w-[406px] sm:h-[844px] sm:max-h-[93vh] sm:rounded-[50px] sm:p-[11px] shadow-2xl transition-all duration-300 ${
          darkMode
            ? 'sm:bg-gradient-to-b sm:from-zinc-700 sm:via-zinc-800 sm:to-zinc-900 sm:ring-1 sm:ring-white/20 sm:shadow-black/90'
            : 'sm:bg-gradient-to-b sm:from-slate-800 sm:via-zinc-900 sm:to-slate-950 sm:ring-1 sm:ring-white/40 sm:shadow-indigo-950/30'
        }`}
      >
        {/* Inner Phone Screen with Mesh Gradient */}
        <div
          className={`relative w-full h-full sm:rounded-[40px] overflow-hidden flex flex-col transition-colors duration-300 ${
            darkMode
              ? 'bg-[#0b0d1a] text-slate-100'
              : 'bg-[#f8faff] text-slate-900'
          }`}
        >
          {/* In-Screen Colorful Aurora Blobs for Glassmorphism */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
            <div
              className={`absolute -top-16 -right-12 w-60 h-60 rounded-full blur-3xl ${
                darkMode ? 'bg-rose-600/20' : 'bg-rose-300/45'
              }`}
            />
            <div
              className={`absolute top-1/3 -left-16 w-64 h-64 rounded-full blur-3xl ${
                darkMode ? 'bg-indigo-600/20' : 'bg-violet-300/40'
              }`}
            />
            <div
              className={`absolute bottom-12 -right-10 w-56 h-56 rounded-full blur-3xl ${
                darkMode ? 'bg-emerald-500/15' : 'bg-cyan-300/40'
              }`}
            />
          </div>

          {/* Phone Status Bar + Dynamic Island */}
          <div
            className={`relative z-20 shrink-0 px-6 pt-3 pb-2 flex items-center justify-between text-xs font-semibold select-none backdrop-blur-md ${
              darkMode
                ? 'bg-slate-950/50 text-slate-100'
                : 'bg-white/60 text-slate-900'
            }`}
          >
            <span className="tracking-tight w-12 font-display">9:41</span>

            {/* Dynamic Island */}
            <div className="hidden sm:flex items-center justify-center w-24 h-6 bg-black rounded-full shadow-inner ring-1 ring-white/10">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-900 ring-1 ring-slate-700/60 mr-2" />
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-xs shadow-emerald-400" />
            </div>

            <div className="flex items-center gap-1.5 w-14 justify-end">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <BatteryFull className="w-4 h-4 text-emerald-500" />
            </div>
          </div>

          {/* Main App Content Area */}
          {children}

          {/* Home Indicator Bar */}
          <div
            className={`hidden sm:flex relative z-20 shrink-0 justify-center py-2 backdrop-blur-xl ${
              darkMode ? 'bg-slate-950/60' : 'bg-white/60'
            }`}
          >
            <div
              className={`w-32 h-1 rounded-full ${
                darkMode ? 'bg-white/25' : 'bg-slate-900/20'
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
