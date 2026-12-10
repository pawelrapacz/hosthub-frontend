import { useEffect, useState } from 'react';
import type { Reservation } from '@/Types/reservation';
import ReservationCard from '@/Components/ReservationCard';

export default function Reservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);

  useEffect(() => {
    fetch('/api/reservations')
    .then(res => res.json())
    .then(setReservations)
    .catch(() => {});
  }, []);

  return (
    <main>
      {reservations.map(reservation => (<ReservationCard key={reservation.id} reservation={reservation}/>))}
    </main>
  );
}
