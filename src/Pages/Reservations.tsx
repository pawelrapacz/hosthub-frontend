import { useEffect, useState } from 'react';
import type { Reservation } from '@/Types/reservation';
import ReservationCard from '@/Components/ReservationCard';
import useAuth from '@/Hooks/useAuth';
import api from '@/Core/Api/api';

export default function Reservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    api.get<Reservation[]>(`/users/${user.id}/reservations`)
      .then(setReservations)
      .catch(() => {});
  }, []);

  return (
    <main>
      {reservations.map(reservation => (<ReservationCard key={reservation.id} reservation={reservation}/>))}
    </main>
  );
}
