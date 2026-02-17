import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import RoomsPage from './pages/RoomsPage';
import ReservationPage from './pages/ReservationPage';
import Navbar from './Navbar';
import RequireAdmin from './pages/admin/RequireAdmin';
import AdminReservationPage from './pages/admin/ManageReservationPage';
import AdminUserPage from './pages/admin/ManageUserPage';
import AdminRoomPage from './pages/admin/ManageRoomPage';
import RoomPage from './pages/RoomPage';

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/rooms" element={
          <RequireAdmin>
            <AdminRoomPage />
          </RequireAdmin>
        } />
        <Route path="/dashboard/reservations" element={
          <RequireAdmin>
            <AdminReservationPage />
          </RequireAdmin>
        } />
        <Route path="/dashboard/users" element={
          <RequireAdmin>
            <AdminUserPage />
          </RequireAdmin>
        } />
        <Route path="/rooms" element={<RoomsPage />} />
        <Route path="/room/:id" element={<RoomPage />} />
        <Route path="/reservations" element={<ReservationPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
