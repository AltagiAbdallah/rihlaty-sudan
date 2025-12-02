export interface City {
  id: string;
  name: string;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
  contactPhone: string;
  activeBuses: number;
}

export interface Trip {
  id: string;
  from: string;
  to: string;
  date: string;
  time: string;
  price: number;
  operator: string;
  companyId?: string; // Link to company
  type: 'VIP' | 'Standard' | 'Economy';
  availableSeats: number;
  duration: string;
  features: string[];
  busImages?: string[]; // Array of image URLs
}

export interface Seat {
  id: string;
  number: number;
  isOccupied: boolean;
  isSelected: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  role: 'user' | 'admin';
  avatar?: string;
}

export interface Booking {
  id: string;
  tripId: string;
  trip: Trip;
  seats: number[];
  totalPrice: number;
  status: 'confirmed' | 'cancelled' | 'pending';
  paymentUrl?: string;
  date: string;
}