import { useEffect, useState } from 'react';
import ReservationCard from '@/Components/ReservationCard';
import api from '@/Core/Api/api';
import type { UserReservation } from '@/Types/UserReservation';

export default function Reservations() {
  const [reservations, setReservations] = useState<UserReservation[]>([]);

  useEffect(() => {
    api.get<UserReservation[]>(`/users/me/reservations`)
      .then(setReservations)
      .catch(() => {});
  }, []);

  return (
      reservations.map(reservation => (<ReservationCard key={reservation.id} reservation={reservation}/>))
  );
}
