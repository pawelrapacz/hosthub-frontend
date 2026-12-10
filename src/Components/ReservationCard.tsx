import type { Reservation } from '@/Types/reservation';

export default function ReservationCard({ reservation }: { reservation: Reservation }) {
  return (
    <article className='p-5 m-auto w-3/4 border-2 my-3'>
      <h2 className='text-2xl font-bold'>{reservation.id}</h2>
      <div>
        <p>Data rozpoczęcia: {reservation.beginDate}</p>
        <p>Data zakończenia: {reservation.endDate}</p>
      </div>
    </article>
  );
}
