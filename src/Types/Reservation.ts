import type { Property } from './Property';
import type { ReservationStatus } from './ReservationStatus';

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
