import { useEffect, useState } from "react";
import './index.css'

function App() {
  const [data, setData] = useState<{ id: string; content: string } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("api/")
      .then(res => res.json())
      .then(setData)
      .catch(() => setError(true));
  }, []);

  return (
    <div className="min-h-screen bg-bg text-text font-sans flex flex-col items-center px-4 py-16">
      
      <h1 className="font-display text-5xl font-extrabold tracking-tight">
        Host<span className="text-accent">Hub</span>
      </h1>

      <p className="mt-3 max-w-md text-center text-muted">
        Centralne zarządzanie wynajmem krótkoterminowym.
      </p>

      <div className="mt-10 w-full max-w-md rounded-card border border-border bg-surface p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
          Połączenie z API
        </p>

        {error ? (
          <p className="mt-3 text-sm text-red-600">Błąd połączenia z API</p>
        ) : !data ? (
          <p className="mt-3 text-sm text-muted">Ładowanie...</p>
        ) : (
          <>
            <div className="mt-3 text-sm">
              Id: {data?.id} <br />
              Message: {data?.content}
            </div>
            <pre className="mt-3 overflow-auto rounded-btn bg-bg p-3 text-xs">
              {JSON.stringify(data, null, 2)}
            </pre>
          </>
        )}
      </div>

    </div>
  );
}

export default App;
