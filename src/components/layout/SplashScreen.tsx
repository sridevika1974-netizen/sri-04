import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { MapleLeafIcon } from '../common/MapleLeafIcon';
import type { Language } from '../../types/civicard';

interface SplashScreenProps {
  language: Language;
  darkMode: boolean;
  onFinish: () => void;
}

export function SplashScreen({
  language,
  darkMode,
  onFinish,
}: SplashScreenProps) {
  const [exiting, setExiting] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const statusMessages =
    language === 'en'
      ? [
          'Initializing CiviCard…',
          'Verifying GCKey encryption…',
          'Loading digital credentials…',
        ]
      : [
          'Initialisation de CiviCard…',
          'Vérification du chiffrement CléGC…',
          'Chargement des justificatifs…',
        ];

  useEffect(() => {
    const msgTimer1 = window.setTimeout(() => setStepIndex(1), 700);
    const msgTimer2 = window.setTimeout(() => setStepIndex(2), 1450);
    const exitTimer = window.setTimeout(() => setExiting(true), 2150);
    const doneTimer = window.setTimeout(() => onFinish(), 2600);

    return () => {
      window.clearTimeout(msgTimer1);
      window.clearTimeout(msgTimer2);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`absolute inset-0 z-40 flex flex-col items-center justify-between px-6 py-12 transition-all duration-500 ${
        exiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      } ${
        darkMode
          ? 'bg-gradient-to-br from-[#090617] via-[#1b0b2e] to-[#0b152c] text-white'
          : 'bg-gradient-to-br from-rose-50 via-white to-indigo-50 text-slate-900'
      }`}
    >
      {/* Ambient Animated Orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={`absolute -top-16 -left-16 w-64 h-64 rounded-full blur-3xl animate-pulse ${
            darkMode ? 'bg-rose-600/30' : 'bg-rose-400/35'
          }`}
        />
        <div
          className={`absolute bottom-10 -right-16 w-64 h-64 rounded-full blur-3xl animate-pulse ${
            darkMode ? 'bg-indigo-600/30' : 'bg-indigo-400/35'
          }`}
        />
      </div>

      {/* Top Bilingual Badge */}
      <div className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold backdrop-blur-md bg-white/15 ring-1 ring-rose-500/25 text-rose-600 dark:text-rose-300">
        <ShieldCheck className="w-3.5 h-3.5" />
        <span>Canada.ca • Digital Wallet</span>
      </div>

      {/* Center Animated Logo */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative animate-splash-float">
          {/* Outer Pulsing Halo */}
          <div className="absolute -inset-3 rounded-[34px] bg-gradient-to-br from-rose-500 via-pink-500 to-indigo-600 opacity-35 blur-xl animate-pulse" />

          {/* Main Glass-Gradient Logo Card */}
          <div className="relative w-24 h-24 rounded-[28px] bg-gradient-to-br from-rose-500 via-[#d80621] to-indigo-700 p-[2px] shadow-2xl shadow-rose-600/40 overflow-hidden">
            {/* Shimmer Sweep */}
            <div className="pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-splash-shimmer" />

            <div className="w-full h-full rounded-[26px] bg-gradient-to-br from-rose-500/90 via-[#d80621]/95 to-indigo-800/95 flex items-center justify-center relative">
              <MapleLeafIcon className="w-12 h-12 text-white drop-shadow-md" />
            </div>
          </div>
        </div>

        <h1 className="font-display text-3xl font-extrabold tracking-tight mt-6 bg-gradient-to-r from-rose-600 via-red-600 to-indigo-600 dark:from-rose-400 dark:via-pink-300 dark:to-indigo-400 bg-clip-text text-transparent">
          CiviCard
        </h1>
        <p
          className={`text-xs font-medium mt-1.5 ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          Government of Canada • Gouvernement du Canada
        </p>
      </div>

      {/* Bottom Smooth Loading Bar */}
      <div className="relative z-10 w-full max-w-[230px] space-y-2.5 text-center">
        <div
          className={`w-full h-1.5 rounded-full overflow-hidden backdrop-blur-md ${
            darkMode ? 'bg-white/10' : 'bg-slate-200/80'
          }`}
        >
          <div className="h-full rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-indigo-600 animate-splash-progress" />
        </div>
        <p
          className={`text-[11px] font-medium transition-opacity duration-300 ${
            darkMode ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          {statusMessages[stepIndex]}
        </p>
      </div>
    </div>
  );
}
