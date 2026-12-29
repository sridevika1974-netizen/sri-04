import { useState } from 'react';
import {
  Eye,
  EyeOff,
  QrCode,
  ShieldCheck,
  X,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { CITIZEN_CARDS } from '../../data/mockGovData';
import { MapleLeafIcon } from '../../components/common/MapleLeafIcon';
import type { CitizenCard, Language } from '../../types/civicard';

interface WalletViewProps {
  language: Language;
  darkMode: boolean;
}

export function WalletView({ language, darkMode }: WalletViewProps) {
  const isEn = language === 'en';
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [selectedCard, setSelectedCard] = useState<CitizenCard | null>(null);
  const [qrCard, setQrCard] = useState<CitizenCard | null>(null);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold tracking-tight">
            {isEn ? 'Digital Wallet' : 'Portefeuille numérique'}
          </h1>
          <p
            className={`text-xs ${
              darkMode ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {isEn
              ? 'Tap any credential to inspect or present QR'
              : 'Touchez une carte pour l’inspecter ou afficher le code QR'}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <ShieldCheck className="w-3.5 h-3.5" />
          {isEn ? 'Encrypted' : 'Chiffré'}
        </span>
      </div>

      {/* Credential Cards */}
      <div className="space-y-3.5">
        {CITIZEN_CARDS.map((card) => {
          const isMasked = Boolean(card.maskedNumber) && !revealedIds[card.id];
          const displayNumber = isMasked ? card.maskedNumber : card.cardNumber;

          return (
            <div
              key={card.id}
              className={`rounded-3xl p-4 text-white bg-gradient-to-br ${card.accentGradient} shadow-lg relative overflow-hidden`}
            >
              {/* Subtle Maple Leaf Watermark */}
              <MapleLeafIcon className="w-28 h-28 absolute -right-5 -bottom-6 text-white/10 pointer-events-none" />

              <div className="flex items-start justify-between gap-2 relative z-10">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/75 font-semibold">
                    {isEn ? card.issuerEn : card.issuerFr}
                  </p>
                  <h2 className="text-base font-bold mt-0.5 leading-snug">
                    {isEn ? card.titleEn : card.titleFr}
                  </h2>
                </div>
                <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm">
                  {card.badgeText}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between relative z-10">
                <div>
                  <p className="text-[10px] uppercase text-white/70">
                    {isEn ? 'Credential Number' : 'Numéro'}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-mono text-sm font-semibold tracking-wider">
                      {displayNumber}
                    </span>
                    {card.maskedNumber && (
                      <button
                        type="button"
                        onClick={() => toggleReveal(card.id)}
                        aria-label="Toggle number visibility"
                        className="p-1 rounded-lg bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
                      >
                        {isMasked ? (
                          <Eye className="w-3.5 h-3.5" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-[10px] uppercase text-white/70">
                    {isEn ? 'Valid Thru' : 'Expire'}
                  </p>
                  <p className="text-xs font-semibold mt-0.5">{card.expiryDate}</p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between relative z-10">
                <span className="text-xs font-medium tracking-wide text-white/90">
                  {card.holderName}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setQrCard(card)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white/20 hover:bg-white/30 px-2.5 py-1 rounded-xl transition-colors cursor-pointer"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    QR
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCard(card)}
                    className="inline-flex items-center gap-0.5 text-[11px] font-semibold bg-white text-slate-900 hover:bg-slate-100 px-2.5 py-1 rounded-xl transition-colors cursor-pointer"
                  >
                    {isEn ? 'Details' : 'Détails'}
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Card Detail Modal (inside phone viewport) */}
      {selectedCard && (
        <div className="absolute inset-0 z-30 bg-black/60 backdrop-blur-xs flex items-end justify-center p-3">
          <div
            className={`w-full rounded-3xl p-4 shadow-2xl border ${
              darkMode
                ? 'bg-slate-900 border-slate-800 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="font-bold text-base">
                  {isEn ? selectedCard.titleEn : selectedCard.titleFr}
                </h3>
                <p className="text-xs text-slate-400">
                  {isEn ? selectedCard.issuerEn : selectedCard.issuerFr}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-3 space-y-2.5">
              {selectedCard.details.map((d) => (
                <div
                  key={d.labelEn}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="text-slate-400">
                    {isEn ? d.labelEn : d.labelFr}
                  </span>
                  <span className="font-semibold">{d.value}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                const c = selectedCard;
                setSelectedCard(null);
                setQrCard(c);
              }}
              className="w-full mt-2 py-2.5 rounded-2xl bg-[#d80621] hover:bg-[#b8051b] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <QrCode className="w-4 h-4" />
              {isEn ? 'Present Verification QR' : 'Afficher le code QR'}
            </button>
          </div>
        </div>
      )}

      {/* QR Verification Modal */}
      {qrCard && (
        <div className="absolute inset-0 z-30 bg-black/70 backdrop-blur-xs flex items-center justify-center p-5">
          <div
            className={`w-full rounded-3xl p-5 text-center shadow-2xl border ${
              darkMode
                ? 'bg-slate-900 border-slate-800 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setQrCard(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">
              <CheckCircle2 className="w-4 h-4" />
              {isEn ? 'Signed Digital Credential' : 'Justificatif numérique signé'}
            </div>

            <h3 className="font-bold text-base mt-3">
              {isEn ? qrCard.titleEn : qrCard.titleFr}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">{qrCard.holderName}</p>

            {/* Clean SVG QR Pattern */}
            <div className="my-4 mx-auto w-44 h-44 bg-white p-3 rounded-2xl shadow-inner flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900">
                <rect x="4" y="4" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="11" y="11" width="12" height="12" fill="currentColor" />
                <rect x="70" y="4" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="77" y="11" width="12" height="12" fill="currentColor" />
                <rect x="4" y="70" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="11" y="77" width="12" height="12" fill="currentColor" />
                <rect x="38" y="8" width="8" height="8" fill="currentColor" />
                <rect x="52" y="12" width="10" height="6" fill="currentColor" />
                <rect x="38" y="24" width="12" height="8" fill="currentColor" />
                <rect x="8" y="38" width="10" height="10" fill="currentColor" />
                <rect x="24" y="42" width="14" height="8" fill="currentColor" />
                <rect x="44" y="40" width="14" height="14" fill="#d80621" rx="2" />
                <rect x="66" y="38" width="10" height="12" fill="currentColor" />
                <rect x="82" y="42" width="12" height="10" fill="currentColor" />
                <rect x="40" y="62" width="10" height="10" fill="currentColor" />
                <rect x="56" y="66" width="14" height="8" fill="currentColor" />
                <rect x="76" y="62" width="18" height="10" fill="currentColor" />
                <rect x="40" y="80" width="14" height="14" fill="currentColor" />
                <rect x="62" y="82" width="12" height="12" fill="currentColor" />
                <rect x="80" y="80" width="14" height="14" fill="currentColor" />
              </svg>
            </div>

            <p className="text-[11px] text-slate-400">
              {isEn
                ? 'Valid for 3 minutes • Service Canada / Provincial Verifier'
                : 'Valide 3 minutes • Vérificateur Service Canada'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
