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
    <article className="rounded-card border border-border bg-surface p-5 shadow-sm">
      <div className="flex items-start justify-between gap-2 mb-1">
        <Link to={`/reservations/${reservation.id}`}>
          <h2 className="font-display text-2xl font-bold leading-tight">{reservation.offer?.name}</h2>
        </Link>
      </div>
      <span className='text-gray-600 text-sm inline-block'>
        {reservation.beginDate}&nbsp;&ndash;&nbsp;{reservation.endDate}
      </span>
      <div className='flex items-end gap-[clamp(2rem,5vw,5rem)] mt-3'>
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
