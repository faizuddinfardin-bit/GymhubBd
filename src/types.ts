export type PageRoute =
  | 'home'
  | 'gyms'
  | 'compare'
  | 'gym-profile'
  | 'checkout'
  | 'confirmation'
  | 'account'
  | 'how-it-works'
  | 'for-gyms'
  | 'partner-scanner'
  | 'partner-dashboard'
  | 'area-guide'
  | 'info';

export type InfoTopic = 'about' | 'refund-policy' | 'privacy' | 'terms' | 'contact';

export type FilterFacility =
  | 'AC'
  | 'Cardio'
  | 'Free weights'
  | 'Trainer'
  | 'Showers'
  | 'Lockers'
  | 'Parking';

export type Facility =
  | FilterFacility
  | 'Group classes'
  | 'Yoga room'
  | 'Female trainers'
  | 'Sauna'
  | 'Student rate BDT 1,000 with ID';

export interface GymReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  passType: string;
  comment: string;
  verifiedLabel: 'Verified member · Nov 2026';
}

export interface Gym {
  id: string;
  name: string;
  area: 'Dhanmondi';
  shortArea: string;
  address: string;
  distanceKm: number;
  usualMonthlyFee: number;
  onlineMonthlyFee: number;
  threeMonthUsualFee: number;
  threeMonthOnlineFee: number;
  studentRate?: number;
  studentRateLabel?: string;
  admissionFee: number;
  trialPrice: number;
  hasLadiesHours: boolean;
  womenOnly: boolean;
  ladiesHoursText: string;
  openingHoursText: string;
  opensBefore7am: boolean;
  openAfter10pm: boolean;
  facilities: Facility[];
  rating: number;
  reviewCount: number;
  lastChecked: string;
  photos: string[];
  whatToBring: string[];
  description: string;
  mapCoords: { x: number; y: number };
  reviews: GymReview[];
  featured?: boolean;
}

export type PassPlanType = 'trial' | 'monthly' | 'three-month' | 'student';

export type PaymentMethod = 'bKash' | 'Nagad' | 'Card';

export type PassStatus = 'Active' | 'Used' | 'Expired';

export interface GymPass {
  bookingId: string;
  gymId: string;
  gymName: string;
  gymAddress: string;
  planType: PassPlanType;
  planLabel: string;
  usualPrice: number;
  onlinePrice: number;
  admissionFeeWaived: number;
  totalPaid: number;
  customerName: string;
  phone: string;
  email: string;
  startDate?: string;
  whatsappOptIn: boolean;
  paymentMethod: PaymentMethod;
  status: PassStatus;
  purchasedAt: string;
  validUntil: string;
  scannedAt?: string;
}

export interface GymFilterState {
  searchQuery: string;
  maxOnlinePrice: number | null;
  under3000: boolean;
  ladiesHoursOnly: boolean;
  womenOnly: boolean;
  noAdmissionFee: boolean;
  facilities: FilterFacility[];
  opensBefore7am: boolean;
  openAfter10pm: boolean;
  maxDistanceKm: number | null;
}

export interface UserProfile {
  isLoggedIn: boolean;
  name: string;
  phone: string;
  email: string;
  preferredArea: string;
}

export interface RefundRequest {
  id: string;
  bookingId: string;
  gymName: string;
  reason: string;
  payoutNumber: string;
  submittedAt: string;
  status: 'Submitted · Under 7-day guarantee review';
}
