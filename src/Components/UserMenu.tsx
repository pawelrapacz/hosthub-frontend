import useAuth from '@/Hooks/useAuth';
import NavButton from './Atoms/NavButton';

export default function UserMenu() {
  const { user } = useAuth();

  return (
    <div>
      { user ?
        (<NavButton href='/logout'>Wyloguj się</NavButton>)
        : (<NavButton href='/login'>Zaloguj się</NavButton>)
      }
    </div>
  );
}
