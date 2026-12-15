import type { ReservationStatus } from '@/Types/ReservationStatus';
import type { UserReservation } from '@/Types/UserReservation';
import { Link } from 'react-router';

export default function ReservationCard({ reservation }: { reservation: UserReservation }) {
  const beginDate = Temporal.PlainDate.from(reservation.beginDate);
  const endDate = Temporal.PlainDate.from(reservation.endDate);

  const days = beginDate.until(endDate, {
      largestUnit: 'days'
  }).days;

  return (
    <article className='p-5 m-auto w-3/4 border-2 my-3'>
      <h2 className='text-2xl font-bold mb-2'>
        <Link to={`/reservations/${reservation.id}`}>{reservation.offer?.name}</Link>
      </h2>
      <span className='text-gray-600 inline-block'>
        {reservation.beginDate}&nbsp;&ndash;&nbsp;{reservation.endDate}
      </span>
      <div className='flex items-end gap-[clamp(2rem,5vw,5rem)] mt-4'>
        <div>
          Liczba gości: {reservation.guestCount}
        </div>
        <div>
          Liczba nocy: {days}
        </div>
        <div>
          Status: {localizeReservationStatsus(reservation.status)}
        </div>
        <div className='ml-auto'>
          <span>Cena:</span>&nbsp;
          <span className='text-2xl font-bold'>{reservation.price}&nbsp;zł</span>
        </div>
      </div>
    </article>
  );
}

function localizeReservationStatsus(status: ReservationStatus): string {
  switch (status) {
    case 'PENDING': return 'Oczekuje na zatwierdzenie';
    case 'CONFIRMED': return 'Zatwierdzona';
    case 'REJECTED': return 'Odrzucona';
    case 'CANCELLED': return 'Anulowana';
    case 'COMPLETED': return 'Zakończona';
  }
}
