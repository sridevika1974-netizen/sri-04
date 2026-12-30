import type {
  BenefitPayment,
  CitizenCard,
  GovNotification,
  GovService,
  ServiceCategory,
} from '../types/civicard';

export function filterGovServices(
  services: GovService[],
  query: string,
  category: ServiceCategory
): GovService[] {
  const q = query.trim().toLowerCase();
  return services.filter((svc) => {
    const matchesCat = category === 'all' || svc.category === category;
    if (!q) return matchesCat;
    const searchable = [
      svc.titleEn,
      svc.titleFr,
      svc.departmentEn,
      svc.departmentFr,
      svc.descriptionEn,
      svc.descriptionFr,
      svc.estimatedTime,
      ...svc.requirementsEn,
      ...svc.requirementsFr,
    ]
      .join(' ')
      .toLowerCase();
    return matchesCat && searchable.includes(q);
  });
}

export const CITIZEN_PROFILE = {
  fullName: 'Maya Tremblay',
  province: 'Ontario (ON)',
  gckeyId: 'GC-9482-7710',
  lastLogin: 'Today, 09:14 AM EST',
};

export const CITIZEN_CARDS: CitizenCard[] = [
  {
    id: 'ca-digital-id',
    titleEn: 'Canada Digital Citizen ID',
    titleFr: 'Carte d’identité numérique du Canada',
    issuerEn: 'Government of Canada • GCKey Verified',
    issuerFr: 'Gouvernement du Canada • Vérifié CléGC',
    cardNumber: 'CAN-2026-8841-9021',
    holderName: 'MAYA TREMBLAY',
    expiryDate: '2030-08-15',
    status: 'verified',
    accentGradient: 'from-[#d80621] via-[#b8051b] to-[#6b0310]',
    badgeText: 'GCKey Verified',
    details: [
      { labelEn: 'Issuing Authority', labelFr: 'Autorité', value: 'Service Canada' },
      { labelEn: 'Trust Level', labelFr: 'Niveau de confiance', value: 'LOA-3 (Biometric)' },
      { labelEn: 'Province of Residence', labelFr: 'Province', value: 'Ontario' },
    ],
  },
  {
    id: 'ohip-health',
    titleEn: 'Provincial Health Card (OHIP)',
    titleFr: 'Carte Santé provinciale (ASSU)',
    issuerEn: 'Ministry of Health • Ontario',
    issuerFr: 'Ministère de la Santé • Ontario',
    cardNumber: '4829-104-773-YM',
    maskedNumber: '••••-•••-773-YM',
    holderName: 'MAYA TREMBLAY',
    expiryDate: '2027-04-30',
    status: 'active',
    accentGradient: 'from-emerald-700 via-teal-700 to-slate-900',
    badgeText: 'Active Coverage',
    details: [
      { labelEn: 'Version Code', labelFr: 'Code de version', value: 'YM' },
      { labelEn: 'Organ Donor', labelFr: 'Donneur d’organes', value: 'Registered (Yes)' },
      { labelEn: 'Primary Care', labelFr: 'Soins primaires', value: 'Ottawa Civic Clinic' },
    ],
  },
  {
    id: 'ca-passport',
    titleEn: 'Canadian Passport Credential',
    titleFr: 'Passeport canadien numérique',
    issuerEn: 'Immigration, Refugees & Citizenship Canada',
    issuerFr: 'Immigration, Réfugiés et Citoyenneté Canada',
    cardNumber: 'GA492817',
    maskedNumber: 'GA••••17',
    holderName: 'TREMBLAY, MAYA',
    expiryDate: '2027-02-11',
    status: 'expiring_soon',
    accentGradient: 'from-slate-800 via-blue-950 to-indigo-950',
    badgeText: 'Renew Soon',
    details: [
      { labelEn: 'Nationality', labelFr: 'Nationalité', value: 'CANADIAN / CANADIENNE' },
      { labelEn: 'Place of Birth', labelFr: 'Lieu de naissance', value: 'Montréal, QC' },
      { labelEn: 'ePassport Chip', labelFr: 'Puce électronique', value: 'Valid ICAO 9303' },
    ],
  },
  {
    id: 'ca-sin',
    titleEn: 'Social Insurance Number (SIN)',
    titleFr: 'Numéro d’assurance sociale (NAS)',
    issuerEn: 'Employment and Social Development Canada',
    issuerFr: 'Emploi et Développement social Canada',
    cardNumber: '419-802-635',
    maskedNumber: '•••-•••-635',
    holderName: 'MAYA TREMBLAY',
    expiryDate: 'Permanent',
    status: 'verified',
    accentGradient: 'from-amber-700 via-orange-800 to-stone-900',
    badgeText: 'Confidential',
    details: [
      { labelEn: 'Status', labelFr: 'Statut', value: '900-Series: No (Citizen)' },
      { labelEn: 'CRA Linked', labelFr: 'Lié à l’ARC', value: 'Direct Deposit Active' },
      { labelEn: 'Protection', labelFr: 'Protection', value: 'Tap to unmask locally' },
    ],
  },
];

