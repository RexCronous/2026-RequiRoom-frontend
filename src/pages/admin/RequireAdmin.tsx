import { Navigate } from 'react-router-dom';

export default function RequireAdmin({ children }: any) {
  const userStr = localStorage.getItem('user');

  if (!userStr) return <Navigate to="/auth" />;

  const user = JSON.parse(userStr);

  if (user.role !== 1) return <Navigate to="/auth" />;

  return children;
}