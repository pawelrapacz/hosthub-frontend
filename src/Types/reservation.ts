import type { Property } from './property';

export type ReservationStatus = 
  'PENDING'   |
  'CONFIRMED' |
  'REJECTED'  |
  'CANCELLED' |
  'COMPLETED';

export interface Reservation {
  id: number;
  userId: number;
  propertyId: number;
  beginDate: string;
  endDate: string;
  guestCount: number;
  status: ReservationStatus;
  price: number;
  property?: Property;
}
