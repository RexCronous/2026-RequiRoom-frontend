import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../services/api';

interface Room {
  id: number;
  name: string;
  location: string;
  capacity: number;
  isAvailable: boolean;
}

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    apiFetch('/api/rooms')
      .then(r => r.json())
      .then(d => setRooms(d.data || []));
  }, []);

  const filtered = rooms.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 800, margin: '2rem auto' }}>
      <form action={search ? `?search=${encodeURIComponent(search)}` : ''}>
        <input
          placeholder="Search rooms..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ marginBottom: 16, width: '100%', padding: 8 }}
          />
      </form>
      <h2 style={{marginBottom: `1rem`}}>Available Rooms</h2>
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
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
