import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Welcome to SPRK Room Reservation System</h1>
      <p>Reserve rooms easily, manage your bookings, and streamline approvals with SPRK.</p>
      <div style={{ margin: '2rem 0' }}>
        <button onClick={() => navigate('/auth')} style={{ marginRight: 16 }}>Login</button>
        <button onClick={() => navigate('/auth')}>Sign Up</button>
      </div>
      <section style={{ marginTop: '3rem' }}>
        <h2>Features</h2>
        <ul style={{ display: 'inline-block', textAlign: 'left' }}>
          <li>Room search and reservation</li>
          <li>Admin approval workflow</li>
          <li>Reservation status tracking</li>
          <li>User-friendly dashboard</li>
        </ul>
      </section>
    </div>
  );
}
