import { useState } from 'react';
import {
  X,
  User,
  Mail,
  Phone,
  MapPin,
  FileCheck2,
  Globe,
  Hash,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';
import type { Language } from '../../types/civicard';

export interface CitizenFormData {
  fullName: string;
  email: string;
  phone: string;
  province: string;
  postalCode: string;
  serviceType: string;
  preferredLanguage: string;
}

interface CitizenDetailsFormModalProps {
  language: Language;
  darkMode: boolean;
  initialName: string;
  initialEmail: string;
  initialProvince: string;
  onClose: () => void;
  onSubmitSuccess: (data: CitizenFormData) => void;
}

const CANADIAN_PROVINCES = [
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

const SERVICE_OPTIONS = [
  { value: 'cra-tax', labelEn: 'CRA Tax & Direct Deposit', labelFr: 'Impôts ARC et dépôt direct' },
  { value: 'passport', labelEn: 'Canadian Passport Renewal', labelFr: 'Renouvellement de passeport' },
  { value: 'health', labelEn: 'Provincial Health Card Update', labelFr: 'Mise à jour carte santé' },
  { value: 'ei', labelEn: 'Employment Insurance (EI)', labelFr: 'Assurance-emploi (AE)' },
  { value: 'benefits', labelEn: 'Federal Benefits & Credits', labelFr: 'Prestations et crédits fédéraux' },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CA_POSTAL_REGEX = /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/;
const PHONE_DIGITS_REGEX = /^\d{10}$/;

export function CitizenDetailsFormModal({
  language,
  darkMode,
  initialName,
  initialEmail,
  initialProvince,
  onClose,
  onSubmitSuccess,
}: CitizenDetailsFormModalProps) {
  const isEn = language === 'en';

  const [fullName, setFullName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [phone, setPhone] = useState('');
  const [province, setProvince] = useState(initialProvince || 'Ontario (ON)');
  const [postalCode, setPostalCode] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('English');
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = () => {
    const next: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      next.fullName = isEn
        ? 'Full legal name is required (min 2 characters).'
        : 'Le nom complet est requis (min. 2 caractères).';
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      next.email = isEn
        ? 'Enter a valid email address.'
        : 'Entrez une adresse courriel valide.';
    }

    const digits = phone.replace(/\D/g, '');
    if (!PHONE_DIGITS_REGEX.test(digits)) {
      next.phone = isEn
        ? 'Enter a valid 10-digit Canadian phone number.'
        : 'Entrez un numéro à 10 chiffres valide.';
    }

    if (!province) {
      next.province = isEn
        ? 'Select your province or territory.'
        : 'Sélectionnez votre province ou territoire.';
    }

    if (!CA_POSTAL_REGEX.test(postalCode.trim())) {
      next.postalCode = isEn
        ? 'Enter a valid Canadian postal code (e.g., K1A 0B1).'
        : 'Code postal canadien invalide (ex. K1A 0B1).';
    }

    if (!serviceType) {
      next.serviceType = isEn
        ? 'Please choose a government service from the dropdown.'
        : 'Veuillez choisir un service dans la liste.';
    }

    if (!confirmed) {
      next.confirmed = isEn
        ? 'Please certify that the information provided is accurate.'
        : 'Veuillez certifier que ces renseignements sont exacts.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const data: CitizenFormData = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      province,
      postalCode: postalCode.trim().toUpperCase(),
      serviceType,
      preferredLanguage,
    };

    onSubmitSuccess(data);
    setSubmittedRef(`CA-2026-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const inputClass = (hasError: boolean) =>
    `w-full pl-9 pr-3 py-2.5 rounded-2xl text-xs border outline-none transition-all ${
      hasError
        ? 'border-rose-500 bg-rose-500/5'
        : darkMode
        ? 'bg-white/5 border-white/15 text-slate-100 placeholder:text-slate-500 focus:border-rose-400 focus:bg-white/10'
        : 'bg-white/90 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:bg-white shadow-2xs'
    }`;

  const selectClass = (hasError: boolean) =>
    `${inputClass(hasError)} pr-8 appearance-none cursor-pointer`;

  return (
    <div className="fixed sm:absolute inset-0 z-30 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-2.5">
      <div
        className={`w-full max-h-[90%] flex flex-col rounded-3xl shadow-2xl border backdrop-blur-2xl overflow-hidden ${
          darkMode
            ? 'bg-slate-900/95 border-white/15 text-slate-100'
            : 'bg-white/95 border-white text-slate-900'
        }`}
      >
        {/* Gradient Header */}
        <div className="px-4 py-3.5 bg-gradient-to-r from-rose-600 via-[#d80621] to-indigo-700 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm leading-tight">
                {isEn ? 'Citizen Details & Intake Form' : 'Formulaire de renseignements'}
              </h3>
              <p className="text-[11px] text-white/80">
                {isEn ? 'Verified Canada.ca Submission' : 'Soumission vérifiée Canada.ca'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="p-1.5 rounded-full hover:bg-white/20 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedRef ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center ring-1 ring-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-display text-base font-extrabold">
                {isEn ? 'Details Saved & Verified!' : 'Renseignements enregistrés !'}
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                {isEn ? 'Confirmation Reference:' : 'Numéro de confirmation :'}{' '}
                <span className="font-mono font-bold text-rose-500">
                  {submittedRef}
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-rose-500 via-[#d80621] to-indigo-600 text-white font-bold text-sm shadow-lg shadow-rose-500/25 cursor-pointer"
            >
              {isEn ? 'Done' : 'Terminer'}
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3"
          >
            {/* Full Name */}
            <div>
              <label className="block text-[11px] font-bold mb-1">
                {isEn ? 'Full Legal Name *' : 'Nom légal complet *'}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Maya Tremblay"
                  className={inputClass(Boolean(errors.fullName))}
                />
              </div>
              {errors.fullName && (
                <p className="mt-1 text-[11px] text-rose-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 gap-3">
              <div>
                <label className="block text-[11px] font-bold mb-1">
                  {isEn ? 'Email Address *' : 'Adresse courriel *'}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="citizen@canada.ca"
                    className={inputClass(Boolean(errors.email))}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-[11px] text-rose-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold mb-1">
                  {isEn ? 'Phone Number *' : 'Téléphone *'}
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(613) 555-0192"
                    className={inputClass(Boolean(errors.phone))}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-[11px] text-rose-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Province Dropdown & Postal Code */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold mb-1">
                  {isEn ? 'Province *' : 'Province *'}
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className={selectClass(Boolean(errors.province))}
                  >
                    {CANADIAN_PROVINCES.map((p) => (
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
              </div>

              <div>
                <label className="block text-[11px] font-bold mb-1">
                  {isEn ? 'Postal Code *' : 'Code postal *'}
                </label>
                <div className="relative">
                  <Hash className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value.toUpperCase())}
                    placeholder="K1A 0B1"
                    maxLength={7}
                    className={inputClass(Boolean(errors.postalCode))}
                  />
                </div>
                {errors.postalCode && (
                  <p className="mt-1 text-[10px] text-rose-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    {errors.postalCode}
                  </p>
                )}
              </div>
            </div>

            {/* Service Category Dropdown */}
            <div>
              <label className="block text-[11px] font-bold mb-1">
                {isEn ? 'Government Service *' : 'Service gouvernemental *'}
              </label>
              <div className="relative">
                <FileCheck2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className={selectClass(Boolean(errors.serviceType))}
                >
                  <option
                    value=""
                    className={darkMode ? 'bg-slate-900 text-slate-400' : 'bg-white text-slate-400'}
                  >
                    {isEn ? '-- Select a service --' : '-- Choisir un service --'}
                  </option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option
                      key={opt.value}
                      value={opt.value}
                      className={darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}
                    >
                      {isEn ? opt.labelEn : opt.labelFr}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              {errors.serviceType && (
                <p className="mt-1 text-[11px] text-rose-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  {errors.serviceType}
                </p>
              )}
            </div>

            {/* Preferred Language Dropdown */}
            <div>
              <label className="block text-[11px] font-bold mb-1">
                {isEn ? 'Preferred Correspondence Language' : 'Langue de correspondance'}
              </label>
              <div className="relative">
                <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className={selectClass(false)}
                >
                  <option
                    value="English"
                    className={darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}
                  >
                    English
                  </option>
                  <option
                    value="Français"
                    className={darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}
                  >
                    Français
                  </option>
                  <option
                    value="Bilingual"
                    className={darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}
                  >
                    Bilingual / Bilingue
                  </option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Certification Checkbox */}
            <label className="flex items-start gap-2 text-[11px] cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 accent-rose-600 rounded"
              />
              <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>
                {isEn
                  ? 'I certify that these details are true and accurate for Government of Canada processing.'
                  : 'Je certifie que ces renseignements sont exacts pour le gouvernement du Canada.'}
              </span>
            </label>
            {errors.confirmed && (
              <p className="text-[11px] text-rose-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                {errors.confirmed}
              </p>
            )}

            <button
              type="submit"
              className="w-full mt-2 py-2.5 rounded-2xl bg-gradient-to-r from-rose-500 via-[#d80621] to-indigo-600 hover:brightness-110 text-white font-bold text-sm shadow-lg shadow-rose-500/30 transition-all active:scale-[0.99] cursor-pointer"
            >
              {isEn ? 'Submit Citizen Details' : 'Soumettre les renseignements'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
