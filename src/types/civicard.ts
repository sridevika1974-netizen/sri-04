export type Language = 'en' | 'fr';

export type TabId = 'home' | 'wallet' | 'services' | 'inbox' | 'profile';

export interface SavedComparison {
  id: string;
  title: string;
  serviceIds: string[];
  createdAt: string;
}

export type ServiceCategory =
  | 'all'
  | 'tax'
  | 'health'
  | 'travel'
  | 'benefits'
  | 'employment';

export interface CitizenCard {
  id: string;
  titleEn: string;
  titleFr: string;
  issuerEn: string;
  issuerFr: string;
  cardNumber: string;
  maskedNumber?: string;
  holderName: string;
  expiryDate: string;
  status: 'verified' | 'expiring_soon' | 'active';
  accentGradient: string;
  badgeText: string;
  details: {
    labelEn: string;
    labelFr: string;
    value: string;
  }[];
}

export interface GovService {
  id: string;
  titleEn: string;
  titleFr: string;
  departmentEn: string;
  departmentFr: string;
  category: Exclude<ServiceCategory, 'all'>;
  descriptionEn: string;
  descriptionFr: string;
  estimatedTime: string;
  statusEn: string;
  statusFr: string;
  stepsEn: string[];
  stepsFr: string[];
  eligibilityEn: string[];
  eligibilityFr: string[];
  requiredDocsEn: string[];
  requiredDocsFr: string[];
  requirementsEn: string[];
  requirementsFr: string[];
  onlineAvailable: boolean;
}

export interface BenefitPayment {
  id: string;
  nameEn: string;
  nameFr: string;
  agency: string;
  amount: string;
  depositDate: string;
  status: 'scheduled' | 'deposited';
}

export interface GovNotification {
  id: string;
  titleEn: string;
  titleFr: string;
  senderEn: string;
  senderFr: string;
  bodyEn: string;
  bodyFr: string;
  timestamp: string;
  priority: 'high' | 'normal';
  read: boolean;
  actionLabelEn?: string;
  actionLabelFr?: string;
}
