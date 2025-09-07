import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Header() {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <header style={{ display: 'flex', gap: '20px', padding: '10px', borderBottom: '1px solid #ccc' }}>
      <Link href="/">Dashboard</Link>
      <Link href="/symptoms">Symptom Checker</Link>
      <Link href="/labs">Labs</Link>
      <Link href="/appointments">Appointments</Link>
      <button style={{ marginLeft: 'auto' }} onClick={logout}>Logout</button>
    </header>
  );
}
