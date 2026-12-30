import { useState } from 'react';
import {
  Mail,
  Lock,
  User,
  MapPin,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { MapleLeafIcon } from '../../components/common/MapleLeafIcon';
import { loginUserApi, registerUserApi } from '../../services/api';
import type { Language } from '../../types/civicard';

export interface AuthUser {
  fullName: string;
  email: string;
  province: string;
}

interface AuthViewProps {
  language: Language;
  darkMode: boolean;
  onAuthenticated: (user: AuthUser) => void;
}

const PROVINCES = [
  'Ontario (ON)',
  'Quebec (QC)',
  'British Columbia (BC)',
  'Alberta (AB)',
  'Manitoba (MB)',
  'Saskatchewan (SK)',
  'Nova Scotia (NS)',
  'New Brunswick (NB)',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AuthView({
  language,
  darkMode,
  onAuthenticated,
}: AuthViewProps) {
  const isEn = language === 'en';
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);

  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [province, setProvince] = useState('Ontario (ON)');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { label: '', color: '', width: '0%' };
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 1) {
      return {
        label: isEn ? 'Weak' : 'Faible',
        color: 'bg-rose-500',
        width: '33%',
      };
    }
    if (score <= 3) {
      return {
        label: isEn ? 'Fair' : 'Moyen',
        color: 'bg-amber-500',
        width: '66%',
      };
    }
    return {
      label: isEn ? 'Strong' : 'Fort',
      color: 'bg-emerald-500',
      width: '100%',
    };
  };

  const validate = () => {
    const next: Record<string, string> = {};

    if (mode === 'register' && fullName.trim().length < 2) {
      next.fullName = isEn
        ? 'Enter your full legal name (min 2 characters).'
        : 'Entrez votre nom complet (min. 2 caractères).';
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      next.email = isEn
        ? 'Enter a valid email address.'
        : 'Entrez une adresse courriel valide.';
    }

    if (mode === 'login') {
      if (password.length < 6) {
        next.password = isEn
          ? 'Password must be at least 6 characters.'
          : 'Le mot de passe doit contenir au moins 6 caractères.';
      }
    } else {
      if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
        next.password = isEn
          ? 'Use 8+ chars with at least 1 uppercase letter and 1 number.'
          : '8+ caractères avec au moins 1 majuscule et 1 chiffre.';
      }
      if (confirmPassword !== password) {
        next.confirmPassword = isEn
          ? 'Passwords do not match.'
          : 'Les mots de passe ne correspondent pas.';
      }
      if (!acceptTerms) {
        next.acceptTerms = isEn
          ? 'Please accept the Canada.ca Digital ID terms.'
          : 'Veuillez accepter les conditions d’identité numérique.';
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const derivedName =
      mode === 'register'
        ? fullName.trim()
        : email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) ||
          'Maya Tremblay';

    const result =
      mode === 'register'
        ? await registerUserApi({
            fullName: derivedName,
            email: email.trim(),
            province,
            password,
          })
        : await loginUserApi({
            email: email.trim(),
            password,
            fullName: derivedName,
            province,
          });

    if (result.error) {
      setErrors({
        email:
          result.error === 'Invalid credentials'
            ? isEn
              ? 'Incorrect password for this account.'
              : 'Mot de passe incorrect pour ce compte.'
            : result.error === 'Account already exists'
            ? isEn
              ? 'An account with this email already exists.'
              : 'Un compte avec ce courriel existe déjà.'
            : result.error,
      });
      return;
    }

    onAuthenticated(
      result.data?.user ?? {
        fullName: derivedName,
        email: email.trim(),
        province,
      }
    );
  };

  const handleDemoLogin = async () => {
    const result = await loginUserApi({
      email: 'maya.tremblay@canada.ca',
      fullName: 'Maya Tremblay',
      province: 'Ontario (ON)',
      isDemo: true,
    });

    onAuthenticated(
      result.data?.user ?? {
        fullName: 'Maya Tremblay',
        email: 'maya.tremblay@canada.ca',
        province: 'Ontario (ON)',
      }
    );
  };

  const switchMode = (nextMode: 'login' | 'register') => {
    setMode(nextMode);
    setErrors({});
  };

  const strength = getPasswordStrength(password);

  const inputBase = `w-full pl-9 pr-3 py-2.5 rounded-2xl text-xs border outline-none transition-all ${
    darkMode
      ? 'bg-white/5 border-white/15 text-slate-100 placeholder:text-slate-500 focus:border-rose-400 focus:bg-white/10'
      : 'bg-white/85 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:bg-white shadow-xs'
  }`;

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4 relative z-10">
      {/* Hero Banner */}
      <div className="rounded-3xl p-4 bg-gradient-to-br from-violet-700 via-indigo-700 to-blue-600 text-white shadow-xl shadow-violet-700/30 relative overflow-hidden ring-1 ring-white/25">
        <div className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-cyan-300/30 blur-2xl" />
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center ring-1 ring-white/30 shrink-0">
            <MapleLeafIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
              <ShieldCheck className="w-3 h-3 text-emerald-300" />
              {isEn ? 'GCKey Secure Portal' : 'Portail sécurisé CléGC'}
            </span>
            <h1 className="font-display text-lg font-extrabold mt-1 leading-tight">
              {mode === 'login'
                ? isEn
                  ? 'Sign in to CiviCard'
                  : 'Connexion à CiviCard'
                : isEn
                ? 'Create Citizen Account'
                : 'Créer un compte citoyen'}
            </h1>
          </div>
        </div>
      </div>

      {/* Mode Switcher */}
      <div
        className={`grid grid-cols-2 p-1 rounded-2xl border backdrop-blur-xl ${
          darkMode
            ? 'bg-white/5 border-white/10'
            : 'bg-white/75 border-white shadow-xs'
        }`}
      >
        <button
          type="button"
          onClick={() => switchMode('login')}
          className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            mode === 'login'
              ? 'bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 text-white shadow-md shadow-violet-600/30'
              : darkMode
              ? 'text-slate-400 hover:text-slate-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {isEn ? 'Sign In' : 'Connexion'}
        </button>
        <button
          type="button"
          onClick={() => switchMode('register')}
          className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            mode === 'register'
              ? 'bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 text-white shadow-md shadow-violet-600/30'
              : darkMode
              ? 'text-slate-400 hover:text-slate-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {isEn ? 'Register' : 'Inscription'}
        </button>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className={`rounded-3xl p-4 border backdrop-blur-xl space-y-3.5 ${
          darkMode
            ? 'bg-white/5 border-white/10'
            : 'bg-white/80 border-white shadow-sm shadow-indigo-950/5'
        }`}
      >
        {mode === 'register' && (
          <div>
            <label className="block text-[11px] font-bold mb-1">
              {isEn ? 'Full Legal Name' : 'Nom légal complet'}
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Maya Tremblay"
                className={inputBase}
              />
            </div>
            {errors.fullName && (
              <p className="mt-1 text-[11px] text-rose-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                {errors.fullName}
              </p>
            )}
          </div>
        )}

        <div>
          <label className="block text-[11px] font-bold mb-1">
            {isEn ? 'Email Address' : 'Adresse courriel'}
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="citizen@canada.ca"
              className={inputBase}
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-[11px] text-rose-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>

        {mode === 'register' && (
          <div>
            <label className="block text-[11px] font-bold mb-1">
              {isEn ? 'Province / Territory' : 'Province / Territoire'}
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                className={`${inputBase} appearance-none cursor-pointer`}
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
            </div>
          </div>
        )}

        <div>
          <label className="block text-[11px] font-bold mb-1">
            {isEn ? 'Password' : 'Mot de passe'}
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={`${inputBase} pr-9`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label="Toggle password visibility"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {mode === 'register' && password.length > 0 && (
            <div className="mt-1.5 flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${strength.color}`}
                  style={{ width: strength.width }}
                />
              </div>
              <span className="text-[10px] font-bold text-slate-400">
                {strength.label}
              </span>
            </div>
          )}

          {errors.password && (
            <p className="mt-1 text-[11px] text-rose-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              {errors.password}
            </p>
          )}
        </div>

        {mode === 'register' && (
          <>
            <div>
              <label className="block text-[11px] font-bold mb-1">
                {isEn ? 'Confirm Password' : 'Confirmer le mot de passe'}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className={inputBase}
                />
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-[11px] text-rose-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <label className="flex items-start gap-2 text-[11px] cursor-pointer">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-0.5 accent-rose-600 rounded"
              />
              <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>
                {isEn
                  ? 'I agree to the Canada.ca Digital Identity Terms & Privacy Notice.'
                  : 'J’accepte les conditions d’identité numérique de Canada.ca.'}
              </span>
            </label>
            {errors.acceptTerms && (
              <p className="text-[11px] text-rose-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                {errors.acceptTerms}
              </p>
            )}
          </>
        )}

        <button
          type="submit"
          className="btn-press btn-shimmer w-full py-2.5 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:brightness-110 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-violet-600/35 cursor-pointer"
        >
          <span>
            {mode === 'login'
              ? isEn
                ? 'Sign In with GCKey'
                : 'Se connecter avec CléGC'
              : isEn
              ? 'Create CiviCard Account'
              : 'Créer mon compte CiviCard'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Instant Demo Citizen Sign-In */}
      <button
        type="button"
        onClick={handleDemoLogin}
        className={`w-full py-2.5 px-4 rounded-2xl border backdrop-blur-xl text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.99] cursor-pointer ${
          darkMode
            ? 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10'
            : 'bg-white/75 border-white text-slate-700 hover:bg-white shadow-xs'
        }`}
      >
        <Sparkles className="w-4 h-4 text-amber-500" />
        <span>
          {isEn
            ? 'Quick Demo Sign-In (Maya Tremblay)'
            : 'Connexion démo rapide (Maya Tremblay)'}
        </span>
      </button>
    </div>
  );
}
