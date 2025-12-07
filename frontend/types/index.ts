export interface Host {
  name: string;
  joined: string;
  superhost: boolean;
}

export interface Property {
  propertyId: string;
  name: string;
  location: string;
  description: string;
  basePrice: number;
  weekendMultiplier: number;
  weeklyDiscount: number;
  monthlyDiscount: number;
  cleaningFee: number;
  minNights: number;
  maxNights: number;
  images: string[];
  amenities: string[];
  host: Host;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  available: boolean;
  rating: number;
  reviews: number;
  policies?: {
    checkIn: string;
    checkOut: string;
    cancellation: string;
    houseRules: string[];
    additionalFees?: {
      name: string;
      amount: number;
      description: string;
    }[];
    safety: string[];
    accessibility?: string[];
  };

}

export interface Dates {
  checkIn: string;
  checkOut: string;
}

export interface BookingRequest {
  propertyId: string;
  guestEmail: string;
  guestName: string;
  guestPhone: string;
  dates: Dates;
  numGuests?: number;
}

export interface Booking {
  bookingId: string;
  propertyId: string;
  guestEmail: string;
  guestName: string;
  dates: Dates;
  status: string;
  totalPrice: number;
  createdAt: string;
  numGuests: number;
}

export interface BookingResponse {
  booking: Booking;
  invoiceId: string;
  customerId: string;
  message: string;
}

export interface ApiError {
  error: string;
  code?: string;
}

export interface AvailabilityResponse {
  propertyId: string;
  bookedDates: Dates[];
  message: string;
}