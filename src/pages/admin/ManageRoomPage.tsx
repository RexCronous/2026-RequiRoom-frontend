import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../../services/api';

interface Room {
  id: number;
  name: string;
  location: string;
  capacity: number;
  isAvailable: boolean;
}

interface AuthForm {
  name: string;
  capacity: string;
  location: string;
}

export default function ManageRoomPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [form, setForm] = useState<AuthForm>({ name: '', capacity: '', location: '' });
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    apiFetch('/api/rooms')
      .then(r => r.json())
      .then(d => setRooms(d.data || []));
  }, []);

  const filtered = rooms.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.location.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setError('');
    try {
      const url = '/api/rooms';
      const res = await apiFetch(url, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'error creating room');
      setRooms(prev => [...prev, data.data]);
      setForm({ name: '', capacity: '', location: '' });
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className='container'>
      <div className="dashboard-box">
        <h2>Rooms</h2>
        <form action={search ? `?search=${encodeURIComponent(search)}` : ''}>
          <input
            placeholder="Search rooms..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ marginBottom: 16, width: '100%', padding: 8 }}
          />
        </form>
      </div>
      <div className="form-box">
        <h2>Create Room</h2>
        <form onSubmit={handleCreate}>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Capacity</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><input name="name" value={form.name} onChange={handleChange} required /></td>
                <td><input name="capacity" value={form.capacity} onChange={handleChange} required /></td>
                <td><input name="location" value={form.location} onChange={handleChange} required /></td>
              </tr>
            </tbody>
           </table>
          {error && <div style={{ color: 'red', margin: '8px 0' }}>{error}</div>}
          <button type="submit" style={{ marginTop: 16 }}>Create</button>
        </form>
      </div>
      <ul>
        {filtered.length === 0 && <h2 style={{ color: 'red', textAlign: 'center' }}>No rooms found.</h2>}
        {filtered.map(room => (
          <li key={room.id} className='list-box'>
            <div className="list-item">
              <h3>{room.name}</h3>
              <p>{room.location}</p>
              <p>Capacity: {room.capacity}</p>
            </div>
            <div className="list-actions">
              <button className='list-btn' onClick={() => navigate(`/room/${room.id}`)}>Check Room</button>
              <button className='list-btn' onClick={() => navigate(`/room/${room.id}/edit`)}>Edit Room</button>
              <button className='list-btn' onClick={() => {
                if (window.confirm('Are you sure you want to delete this room?')) {
                  apiFetch(`/api/rooms/${room.id}`, {
                    method: 'DELETE',
                    headers: { Authorization: `Bearer ${localStorage.getItem('token') || ''}` },
                  })
                    .then(r => r.json())
                    .then(d => {
                      if (d.success) {
                        setRooms(prev => prev.filter(r => r.id !== room.id));
                      } else {
                        setError(d.message || 'Failed to delete room');
                      }
                    });
                }
              }}>Delete Room</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

