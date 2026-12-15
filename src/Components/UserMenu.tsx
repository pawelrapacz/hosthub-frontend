import useAuth from '@/Hooks/useAuth';
import NavButton from './Atoms/NavButton';
import Button from './Atoms/Button';
import { useState } from 'react';
import { cn } from 'cn';
import { useLocation } from 'react-router';

export default function UserMenu() {
  const { user, isLoading } = useAuth();
  const [ showMenu, setShowMenu ] = useState(false);
  const location = useLocation();

  if (isLoading)
    return null;

  return (
    <div className='relative w-fit'
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setShowMenu(false)
        }
      }}
    >
      { user ?
        (
          <>
            <Button
              className='w-fit'
              onClick={() => setShowMenu(!showMenu)}
            >
              Konto
            </Button>
            <div className={cn('bg-white absolute top-full mt-2 right-0 p-2 z-20 w-max flex flex-col gap-2 *:w-full', showMenu || 'invisible')}>
              <p>{user.name} {user.lastname}</p>
              <NavButton href='/reservations'>Moje rezerwacje</NavButton>
              <NavButton href='/account'>Ustawienia</NavButton>
              <NavButton href='/logout'>Wyloguj się</NavButton>
            </div>
          </>
        )
        : (
          <NavButton href='/login' state={{ from: location }} replace>Zaloguj się</NavButton>
        )
      }
    </div>
  );
}
