import { RouterProvider } from 'react-router';
import AuthProvider from '@/Context/AuthProvider';
import router from '@/Routes/router';

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
