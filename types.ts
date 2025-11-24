export interface TravelPackage {
  id: string;
  title: string;
  destination: string;
  duration: number; // in days
  price: number;
  image: string;
  rating: number;
  reviews: number;
  features: string[];
  description: string;
  hotel: string;
}

export interface ItineraryDay {
  day: number;
  theme: string;
  morning: string;
  afternoon: string;
  evening: string;
}

export interface AIItineraryResponse {
  destination: string;
  summary: string;
  itinerary: ItineraryDay[];
  estimatedCostPerPersonUSD: string;
  recommendedPacking: string[];
}

export interface BookingFormData {
  destination: string;
  checkIn: string;
  guests: number;
  duration: number;
  budget?: string;
  interests?: string;
}
