import Button from '@/Components/Atoms/Button';
import { Input, NewPassword, Username } from '@/Components/Atoms/Inputs';
import api from '@/Core/Api/api';
import useAuth from '@/Hooks/useAuth';
import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router';

export default function Register() {
  const { user, isLoading } = useAuth();
  const usernameRef = useRef<HTMLInputElement | null>(null);
  const errorRef = useRef<HTMLParagraphElement | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const [name, setName] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    usernameRef.current?.focus();
  }, []);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await api.post('/auth/register', {
        username,
        password,
        confirmPassword,
        name,
        lastname,
        email
      });

      navigate('/login', { state: location.state, replace: true });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Nieznany błąd');
    }
  };

  if (isLoading)
    return null;
  else if (user)
    return <Navigate to='/' replace />;

  return (
    <main className='grid place-items-center min-h-svh'>
      <div className='border-2 px-10 py-15'>
        <h1 className='text-center text-3xl font-bold mb-6'>Zarejestruj się</h1>
        { errorMsg && (
          <p className='p-2 bg-red-200 text-red-700 mb-5' ref={errorRef} aria-live='assertive'>
            {errorMsg}
          </p>)
        }
        <form onSubmit={handleSubmit} className='flex flex-col gap-5 items-center *:w-70'>
          <Input id='name' type='text' placeholder='Imię' required onChange={e => setName(e.target.value)} value={name}/>
          <Input id='lastname' type='text' placeholder='Nazwisko' required onChange={e => setLastname(e.target.value)} value={lastname}/>
          <Input id='email' type='email' placeholder='Email' required onChange={e => setEmail(e.target.value)} value={email} />
          <Username id='username' ref={usernameRef} onChange={e => setUsername(e.target.value)} value={username} />
          <NewPassword id='new-password' onChange={e => setPassword(e.target.value)} value={password} />
          <NewPassword
            id='confirm-password'
            placeholder='Powtórz hasło'
            onChange={e => setConfirmPassword(e.target.value)}
            value={confirmPassword}
          />
          <Button onClick={() => {}}>Zarejestruj się</Button>
        </form>
      </div>
    </main>
  );
}
