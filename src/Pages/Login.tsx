import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import useAuth from '@/Hooks/useAuth';
import Button from '@/Components/Atoms/Button';
import { Password, Username } from '@/Components/Atoms/Inputs';

export default function Login() {
  const auth = useAuth();
  const usernameRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);
  const errorRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    usernameRef.current?.focus();
  }, [])

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await auth.login(username, password);
      navigate(from, { replace: true });
    } catch (err) {
      setPassword('');
      passwordRef.current?.focus();
      setErrorMsg(err instanceof Error ? err.message : 'Nieznany błąd');
    }
  };

  if (auth.isLoading)
    return null;
  else if (auth.user)
    return <Navigate to={from} replace />;

  return (
    <main className='grid place-items-center min-h-svh'>
      <div className='border-2 px-10 py-15'>
        <h1 className='text-center text-3xl font-bold mb-6'>Zaloguj się</h1>
        { errorMsg && (
          <p className='p-2 bg-red-200 text-red-700 mb-5' ref={errorRef} aria-live='assertive'>
            {errorMsg}
          </p>)
        }
        <form onSubmit={handleSubmit} className='flex flex-col gap-5 items-center *:w-70'>
          <Username id='username' ref={usernameRef} onChange={e => setUsername(e.target.value)} value={username} />
          <Password id='password' ref={passwordRef} onChange={e => setPassword(e.target.value)} value={password} />
          <Button onClick={() => {}}>Zaloguj się</Button>
          <p className='text-center text-sm'>
            Nie masz konta?&nbsp;
            <Link className='text-blue-600 underline hover:text-blue-800' to='/register' state={location.state}>
              Zarejestruj się
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}
