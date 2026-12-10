import type { ReactNode } from 'react';
import { useNavigate, useRouteError, isRouteErrorResponse, type ErrorResponse } from 'react-router';
import Button from '@/Components/Atoms/Button'
import '@/index.css'

export default function ErrorBoundary() {
  const navigate = useNavigate();
  
  return (
    <main className='min-h-svh px-[clamp(1rem,10vw,20rem)] grid place-content-center'>
      <div className='w-fit min-w-[clamp(10rem,40vw,100rem)] max-w-full'>
        <div>
          <h1 className='text-3xl font-bold mb-4'>Coś poszło nie tak!</h1>
          <ErrorInfo error={useRouteError()}/>
        </div>
        <Button onClick={() => navigate('/')} className='block mt-4 mx-auto'>
          Powrót do strony głównej.
        </Button>
        </div>
    </main>
  );
}


interface ErrorInfoProps {
  error :unknown;
}


function ErrorInfo({error} :ErrorInfoProps) {
  let info :ReactNode;
  
  if(isRouteErrorResponse(error))
    info = <HttpError error={error} />;
  
  else if (error instanceof Error)
    info = <ApplicationError error={error} />
  
  else
    info = <UnknownError />;
  
  return (
    <section className='[&_h2]:my-4'>
      {info}
    </section>
  )
}


function HttpError({error} :{error :ErrorResponse}) {
  return (
    <h2>
      {error.status} {error.statusText}
    </h2>
  );
}

function ApplicationError({error} :{error :Error}) {
  return (
    <>
      <h2>Wystąpił błąd aplikacji: {error.message}</h2>
      <div className='round-sm p-4 border-2 border-black'>
        <h3 className='font-bold my-2'>Stos wywołań:</h3>
        <pre className='overflow-x-auto m-0 text-sm'>{error.stack}</pre>
      </div>
    </>
  );
}

function UnknownError() {
  return (
    <h2>Wystąpił nieznany błąd.</h2>
  );
}