export interface Property {
  id: number;
  name: string;
  description: string;
  equipment: string;
  cleaningChecklist: string;
  basePrice: number;
  address: string;
  maxGuests: number;
  roomCount: number;
  minNights: number;
  maxNights: number;
  active: boolean;
}