export const BENEFIT_PAYMENTS: BenefitPayment[] = [
  {
    id: 'gst-hst',
    nameEn: 'GST/HST Credit',
    nameFr: 'Crédit pour la TPS/TVH',
    agency: 'CRA • Direct Deposit',
    amount: '$129.75 CAD',
    depositDate: 'Jan 05, 2027',
    status: 'scheduled',
  },
  {
    id: 'carbon-rebate',
    nameEn: 'Canada Carbon Rebate',
    nameFr: 'Remise canadienne sur le carbone',
    agency: 'CRA • Ontario',
    amount: '$140.00 CAD',
    depositDate: 'Jan 15, 2027',
    status: 'scheduled',
  },
  {
    id: 'ccb',
    nameEn: 'Climate Action Incentive (Q4)',
    nameFr: 'Incitatif à agir pour le climat (T4)',
    agency: 'CRA • Direct Deposit',
    amount: '$140.00 CAD',
    depositDate: 'Oct 15, 2026',
    status: 'deposited',
  },
];

export const GOV_SERVICES: GovService[] = [
  {
    id: 'cra-tax',
    titleEn: 'CRA My Account & Notice of Assessment',
    titleFr: 'Mon dossier ARC et Avis de cotisation',
    departmentEn: 'Canada Revenue Agency',
    departmentFr: 'Agence du revenu du Canada',
    category: 'tax',
    descriptionEn:
      'View your 2025 Notice of Assessment, RRSP/TFSA contribution room, and direct deposit settings.',
    descriptionFr:
      'Consultez votre avis de cotisation 2025, vos droits REER/CELI et le dépôt direct.',
    estimatedTime: 'Instant',
    statusEn: '2025 Assessed',
    statusFr: 'Cotisé 2025',
    stepsEn: [
      'Verify GCKey / Sign-In Partner session',
      'Review TFSA room ($7,000 limit for 2026)',
      'Download certified PDF Notice of Assessment',
    ],
    stepsFr: [
      'Vérifier la session CléGC',
      'Consulter le plafond CELI (7 000 $ pour 2026)',
      'Télécharger l’avis de cotisation PDF',
    ],
    eligibilityEn: [
      'Canadian resident for tax purposes',
      'Filed at least one prior T1 Income Tax return',
    ],
    eligibilityFr: [
      'Résident canadien aux fins de l’impôt',
      'Avoir produit au moins une déclaration T1 antérieure',
    ],
    requiredDocsEn: [
      'Social Insurance Number (SIN)',
      'Prior year Notice of Assessment (Line 15000)',
      'T4 / T5 slips from employers or banks',
    ],
    requiredDocsFr: [
      'Numéro d’assurance sociale (NAS)',
      'Avis de cotisation de l’année précédente',
      'Feuillets T4 / T5',
    ],
    requirementsEn: [
      'Verified GCKey or Sign-In Partner account',
      '2-step verification (SMS or Authenticator)',
      'Fee: Free ($0.00 CAD)',
    ],
    requirementsFr: [
      'Compte CléGC ou Partenaire de connexion vérifié',
      'Vérification en 2 étapes',
      'Frais : Gratuit (0,00 $ CAD)',
    ],
    onlineAvailable: true,
  },
  {
    id: 'passport-renew',
    titleEn: 'Adult Passport Renewal (10-Year)',
    titleFr: 'Renouvellement de passeport adulte (10 ans)',
    departmentEn: 'Passport Canada • IRCC',
    departmentFr: 'Passeport Canada • IRCC',
    category: 'travel',
    descriptionEn:
      'Simplified renewal for eligible Canadian adults. Track printing and Canada Post delivery.',
    descriptionFr:
      'Renouvellement simplifié pour adultes admissibles. Suivez l’impression et la livraison.',
    estimatedTime: '10–20 business days',
    statusEn: 'Eligible Online',
    statusFr: 'Admissible en ligne',
    stepsEn: [
      'Confirm previous passport details (GA492817)',
      'Upload compliant digital photo',
      'Pay $160 CAD renewal fee & choose pickup or mail',
    ],
    stepsFr: [
      'Confirmer les détails du passeport actuel',
      'Téléverser une photo numérique conforme',
      'Payer les frais de 160 $ CAD',
    ],
    eligibilityEn: [
      'Canadian citizen aged 16 or older',
      'Previous 5- or 10-year passport issued within last 15 years',
      'Name, sex, and date of birth remain unchanged',
    ],
    eligibilityFr: [
      'Citoyen canadien âgé de 16 ans ou plus',
      'Passeport précédent émis au cours des 15 dernières années',
      'Nom et date de naissance inchangés',
    ],
    requiredDocsEn: [
      'Most recent Canadian Passport (GA492817)',
      'Digital passport photo (taken within 6 months)',
      '2 personal references (not family members)',
    ],
    requiredDocsFr: [
      'Passeport canadien le plus récent (GA492817)',
      'Photo numérique conforme (moins de 6 mois)',
      '2 répondants (hors famille)',
    ],
    requirementsEn: [
      'Fee: $160.00 CAD (10-year) via Visa/Mastercard/Interac',
      'Canadian mailing address for Canada Post delivery',
      'No guarantor required for simplified renewal',
    ],
    requirementsFr: [
      'Frais : 160,00 $ CAD (10 ans)',
      'Adresse postale canadienne',
      'Aucun répondant requis pour le renouvellement simplifié',
    ],
    onlineAvailable: true,
  },
  {
    id: 'ei-benefits',
    titleEn: 'Employment Insurance (EI) Reporting',
    titleFr: 'Déclaration d’assurance-emploi (AE)',
    departmentEn: 'Service Canada',
    departmentFr: 'Service Canada',
    category: 'employment',
    descriptionEn:
      'Submit bi-weekly EI internet reports, check claim status, and view Records of Employment (ROE).',
    descriptionFr:
      'Soumettez vos déclarations aux deux semaines et consultez vos relevés d’emploi.',
    estimatedTime: '5 mins',
    statusEn: 'No Active Claim',
    statusFr: 'Aucune demande active',
    stepsEn: [
      'Check latest ROE synced from employer',
      'Complete bi-weekly availability questionnaire',
      'Confirm direct deposit banking details',
    ],
    stepsFr: [
      'Vérifier le dernier relevé d’emploi',
      'Remplir le questionnaire de disponibilité',
      'Confirmer le dépôt direct',
    ],
    eligibilityEn: [
      'Lost employment through no fault of your own',
      '420–700 insurable hours in the last 52 weeks',
      'Ready, willing, and capable of working each day',
    ],
    eligibilityFr: [
      'Perte d’emploi sans faute de votre part',
      '420 à 700 heures assurables au cours des 52 dernières semaines',
      'Disponible et apte au travail chaque jour',
    ],
    requiredDocsEn: [
      'Social Insurance Number (SIN)',
      'Record of Employment (ROE) from employer(s)',
      'Direct deposit banking transit & account number',
    ],
    requiredDocsFr: [
      'Numéro d’assurance sociale (NAS)',
      'Relevé d’emploi (RE) de l’employeur',
      'Spécimen de chèque / dépôt direct',
    ],
    requirementsEn: [
      'Apply within 4 weeks of last day of work',
      'Submit bi-weekly online availability reports',
      'Fee: Free ($0.00 CAD)',
    ],
    requirementsFr: [
      'Postuler dans les 4 semaines suivant le dernier jour travaillé',
      'Soumettre des déclarations aux deux semaines',
      'Frais : Gratuit (0,00 $ CAD)',
    ],
    onlineAvailable: true,
  },
  {
    id: 'health-immunization',
    titleEn: 'Digital Health & Immunization Record',
    titleFr: 'Carnet de santé et vaccination numérique',
    departmentEn: 'Health Canada & Ontario Health',
    departmentFr: 'Santé Canada et Santé Ontario',
    category: 'health',
    descriptionEn:
      'Access verified immunization certificates, OHIP renewal reminders, and provincial clinic booking.',
    descriptionFr:
      'Accédez à vos preuves de vaccination, rappels ASSU et rendez-vous cliniques.',
    estimatedTime: 'Instant',
    statusEn: 'Up to Date',
    statusFr: 'À jour',
    stepsEn: [
      'Authenticate with Provincial Health Card',
      'Export SMART Health Card QR code',
      'Book annual screening or pharmacy visit',
    ],
    stepsFr: [
      'S’authentifier avec la carte santé',
      'Exporter le code QR SMART Health',
      'Prendre rendez-vous en pharmacie',
    ],
    eligibilityEn: [
      'Active provincial health insurance coverage (e.g., OHIP)',
      'Primary residence in Ontario for 153+ days/year',
    ],
    eligibilityFr: [
      'Couverture santé provinciale active (ASSU)',
      'Résidence principale en Ontario 153+ jours/an',
    ],
    requiredDocsEn: [
      'Provincial Health Card (with 2-letter version code)',
      'Government-issued photo ID (for clinic check-in)',
    ],
    requiredDocsFr: [
      'Carte Santé provinciale (avec code de version)',
      'Pièce d’identité avec photo',
    ],
    requirementsEn: [
      'Valid version code on health card',
      'Consent for digital immunization registry sync',
      'Fee: Free ($0.00 CAD)',
    ],
    requirementsFr: [
      'Code de version valide sur la carte santé',
      'Consentement au registre numérique',
      'Frais : Gratuit (0,00 $ CAD)',
    ],
    onlineAvailable: true,
  },
  {
    id: 'benefits-finder',
    titleEn: 'Federal Benefits & Credits Finder',
    titleFr: 'Chercheur de prestations et crédits fédéraux',
    departmentEn: 'Canada.ca Benefits',
    departmentFr: 'Prestations Canada.ca',
    category: 'benefits',
    descriptionEn:
      'Check eligibility for Canada Dental Care Plan, GST/HST Credit, and First Home Savings Account.',
    descriptionFr:
      'Vérifiez votre admissibilité au Régime canadien de soins dentaires et au CELIAPP.',
    estimatedTime: '3 mins',
    statusEn: '2 Credits Active',
    statusFr: '2 crédits actifs',
    stepsEn: [
      'Answer 4 household & income questions',
      'View matched federal & provincial programs',
      'Apply directly with pre-filled SIN & address',
    ],
    stepsFr: [
      'Répondre à 4 questions sur le ménage',
      'Voir les programmes fédéraux admissibles',
      'Postuler avec votre NAS prérempli',
    ],
    eligibilityEn: [
      'Canadian citizen, permanent resident, or protected person',
      'Age 19+ (or parent/spouse for child & family credits)',
    ],
    eligibilityFr: [
      'Citoyen canadien, résident permanent ou personne protégée',
      '19 ans et plus (ou parent/conjoint)',
    ],
    requiredDocsEn: [
      'Social Insurance Number (SIN)',
      'Latest CRA Notice of Assessment (family net income)',
      'Direct deposit banking details',
    ],
    requiredDocsFr: [
      'Numéro d’assurance sociale (NAS)',
      'Dernier avis de cotisation de l’ARC',
      'Coordonnées de dépôt direct',
    ],
    requirementsEn: [
      'Up-to-date annual income tax filing with CRA',
      'Current marital status & dependent info',
      'Fee: Free ($0.00 CAD)',
    ],
    requirementsFr: [
      'Déclaration de revenus annuelle à jour auprès de l’ARC',
      'État civil et personnes à charge à jour',
      'Frais : Gratuit (0,00 $ CAD)',
    ],
    onlineAvailable: true,
  },
];

