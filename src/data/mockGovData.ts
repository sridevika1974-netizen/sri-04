import type {
  BenefitPayment,
  CitizenCard,
  GovNotification,
  GovService,
} from '../types/civicard';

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
