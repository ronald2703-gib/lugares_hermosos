import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ExploreIcon from '@mui/icons-material/Explore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import GroupIcon from '@mui/icons-material/Group';
import PersonIcon from '@mui/icons-material/Person';
import PlaceIcon from '@mui/icons-material/Place';
import DashboardLayout from './components/DashboardLayout.jsx';
import FullScreenLoader from './components/FullScreenLoader.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { ROLES } from './constants.js';
import Auth from './pages/Auth.jsx';
import Landing from './pages/Landing.jsx';
import NotFound from './pages/NotFound.jsx';
import ResetPassword from './pages/ResetPassword.jsx';

// Los paneles se cargan solo cuando se necesitan (code splitting)
const Explorar = lazy(() => import('./pages/cliente/Explorar.jsx'));
const Favoritos = lazy(() => import('./pages/cliente/Favoritos.jsx'));
const Perfil = lazy(() => import('./pages/cliente/Perfil.jsx'));
const Resumen = lazy(() => import('./pages/admin/Resumen.jsx'));
const Destinos = lazy(() => import('./pages/admin/Destinos.jsx'));
const Usuarios = lazy(() => import('./pages/admin/Usuarios.jsx'));

const clienteItems = [
  { to: '/cliente', label: 'Explorar', icon: <ExploreIcon />, end: true },
  { to: '/cliente/favoritos', label: 'Mis favoritos', icon: <FavoriteIcon /> },
  { to: '/cliente/perfil', label: 'Mi perfil', icon: <PersonIcon /> },
];

const adminItems = [
  { to: '/admin', label: 'Resumen', icon: <DashboardIcon />, end: true },
  { to: '/admin/destinos', label: 'Destinos', icon: <PlaceIcon /> },
  { to: '/admin/usuarios', label: 'Usuarios', icon: <GroupIcon /> },
];

export default function App() {
  return (
    <Suspense fallback={<FullScreenLoader />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/acceso" element={<Auth />} />
        <Route path="/restablecer" element={<ResetPassword />} />

        <Route
          path="/cliente"
          element={
            <ProtectedRoute rol={ROLES.CLIENTE}>
              <DashboardLayout items={clienteItems} badge="Cliente" />
            </ProtectedRoute>
          }
        >
          <Route index element={<Explorar />} />
          <Route path="favoritos" element={<Favoritos />} />
          <Route path="perfil" element={<Perfil />} />
        </Route>

        <Route
          path="/admin"
          element={
            <ProtectedRoute rol={ROLES.ADMIN}>
              <DashboardLayout items={adminItems} badge="Administrador" dark />
            </ProtectedRoute>
          }
        >
          <Route index element={<Resumen />} />
          <Route path="destinos" element={<Destinos />} />
          <Route path="usuarios" element={<Usuarios />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
