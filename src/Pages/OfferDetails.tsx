import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import api from '@/Core/Api/api';
import OfferCard from '@/Components/OfferCard';
import type { Offer } from '@/Types/Offer';

export default function OfferDetails() {
  const [offer, setOffer] = useState<Offer | null>(null);
  const { id } = useParams();

  useEffect(() => {
    api.get<Offer>(`/offers/${id}`)
    .then(setOffer)
    .catch(() => {});
  }, []);

  return (
    <>
      {offer ? <OfferCard offer={offer} /> : "Ładowanie..."}
    </>
  );
}
