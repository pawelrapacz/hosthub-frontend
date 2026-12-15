import './index.css'
import NavButton from "./Components/Atoms/NavButton";
import UserMenu from './Components/UserMenu';
import useAuth from './Hooks/useAuth';

function App() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-bg text-text font-sans flex flex-col items-center px-4 py-16">
      
      <h1 className="font-display text-5xl font-extrabold tracking-tight">
        Host<span className="text-accent">Hub</span>
      </h1>

      <p className="mt-3 mb-2 max-w-md text-center text-muted">
        Centralne zarządzanie wynajmem krótkoterminowym.
      </p>

      { user &&
        <p>Witaj {user.name}!</p>
      }
      <NavButton href={"properties"} className="mt-5">
        Sprawdź dostępne lokale
      </NavButton>

      <NavButton href={"cms/properties"} className="mt-5">CMS</NavButton>

      <div className='mt-5'>
        <UserMenu />
      </div>
    </div>
  );
}

export default App;
