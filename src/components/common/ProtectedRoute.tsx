import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks';

export default function ProtectedRoute({ roles }: { roles?: string[] }) {
  const { isAuthenticated, user } = useAuth();
  const loc = useLocation();
  if (!isAuthenticated) return <Navigate to={`/login?next=${encodeURIComponent(loc.pathname)}`} replace />;
  if (roles && user && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return <Outlet />;
}
