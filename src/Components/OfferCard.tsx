import type { Offer } from '@/Types/Offer';
import { Link } from 'react-router';

export default function OfferCard({ offer }: { offer: Offer }) {

  return (
    <article className="rounded-card border border-border bg-surface p-5 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <Link to={`/offers/${offer.propertyId}`}>
          <h2 className="font-display text-2xl font-bold leading-tight">{offer.name}</h2>
        </Link>
      </div>

      <p className="mt-1 text-sm text-muted">{offer.address}</p>

      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-bg px-2 py-1 font-semibold">{offer.basePrice} PLN / noc</span>
        <span className="rounded-full bg-bg px-2 py-1">Goście: {offer.maxGuests}</span>
        {offer.roomCount != null && <span className="rounded-full bg-bg px-2 py-1">Pokoje: {offer.roomCount}</span>}
        <span className="rounded-full bg-bg px-2 py-1">
          Nocy: {offer.minNights} - {offer.maxNights ?? "∞"}
        </span>
      </div>
    </article>
  );
}
