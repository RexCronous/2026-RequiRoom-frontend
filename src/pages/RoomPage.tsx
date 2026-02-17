import { useEffect, useState } from 'react';
import { apiFetch } from '../services/api';

interface Room {
  id: number;
  name: string;
  location: string;
  capacity: number;
  isAvailable: boolean;
}

export default function RoomPage() {
  const [room, setRoom] = useState<Room | null>(null);

  const id = window.location.pathname.split('/').pop();

  useEffect(() => {
    apiFetch(`/api/rooms/${id}`)
      .then(r => r.json())
      .then(d => setRoom(d.data || null));
  }, []);
  
  return (
    <div className='container'>
        {
          room && <li key={room.id} className='list-box'>
            <div className="list-item">
              <h2>{room.name}</h2>
              <text>{room.location}</text>
              <div>Capacity: {room.capacity}</div>
              <div>Status: {room.isAvailable ? 'Available' : 'Unavailable'}</div>
            </div>
          </li>
        }
    </div>
  );
}
