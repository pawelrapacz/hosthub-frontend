import { useEffect, useState } from 'react';
import type { Property } from '@/Types/property';
import PropertyCard from '@/Components/PropertyCard';
import { useParams } from 'react-router';

export default function PropertyDetails() {
  const [property, setProperty] = useState<Property | null>(null);
  const { id } = useParams();

  useEffect(() => {
    fetch(`/api/properties/${id}`)
    .then(res => res.json())
    .then(setProperty)
    .catch(() => {});
  }, []);

  return (
    <main>
      {property!! ? <PropertyCard property={property} /> : "Ładowanie..."}
    </main>
  );
}
