import { useEffect, useState } from 'react';
import API from '../lib/api';
import Header from '../components/Header';

export default function Appointments() {
  const [appts, setAppts] = useState<any[]>([]);

  useEffect(() => {
    API.get('/appointments')
      .then(res => setAppts(res.data))
      .catch(() => setAppts([]));
  }, []);

  return (
    <div>
      <Header />
      <h2>Appointments</h2>
      <ul>
        {appts.map(a => (
          <li key={a._id}>
            {new Date(a.date).toLocaleString()} — {a.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
