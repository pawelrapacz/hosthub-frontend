import { useContext } from 'react';
import { AuthContext } from '@/Context/AuthProvider';

export default function useAuth() {
  const auth = useContext(AuthContext);

  if (!auth)
    throw new Error('useAuth has to be used within AuthProvider');

  return auth;
}
