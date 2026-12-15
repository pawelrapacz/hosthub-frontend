import useAuth from '@/Hooks/useAuth';

export default function Account() {
  const { user } = useAuth();

  return (
    <div className='px-[clamp(1rem,10vw,10rem)] pt-10'>
      <h1 className='text-4xl font-bold mb-7'>
        Szczegóły konta
      </h1>
      <section>
        <p className='mb-2'><span className='font-bold'>Imię i Nazwisko:</span> {user.name} {user.lastname}</p>
        <p className='mb-2'><span className='font-bold'>Email:</span> {user.email}</p>
      </section>
    </div>
  );
}
