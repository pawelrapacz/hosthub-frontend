import { useEffect, useState } from 'react';
import OfferCard from '@/Components/OfferCard';
import api from '@/Core/Api/api';
import type { Offer } from '@/Types/Offer';

export default function Offers() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get<Offer[]>('/offers')
      .then(setOffers)
      .catch(() => setError('Nieudało się załadować ofert.'));
  }, []);

  return (
    <>
      <div className='mt-5 mx-10 flex gap-4 flex-col'>
        { error ||
          offers.map(offer => <OfferCard key={offer.propertyId} offer={offer}/>)
        }
      </div>
    </>
  );
}