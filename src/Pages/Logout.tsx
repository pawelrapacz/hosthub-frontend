import { useEffect, useState } from 'react';
import useAuth from '@/Hooks/useAuth';
import NavButton from '@/Components/Atoms/NavButton';

export default function Logout() {
  const { logout } = useAuth();
  const [message, setMessage] = useState('Trwa wylogowywanie...');
  
  useEffect(() => {
    (async () => {
      try {
        await logout();
        setMessage('Pomyślnie wylogowano');
      } catch (err) {
        if (err instanceof Error)
          setMessage(err.message);
      }
    })();
  }, []);

  return (
    <main className='grid place-items-center min-h-svh'>
      <div className='text-center'>
        <h1 className='mb-5 text-3xl font-bold'>{message}</h1>
        <section className='flex gap-3 justify-center'>
          <NavButton href='/'>Strona główna</NavButton>
          <NavButton href='/login'>Zaloguj się</NavButton>
        </section>
      </div>
    </main>
  );
}
