import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState<{ id: string; content: string } | null>(null);

  useEffect(() => {
    fetch("api/")
      .then(res => res.json())
      .then(setData)
      .catch(console.error);
  }, []);

  return (
    <>
      <div>
        Id: {data?.id} <br />
        Message: {data?.content}
      </div>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </>
  );
}

export default App;