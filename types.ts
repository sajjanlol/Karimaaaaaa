
export type AppView = 'splash' | 'main';
export type TabType = 'home' | 'sessions' | 'profile' | 'support';
export type BookingStep = 'map' | 'login' | 'time' | 'confirm' | 'searching' | 'found' | 'caregiver_profile' | 'pay' | 'live' | 'ongoing' | 'complete';
export type ProfileSubView = 'root' | 'addresses' | 'payments' | 'history' | 'trust';

// Enum for the different service specializations
export enum ServiceCategory {
  PERSONAL_CARE = 'Personal Care',
  COMPANIONSHIP = 'Companionship',
  NURSING_SUPPORT = 'Nursing Support',
  RECOVERY_ASSIST = 'Recovery Assist',
}

// Enhanced Caregiver interface with optional fields to support varied mock data requirements
export interface Caregiver {
  id: string;
  name: string;
  imageUrl: string;
  rating: number;
  eta?: string;
  verified: boolean;
  hourlyRate: number;
  experienceYears?: number;
  specialties?: string[];
  lat?: number;
  lng?: number;
  previousWork?: {
    client: string;
    description: string;
    rating: number;
  }[];
  trustSignals?: {
    id: boolean;
    background: boolean;
    orientation: boolean;
  };
}

// Flexible Address interface to support both 'address' and 'fullAddress' fields
export interface Address {
  id: string;
  label: string;
  address?: string;
  fullAddress?: string;
}

// Payment method details for user profiles
export interface PaymentMethod {
  id: string;
  type: string;
  last4: string;
  expiry: string;
}

// User interface for account management and authentication
export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  address: string;
  password?: string;
  joinedDate: string;
  profileImage?: string;
  savedAddresses: Address[];
  paymentMethods: PaymentMethod[];
}

// Historical session record
export interface Session {
  id: string;
  date: string;
  duration: string;
  caregiver: string;
  amount: string;
  status: 'completed' | 'cancelled' | 'ongoing';
}

// Active booking request state
export interface Booking {
  id: string;
  serviceType: ServiceCategory;
  startTime: Date;
  durationHours: number;
  caregiver: Caregiver;
  status: 'confirmed' | 'cancelled' | 'completed';
  totalPrice: number;
}

// Financial transaction record for the wallet
export interface Transaction {
  id: string;
  type: 'refund' | 'topup' | 'payment';
  description: string;
  amount: number;
  date: Date;
}
