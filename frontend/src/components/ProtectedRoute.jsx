import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { homeFor } from '../utils/roles.js';
import FullScreenLoader from './FullScreenLoader.jsx';

/** Solo deja pasar a usuarios con sesión y con el rol indicado. */
export default function ProtectedRoute({ rol, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <FullScreenLoader />;
  if (!user) return <Navigate to="/acceso" replace state={{ from: location.pathname }} />;
  if (user.rol !== rol) return <Navigate to={homeFor(user)} replace />;
  return children;
}
