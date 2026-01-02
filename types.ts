
export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  priceUsd?: number; // Added USD price
  mileage: number;
  fuelType: 'بنزين' | 'ديزل' | 'كهرباء' | 'هجين';
  transmission: 'أوتوماتيك' | 'يدوي';
  engineSize: string;
  color: string;
  location: string;
  description: string;
  image: string;
  seller: {
    name: string;
    phone: string;
  };
}

export interface BuyerRequest {
  id: string;
  name: string;
  phone: string;
  wantedBrand: string;
  wantedModel: string;
  yearRange: { min: number; max: number };
  budget: { min: number; max: number };
  budgetUsd?: { min: number; max: number }; // Added USD budget
  notes: string;
  createdAt: string;
}

export type View = 'home' | 'details' | 'add-car' | 'add-request';
