import { useState } from 'react';
import { Link as RouterLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import PublicIcon from '@mui/icons-material/Public';
import { useAuth } from '../context/AuthContext.jsx';
import Brand from './Brand.jsx';

const DRAWER_WIDTH = 264;

/**
 * Estructura común de los paneles. `dark` cambia la barra lateral (se usa en el panel Admin)
 * y `items` define el menú: [{ to, label, icon, end }].
 */
export default function DashboardLayout({ items, badge, dark = false }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchor, setAnchor] = useState(null);

  const isActive = (item) => (item.end ? pathname === item.to : pathname.startsWith(item.to));
  const current = items.find(isActive);

  const handleLogout = () => {
    setAnchor(null);
    logout();
    navigate('/', { replace: true });
  };

  const sidebarBg = dark ? '#0B2B28' : '#FFFFFF';
  const sidebarFg = dark ? '#E6F4F1' : '#14211F';
  const sidebarLine = dark ? 'rgba(255,255,255,0.12)' : 'rgba(20,33,31,0.10)';

  const itemSx = {
    borderRadius: 2,
    mb: 0.5,
    color: 'inherit',
    '&.Mui-selected': {
      bgcolor: dark ? 'rgba(45,212,191,0.16)' : 'rgba(15,118,110,0.10)',
      color: dark ? '#5EEAD4' : '#0F766E',
    },
    '&.Mui-selected:hover': { bgcolor: dark ? 'rgba(45,212,191,0.22)' : 'rgba(15,118,110,0.16)' },
  };

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: sidebarBg, color: sidebarFg }}>
      <Toolbar sx={{ minHeight: 72 }}>
        <Brand size="small" color={dark ? '#fff' : '#0B4F4A'} />
      </Toolbar>

      <Chip
        label={badge}
        size="small"
        color={dark ? 'secondary' : 'primary'}
        sx={{ mx: 2.5, mb: 1.5, alignSelf: 'flex-start' }}
      />

      <List component="nav" aria-label="Menú del panel" sx={{ px: 1.5 }}>
        {items.map((item) => (
          <ListItemButton
            key={item.to}
            component={RouterLink}
            to={item.to}
            selected={isActive(item)}
            onClick={() => setMobileOpen(false)}
            sx={itemSx}
          >
            <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} slotProps={{ primary: { fontWeight: 600 } }} />
          </ListItemButton>
        ))}
      </List>

      <Box sx={{ flexGrow: 1 }} />
      <Divider sx={{ borderColor: sidebarLine }} />
      <List sx={{ p: 1.5 }}>
        <ListItemButton component={RouterLink} to="/" sx={{ ...itemSx, mb: 0 }}>
          <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
            <PublicIcon />
          </ListItemIcon>
          <ListItemText primary="Ver el sitio" />
        </ListItemButton>
        <ListItemButton onClick={handleLogout} sx={{ ...itemSx, mb: 0 }}>
          <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Cerrar sesión" />
        </ListItemButton>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          ml: { md: `${DRAWER_WIDTH}px` },
          bgcolor: 'rgba(247,245,240,0.85)',
          backdropFilter: 'blur(8px)',
          color: 'text.primary',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Toolbar sx={{ minHeight: 72 }}>
          <IconButton
            edge="start"
            aria-label="Abrir menú"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 1, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="h1" sx={{ flexGrow: 1 }}>
            {current?.label}
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mr: 1.5, display: { xs: 'none', sm: 'block' } }}>
            {user?.nombre_usuario}
          </Typography>
          <IconButton onClick={(e) => setAnchor(e.currentTarget)} aria-label="Abrir menú de la cuenta" aria-haspopup="menu">
            <Avatar sx={{ width: 38, height: 38, bgcolor: dark ? 'secondary.main' : 'primary.main', fontWeight: 700 }}>
              {user?.nombre_usuario?.[0]?.toUpperCase()}
            </Avatar>
          </IconButton>
          <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
            <Box sx={{ px: 2, py: 1 }}>
              <Typography fontWeight={700}>{user?.nombre_usuario}</Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.correo}
              </Typography>
            </Box>
            <Divider />
            <MenuItem onClick={handleLogout}>
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              Cerrar sesión
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: 'none', md: 'block' },
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', border: 0, borderRight: `1px solid ${sidebarLine}` },
        }}
      >
        {drawerContent}
      </Drawer>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', border: 0 },
        }}
      >
        {drawerContent}
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, minWidth: 0, p: { xs: 2, sm: 3, md: 4 } }}>
        <Toolbar sx={{ minHeight: 72 }} />
        <Outlet />
      </Box>
    </Box>
  );
}
