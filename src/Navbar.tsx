import { useNavigate } from 'react-router-dom';
import './assets/nav.css'

export default function Navbar() {
    const navigate = useNavigate();
    return (
        <nav>
            <a className="logo" href="/">
                <img src="/logo.png" alt="RequiRoom Logo" className="logo-image" />
                <h2>RequiRoom</h2>
            </a>
            <div className="nav-links">
                <button onClick={() => navigate('/rooms')}>Rooms</button>
                <button onClick={() => navigate('/reservations')}>Reservations</button>
                {localStorage.getItem('token') ? (
                    <div className='dashboard-btn' onClick={() => navigate('/dashboard')}>Dashboard
                        <ul className="dropdown">
                            <li className='dropdown-content'>
                                <button onClick={() => navigate('/profile')}>Profile</button>
                            </li>
                            <li className='dropdown-content'>
                                <button onClick={() => navigate('/settings')}>Settings</button>
                            </li>
                            <li className='dropdown-content'>
                                <button onClick={() => {
                                    localStorage.removeItem('token');
                                    localStorage.removeItem('user');
                                    window.location.href = '/';
                                }}>Logout</button></li>
                        </ul>
                    </div>
                ) : (
                    <button onClick={() => navigate('/auth')}>Login</button>
                )}
            </div>
        </nav>
    );
}