export const INITIAL_NOTIFICATIONS: GovNotification[] = [
  {
    id: 'notif-1',
    titleEn: 'Passport Renewal Window Open',
    titleFr: 'Fenêtre de renouvellement du passeport ouverte',
    senderEn: 'Passport Canada (IRCC)',
    senderFr: 'Passeport Canada (IRCC)',
    bodyEn:
      'Your Canadian Passport (GA492817) expires in less than 60 days. Many countries require 6 months validity.',
    bodyFr:
      'Votre passeport canadien (GA492817) expire dans moins de 60 jours. Renouvelez en ligne.',
    timestamp: '2h ago',
    priority: 'high',
    read: false,
    actionLabelEn: 'Start Renewal',
    actionLabelFr: 'Renouveler',
  },
  {
    id: 'notif-2',
    titleEn: 'GST/HST Credit Scheduled — $129.75',
    titleFr: 'Crédit TPS/TVH prévu — 129,75 $',
    senderEn: 'Canada Revenue Agency',
    senderFr: 'Agence du revenu du Canada',
    bodyEn:
      'Your quarterly GST/HST credit will be deposited to your RBC account ending in ••41 on Jan 05, 2027.',
    bodyFr:
      'Votre crédit trimestriel sera déposé dans votre compte RBC (••41) le 5 janv. 2027.',
    timestamp: 'Yesterday',
    priority: 'normal',
    read: false,
  },
  {
    id: 'notif-3',
    titleEn: '2025 Notice of Assessment Ready',
    titleFr: 'Avis de cotisation 2025 prêt',
    senderEn: 'Canada Revenue Agency',
    senderFr: 'Agence du revenu du Canada',
    bodyEn:
      'Your 2025 T1 Income Tax return has been assessed with $0.00 balance owing.',
    bodyFr:
      'Votre déclaration de revenus T1 2025 a été cotisée avec un solde de 0,00 $.',
    timestamp: 'Dec 18',
    priority: 'normal',
    read: true,
  },
];
