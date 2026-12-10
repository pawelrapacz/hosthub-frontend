import type { Property } from '@/Types/property';

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <article className='p-5 m-auto w-3/4 border-2 my-3'>
      <h2 className='text-2xl font-bold'>{property.name}</h2>
      <div>
        <h3 className='font-bold mt-2'>Opis:</h3>
        <p>{property.description}</p>
        <h3 className='font-bold my-1'>Wyposażenie:</h3>
        <p>{property.equipment}</p>
      </div>
    </article>
  );
}
