import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './../assets/dashboard.css';
import { apiFetch } from '../services/api';

interface Reservation {
  id: number;
  roomName: string;
  userName: string;
  purpose: string;
  startTime: string;
  endTime: string;
  status: number;
}

interface User {
  id: number;
  fullName: string;
  email: string;
  role: number;
}

export default function Dashboard() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [pending, setPending] = useState<Reservation[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const userStr = localStorage.getItem('user');
      if (!userStr) return navigate('/auth');
      const u = JSON.parse(userStr);
      setUser(u);
      apiFetch('/api/reservations/', {
        headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
      })
        .then(r => r.json())
        .then(d => setReservations(d.data || []));
      if (u.role === 1) {
        apiFetch('/api/reservations/', {
          headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
        })
          .then(r => r.json())
          .then(d => {
            console.log(d);
            return d.data.filter((x: Reservation) => x.status === 0);
          })
          .then(d => setPending(d || []));
      }
    })();
  }, [navigate]);

  if (!user) return null;

  return (
    <div className='container'>
      <div className="dashboard-box">
        <h2 style={{ color: `var(--color-accent)` }}>Dashboard</h2>
        <h1>Welcome, {user.fullName}</h1>
        {user.role === 1 && (
          <div className="dashboard-links">
            <button onClick={() => navigate('/dashboard/rooms')}>Rooms</button>
            <button onClick={() => navigate('/dashboard/reservations')}>Reservations</button>
            <button onClick={() => navigate('/dashboard/users')}>Users</button>
          </div>
        )}
      </div>
      {user.role === 0 && (<>
        <h3>Your Reservations</h3>
        <ul>
          {reservations.length === 0 && <h2 style={{ color: 'red', textAlign: 'center' }}>No reservations found.</h2>}
          {reservations.map(r => (
            <li key={r.id} className='list-box'>
              <div className="list-items">
                <h3>Room: {r.roomName}</h3>
                <p>{new Date(r.startTime).toLocaleString()} - {new Date(r.endTime).toLocaleString()}</p>
                <p>Status: {r.status === 0 ? 'Pending' : r.status === 1 ? 'Approved' : 'Rejected'}</p>
                <p>Purpose:</p>
                <textarea readOnly value={r.purpose} />
              </div>
            </li>
          ))}
        </ul></>
      )}
      {user.role === 1 && (
        <>
          <h3>Pending Approvals</h3>
          <ul>
            {pending.length === 0 && <h2 style={{ color: 'red', textAlign: 'center' }}>No pending reservations.</h2>}
            {pending.map(r => (
              <li key={r.id} className='list-box'>
                <div className="list-items">
                  <h3>Room: {r.roomName}</h3>
                  <p>{r.startTime} - {r.endTime}</p>
                  <p>Status: {r.status === 0 ? 'Pending' : r.status === 1 ? 'Approved' : 'Rejected'}</p>
                </div>
                <div className="list-actions">
                  <button onClick={async () => {
                    await apiFetch(`/api/reservations/${r.id}/approve`, {
                      method: 'PUT',
                      headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
                    });
                    setPending(pending.filter(x => x.id !== r.id));
                  }}>Approve</button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
