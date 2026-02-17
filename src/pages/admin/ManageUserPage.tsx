import { useEffect, useState } from 'react';
import { apiFetch } from '../../services/api';

interface User {
  id: number;
  fullName: string;
  email: string;
  role: number;
}

export default function ManageUserPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
 

  useEffect(() => {
    (async () => {
      apiFetch('/api/user', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      })
        .then(r => {
          if (r.status === 401 || r.status === 403) {
            return null;
          }
          return r.json();
        })
        .then(d => {
          if (d) setUsers(d.data || []);
        });

    })();
  }, []);

  const filtered = users.filter(u =>
    u.fullName.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className='container'>
      <div className="dashboard-box">
        <h2>Available Users</h2>
        <form action={search ? `?search=${encodeURIComponent(search)}` : ''}>
          <input
            placeholder="Search users..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ marginBottom: 16, width: '100%', padding: 8 }}
          />
        </form>
      </div>
      <div className="form-box">
        <h2 style={{ color: `var(--color-accent)` }}>Create New User</h2>
        <p style={{ color: 'red' }}>User creation is currently disabled.</p>
      </div>
      <ul>
        {filtered.length === 0 && <h2 style={{ color: 'red', textAlign: 'center' }}>No users found.</h2>}
        {filtered.map(user => (
          <li key={user.id} className='list-box'>
            <div className="list-items">
              <h3>{user.fullName}</h3>
              <div>{user.email}</div>
              <div>Role: {user.role === 1 ? 'Admin' : 'User'}</div>
            </div>
            <div className="list-actions">
              <button onClick={() => {
                if (window.confirm('Are you sure you want to delete this user?')) {
                  apiFetch(`/api/user/${user.id}`, {
                    method: 'DELETE',
                    headers: { Authorization: `Bearer ${localStorage.getItem('token') || ''}` },
                  })
                    .then(r => r.json())
                    .then(d => {
                      if (d.success) {
                        setUsers(prev => prev.filter(u => u.id !== user.id));
                      } else {
                        alert(d.message || 'Failed to delete user');
                      }
                    });
                }
               }}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
