export default interface Offer {
  propertyId: number;
  name: string;
  description: string;
  basePrice: number;
  address: string;
  maxGuests: number;
  roomCount: number;
  minNights:number;
  maxNights: number;
}
