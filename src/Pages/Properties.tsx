import { useEffect, useState } from 'react';
import type { Property } from '@/Types/property';
import PropertyCard from '@/Components/PropertyCard';
import NavButton from '@/Components/Atoms/NavButton';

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
      <NavButton className='mt-5 mx-10' href={"/"}>Strona główna</NavButton>
      <div className='mt-5 mx-10'>
        {properties.map(property => <div className="mt-5"><PropertyCard  key={property.id} property={property}/></div>)}
      </div>
    </main>
  );
}
