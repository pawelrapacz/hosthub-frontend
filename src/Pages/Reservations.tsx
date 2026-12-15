import { useEffect, useState } from 'react';
import ReservationCard from '@/Components/ReservationCard';
import api from '@/Core/Api/api';
import type { UserReservation } from '@/Types/UserReservation';

export default function Reservations() {
  const [reservations, setReservations] = useState<UserReservation[]>([]);

  useEffect(() => {
    api.get<UserReservation[]>(`/users/me/reservations`)
      .then(setReservations);
  }, []);

  return (
    <div className='mt-5 mx-10 flex gap-4 flex-col'>
      {reservations.map(reservation => (<ReservationCard key={reservation.id} reservation={reservation}/>))}
    </div>
  );
}
