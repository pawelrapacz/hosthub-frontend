import { useEffect, useState } from 'react';
import type { Property } from '@/Types/property';
import PropertyCard from '@/Components/PropertyCard';

export default function Properties() {
  const [properties, setProperties] = useState<Property[]>([]);

  useEffect(() => {
    fetch('/api/properties')
    .then(res => res.json())
    .then(setProperties)
    .catch(() => {});
  }, []);

  return (
    <main>
      {properties.map(property => <PropertyCard key={property.id} property={property}/>)}
    </main>
  );
}
