import type { Property } from '@/Types/property';

type Props = {
  property: Property;
  onEdit?: (property: Property) => void;
  onDelete?: (id: number) => void;
};

export default function PropertyCard({ property, onEdit, onDelete }: Props) {
  const showActions = onEdit || onDelete;

  return (
    <article className="rounded-card border border-border bg-surface p-5 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-display text-2xl font-bold leading-tight">{property.name}</h2>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${
            property.active ? "bg-teal/10 text-teal" : "bg-bg text-muted"
          }`}
        >
          {property.active ? "Aktywna" : "Nieaktywna"}
        </span>
      </div>

      <p className="mt-1 text-sm text-muted">{property.address}</p>

      <div>
        <h3 className="font-bold mt-2">Opis:</h3>
        <p className="text-sm">{property.description}</p>

        {property.equipment && (
          <>
            <h3 className="font-bold my-1">Wyposażenie:</h3>
            <p className="text-sm">{property.equipment}</p>
          </>
        )}

        {property.cleaningChecklist && (
          <>
            <h3 className="font-bold my-1">Lista kontrolna sprzątania:</h3>
            <p className="text-sm">{property.cleaningChecklist}</p>
          </>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-bg px-2 py-1 font-semibold">{property.basePrice} PLN / noc</span>
        <span className="rounded-full bg-bg px-2 py-1">Goście: {property.maxGuests}</span>
        {property.roomCount != null && <span className="rounded-full bg-bg px-2 py-1">Pokoje: {property.roomCount}</span>}
        <span className="rounded-full bg-bg px-2 py-1">
          Nocy: {property.minNights} - {property.maxNights ?? "∞"}
        </span>
      </div>

      {showActions && (
        <div className="mt-4 flex gap-2">
          {onEdit && (
            <button
              onClick={() => onEdit(property)}
              className="rounded-btn border border-border px-3 py-1.5 text-xs font-semibold"
            >
              Edytuj
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(property.id)}
              className="rounded-btn border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600"
            >
              Usuń
            </button>
          )}
          <span className="ml-auto self-center text-xs text-muted">ID: {property.id}</span>
        </div>
      )}
    </article>
  );
}
