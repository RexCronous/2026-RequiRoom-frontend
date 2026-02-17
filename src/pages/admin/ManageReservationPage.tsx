import React, { useEffect, useState } from 'react';
import { apiFetch } from '../../services/api';

interface Reservation {
    id: number;
    roomId: number;
    userId: number;
    purpose: string;
    startTime: string;
    endTime: string;
    status: string;
    room?: { name: string };
}

interface Room {
    id: number;
    name: string;
    isAvailable: boolean;
}

export default function ManageReservationPage() {
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [roomId, setRoomId] = useState<number | null>(null);
    const [purpose, setPurpose] = useState('');
    const [date, setDate] = useState('');
    const [start, setStart] = useState('');
    const [end, setEnd] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        apiFetch('/api/reservations/', {
            headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
        })
            .then(r => r.json())
            .then(d => setReservations(d.data || []));
        apiFetch('/api/rooms/', {
            headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
        })
            .then(r => r.json())
            .then(d => setRooms(d.data || []));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            const startDateTime = new Date(`${date}T${start}`);
            const endDateTime = new Date(`${date}T${end}`);
            const res = await apiFetch('/api/reservations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + localStorage.getItem('token'),
                },
                body: JSON.stringify({
                    roomId,
                    purpose,
                    startTime: startDateTime.toISOString(),
                    endTime: endDateTime.toISOString(),
                }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Reservation failed');
            setSuccess('Reservation created successfully!');
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <div className='container'>
            <div className="form-box">
                <h2>Create Reservation</h2>
                <form onSubmit={handleSubmit}>
                    <table>
                        <thead>
                            <tr>
                                <th>Room</th>
                                <th>Date</th>
                                <th>Start Time</th>
                                <th>End Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <select value={roomId ?? ''} onChange={e => setRoomId(Number(e.target.value))} required>
                                        <option value="" disabled>Select a room</option>
                                        {rooms.filter(r => r.isAvailable).map(r => (
                                            <option key={r.id} value={r.id}>{r.name}</option>
                                        ))}
                                    </select>
                                </td>
                                <td><input type="date" value={date} onChange={e => setDate(e.target.value)} required /></td>
                                <td><input type="time" value={start} onChange={e => setStart(e.target.value)} required /></td>
                                <td><input type="time" value={end} onChange={e => setEnd(e.target.value)} required /></td>
                            </tr>
                            <tr>
                                <th>Purpose</th>
                            </tr>
                            <tr>
                                <td colSpan={4}>
                                    <input type="text" value={purpose} onChange={e => setPurpose(e.target.value)} required />
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    {error && <div style={{ color: 'red', margin: '8px 0' }}>{error}</div>}
                    {success && <div style={{ color: 'green', margin: '8px 0' }}>{success}</div>}
                    <button type="submit" style={{ marginTop: 16 }}>Reserve</button>
                </form>
            </div>
            <ul>
                {reservations.length === 0 && <h2 style={{ color: 'red', textAlign: 'center' }}>No reservations found.</h2>}
                {reservations.map(r => (
                    <li key={r.id}>
                        Room: {r.room?.name || r.roomId}, {r.startTime} - {r.endTime}, Status: {r.status}
                    </li>
                ))}
            </ul>
        </div>
    );
}
