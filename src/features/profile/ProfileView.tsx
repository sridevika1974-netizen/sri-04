import { useState } from 'react';
import {
  ShieldCheck,
  Pencil,
  Check,
  X,
  User,
  Mail,
  Phone,
  MapPin,
  Hash,
  Globe,
  Moon,
  Sun,
  Fingerprint,
  BellRing,
  KeyRound,
  LogOut,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';
import { CITIZEN_PROFILE } from '../../data/mockGovData';
import type { Language } from '../../types/civicard';

interface ProfileViewProps {
  language: Language;
  darkMode: boolean;
  citizenName: string;
  citizenEmail: string;
  citizenProvince: string;
  onUpdateProfile: (next: {
    fullName: string;
    email: string;
    province: string;
  }) => void;
  onToggleLanguage: () => void;
  onToggleDarkMode: () => void;
  onSignOut: () => void;
}

const PROVINCES = [
  'Alberta (AB)',
  'British Columbia (BC)',
  'Manitoba (MB)',
  'New Brunswick (NB)',
  'Newfoundland and Labrador (NL)',
  'Northwest Territories (NT)',
  'Nova Scotia (NS)',
  'Nunavut (NU)',
  'Ontario (ON)',
  'Prince Edward Island (PE)',
  'Quebec (QC)',
  'Saskatchewan (SK)',
  'Yukon (YT)',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ProfileView({
  language,
  darkMode,
  citizenName,
  citizenEmail,
  citizenProvince,
  onUpdateProfile,
  onToggleLanguage,
  onToggleDarkMode,
  onSignOut,
}: ProfileViewProps) {
  const isEn = language === 'en';
  const [isEditing, setIsEditing] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  // Editable fields
  const [fullName, setFullName] = useState(citizenName);
  const [email, setEmail] = useState(citizenEmail);
  const [phone, setPhone] = useState('(613) 555-0192');
  const [province, setProvince] = useState(citizenProvince);
  const [postalCode, setPostalCode] = useState('K1A 0B1');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Account settings toggles
  const [biometricLock, setBiometricLock] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);

  const initials = citizenName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');

  const handleSave = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = isEn
        ? 'Name must be at least 2 characters.'
        : 'Nom requis (min. 2 caractères).';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = isEn
        ? 'Enter a valid email address.'
        : 'Adresse courriel invalide.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onUpdateProfile({
      fullName: fullName.trim(),
      email: email.trim(),
      province,
    });
    setIsEditing(false);
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 3000);
  };

  const handleCancel = () => {
    setFullName(citizenName);
    setEmail(citizenEmail);
    setProvince(citizenProvince);
    setErrors({});
    setIsEditing(false);
  };

  const inputClass = `w-full pl-9 pr-3 py-2 rounded-xl text-xs border outline-none transition-all ${
    darkMode
      ? 'bg-white/5 border-white/15 text-slate-100 focus:border-rose-400'
      : 'bg-white border-slate-200 text-slate-900 focus:border-rose-500'
  }`;

  return (
    <div className="p-4 space-y-4 relative z-10">
      {/* Vibrant Profile Header Card */}
      <div className="rounded-3xl p-4 bg-gradient-to-br from-indigo-600 via-violet-600 to-rose-600 text-white shadow-xl shadow-indigo-600/25 relative overflow-hidden ring-1 ring-white/25">
        <div className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-amber-300/20 blur-2xl" />
        <div className="flex items-center gap-3.5 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-display text-lg font-extrabold ring-2 ring-white/40 shrink-0">
            {initials || 'MT'}
          </div>
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
              <ShieldCheck className="w-3 h-3 text-emerald-300" />
              {isEn ? 'GCKey Verified' : 'CléGC vérifiée'}
            </span>
            <h1 className="font-display text-lg font-extrabold truncate mt-1">
              {citizenName}
            </h1>
            <p className="text-xs text-white/80 truncate">
              {citizenProvince} • {CITIZEN_PROFILE.gckeyId}
            </p>
          </div>
        </div>
      </div>

      {savedBanner && (
        <div className="rounded-2xl p-3 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>
            {isEn
              ? 'Citizen profile details updated!'
              : 'Profil citoyen mis à jour !'}
          </span>
        </div>
      )}

      {/* Editable Personal Details Card */}
      <section
        className={`rounded-3xl p-4 border backdrop-blur-xl space-y-3 ${
          darkMode
            ? 'bg-white/5 border-white/10'
            : 'bg-white/85 border-white shadow-sm shadow-indigo-950/5'
        }`}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-400">
            {isEn ? 'Personal Details' : 'Renseignements personnels'}
          </h2>

          {!isEditing ? (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer"
            >
              <Pencil className="w-3 h-3" />
              {isEn ? 'Edit' : 'Modifier'}
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleCancel}
                className="p-1.5 rounded-xl bg-slate-200/70 dark:bg-white/10 text-slate-500 cursor-pointer"
                aria-label="Cancel edit"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-xs cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                {isEn ? 'Save' : 'Enregistrer'}
              </button>
            </div>
          )}
        </div>

        {isEditing ? (
          <div className="space-y-2.5">
            <div>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputClass}
                  placeholder={isEn ? 'Full Name' : 'Nom complet'}
                />
              </div>
              {errors.fullName && (
                <p className="mt-1 text-[11px] text-rose-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                  placeholder="Email"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-[11px] text-rose-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.email}
                </p>
              )}
            </div>

            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className={`${inputClass} pr-7 appearance-none cursor-pointer`}
                >
                  {PROVINCES.map((p) => (
                    <option
                      key={p}
                      value={p}
                      className={darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}
                    >
                      {p}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <div className="relative">
                <Hash className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value.toUpperCase())}
                  maxLength={7}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">{isEn ? 'Full Name' : 'Nom'}</span>
              <span className="font-semibold">{citizenName}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">{isEn ? 'Email' : 'Courriel'}</span>
              <span className="font-semibold truncate max-w-[190px]">{citizenEmail}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">{isEn ? 'Phone' : 'Téléphone'}</span>
              <span className="font-semibold">{phone}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">{isEn ? 'Province' : 'Province'}</span>
              <span className="font-semibold">{citizenProvince}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">{isEn ? 'Postal Code' : 'Code postal'}</span>
              <span className="font-mono font-semibold">{postalCode}</span>
            </div>
          </div>
        )}
      </section>

      {/* Account Settings Card */}
      <section
        className={`rounded-3xl p-4 border backdrop-blur-xl space-y-3 ${
          darkMode
            ? 'bg-white/5 border-white/10'
            : 'bg-white/85 border-white shadow-sm shadow-indigo-950/5'
        }`}
      >
        <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-400">
          {isEn ? 'Account & Security Settings' : 'Paramètres et sécurité'}
        </h2>

        {/* Language Toggle Row */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-500">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold">{isEn ? 'Language' : 'Langue'}</p>
              <p className="text-[10px] text-slate-400">
                {language === 'en' ? 'English (Canada)' : 'Français (Canada)'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleLanguage}
            className="px-3 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-xs cursor-pointer"
          >
            {language === 'en' ? 'Switch to FR' : 'Passer en EN'}
          </button>
        </div>

        {/* Theme Toggle Row */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500">
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </div>
            <div>
              <p className="font-semibold">{isEn ? 'Appearance' : 'Apparence'}</p>
              <p className="text-[10px] text-slate-400">
                {darkMode
                  ? isEn
                    ? 'Dark Glass Theme'
                    : 'Thème sombre'
                  : isEn
                  ? 'Light Aurora Theme'
                  : 'Thème clair'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleDarkMode}
            className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
              darkMode
                ? 'bg-amber-400/20 text-amber-300'
                : 'bg-indigo-100 text-indigo-700'
            }`}
          >
            {darkMode ? (isEn ? 'Light' : 'Clair') : isEn ? 'Dark' : 'Sombre'}
          </button>
        </div>

        {/* Interactive Switch Toggles */}
        {[
          {
            id: 'bio',
            labelEn: 'Biometric / Face ID Lock',
            labelFr: 'Verrouillage biométrique',
            icon: Fingerprint,
            color: 'bg-emerald-500/10 text-emerald-500',
            checked: biometricLock,
            onToggle: () => setBiometricLock((v) => !v),
          },
          {
            id: '2fa',
            labelEn: 'GCKey 2-Step Verification',
            labelFr: 'Vérification en 2 étapes CléGC',
            icon: KeyRound,
            color: 'bg-violet-500/10 text-violet-500',
            checked: twoFactorAuth,
            onToggle: () => setTwoFactorAuth((v) => !v),
          },
          {
            id: 'alerts',
            labelEn: 'CRA & Deposit Alerts',
            labelFr: 'Alertes ARC et dépôts',
            icon: BellRing,
            color: 'bg-amber-500/10 text-amber-500',
            checked: smsAlerts,
            onToggle: () => setSmsAlerts((v) => !v),
          },
        ].map((setting) => {
          const Icon = setting.icon;
          return (
            <div
              key={setting.id}
              className="flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2.5">
                <div className={`p-2 rounded-xl ${setting.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-semibold">
                  {isEn ? setting.labelEn : setting.labelFr}
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={setting.checked}
                onClick={setting.onToggle}
                className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer ${
                  setting.checked
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                    : darkMode
                    ? 'bg-white/15'
                    : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-4.5 h-4.5 rounded-full bg-white shadow-xs transition-transform ${
                    setting.checked ? 'translate-x-4.5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          );
        })}
      </section>

      {/* Sign Out Button */}
      <button
        type="button"
        onClick={onSignOut}
        className="w-full py-2.5 rounded-2xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
      >
        <LogOut className="w-4 h-4" />
        {isEn ? 'Sign Out of GCKey' : 'Se déconnecter de CléGC'}
      </button>
    </div>
  );
}
