import { useEffect, useState } from 'react';
import API from '../lib/api';
import Header from '../components/Header';
import ProtectedRoute from '../components/ProtectedRoute';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    API.get('/patients/me')
      .then(res => setUser(res.data))
      .catch(() => setUser(null));
  }, []);

  return (
    <ProtectedRoute>
      <Header />
      <h1>Dashboard</h1>
      {user ? (
        <div>
          <p>Welcome, {user.name || user.email}</p>
          <p>Email: {user.email}</p>
          <p>Chronic Conditions: {user.chronicConditions?.join(', ') || 'None'}</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </ProtectedRoute>
  );
}
