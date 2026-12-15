import ReservationCard from '@/Components/ReservationCard';
import api from '@/Core/Api/api';
import type { UserReservation } from '@/Types/UserReservation';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';

export default function ReservationDetails() {
  const { id } = useParams();
  const [ reservation, setReservation ] = useState<UserReservation | null>(null);

  useEffect(() => {
    api.get<UserReservation>(`/users/me/reservations/${id}`)
      .then(setReservation);
  }, []);

  return (
    reservation && <ReservationCard reservation={reservation} />
  );
}
