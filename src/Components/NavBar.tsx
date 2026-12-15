import NavButton from './Atoms/NavButton';
import UserMenu from './UserMenu';

export default function NavBar() {
  return (
    <nav className='sticky top-0 bg-blue-200 border-b-2 p-4 flex gap-2 z-10'>
      <NavButton href='/'>Strona Główna</NavButton>
      <NavButton href='/offers'>Oferty</NavButton>
      <div className='ml-auto'>
        <UserMenu />
      </div>
    </nav>
  );
}
