export type Property = {
  id: number;
  name: string;
  description: string;
  equipment?: string | null;
  cleaningChecklist?: string | null;
  basePrice: number;
  address: string;
  maxGuests: number;
  roomCount?: number | null;
  minNights: number;
  maxNights?: number | null;
  active?: boolean | null;
};
