import { useEffect, useState } from 'react';
import API from '../lib/api';
import Header from '../components/Header';

export default function Labs() {
  const [labs, setLabs] = useState<any[]>([]);

  useEffect(() => {
    API.get('/labs')
      .then(res => setLabs(res.data))
      .catch(() => setLabs([]));
  }, []);

  return (
    <div>
      <Header />
      <h2>Lab Tests</h2>
      <ul>
        {labs.map(l => (
          <li key={l._id}>
            {l.name} — {new Date(l.date).toLocaleDateString()} {l.flagged ? '⚠️' : ''}
          </li>
        ))}
      </ul>
    </div>
  );
}
