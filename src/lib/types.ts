export type Property = {
  id: number;
  image: string;
  dataAiHint: string;
  address: string;
  city: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lat: number;
  lng: number;
  description: string;
  type: 'House' | 'Apartment' | 'Condo';
};
