export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  rating: number;
  open_time: string;
  close_time: string;
  is_247: boolean;
  has_delivery: boolean;
  lat: number;
  lng: number;
}

export interface Medication {
  id: string;
  pharmacy_id: string;
  name: string;
  generic_name: string | null;
  form: string;
  price: number;
  in_stock: boolean;
}

export type HospitalType = 'public' | 'private' | 'diagnostic';

export interface Hospital {
  id: string;
  name: string;
  type: HospitalType;
  city: string;
  address: string;
  phone: string;
  rating: number;
  open_time: string;
  close_time: string;
  is_247: boolean;
  specialties: string[];
  description: string;
  lat: number;
  lng: number;
}

export interface HospitalService {
  id: string;
  hospital_id: string;
  name: string;
  price: number;
}

export interface Doctor {
  id: string;
  hospital_id: string;
  name: string;
  specialty: string;
  experience_years: number;
  rating: number;
  consultation_price: number;
}

export interface HospitalReview {
  id: string;
  hospital_id: string;
  author: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface BookingInsert {
  hospital_id: string;
  doctor_id: string | null;
  patient_name: string;
  phone: string;
  date: string;
  time: string;
}

export interface BookingRow {
  code: string;
  doctor_id: string | null;
  patient_name: string;
  phone: string;
  date: string;
  time: string;
}
