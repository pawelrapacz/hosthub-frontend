import type { Offer } from './Offer';
import type { ReservationStatus } from './ReservationStatus';

export interface UserReservation {
  id: number;
  userId: number;
  propertyId: number;
  beginDate: string;
  endDate: string;
  guestCount: number;
  status: ReservationStatus;
  price: number;
  offer?: Offer
}
