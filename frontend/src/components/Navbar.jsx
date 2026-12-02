import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import MenuIcon from '@mui/icons-material/Menu';
import { useAuth } from '../context/AuthContext.jsx';
import { homeFor } from '../utils/roles.js';
import Brand from './Brand.jsx';

const links = [
  { label: 'Destinos', href: '#destinos' },
  { label: 'Cómo funciona', href: '#como-funciona' },
];

export default function Navbar() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 40 });

  const cta = user
    ? { label: 'Mi panel', to: homeFor(user) }
    : { label: 'Ingresar', to: '/acceso' };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: scrolled ? 'rgba(255,255,255,0.92)' : 'transparent',
          color: scrolled ? 'text.primary' : '#fff',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
          borderBottom: '1px solid',
          borderColor: scrolled ? 'divider' : 'transparent',
          transition: 'background-color .3s ease, color .3s ease, border-color .3s ease',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: 72 }}>
            <Brand color={scrolled ? '#0B4F4A' : '#fff'} />
            <Box sx={{ flexGrow: 1 }} />

            <Stack direction="row" spacing={1} alignItems="center" sx={{ display: { xs: 'none', md: 'flex' } }}>
              {links.map((l) => (
                <Button key={l.href} href={l.href} color="inherit">
                  {l.label}
                </Button>
              ))}
              <Button
                component={RouterLink}
                to={cta.to}
                variant={scrolled ? 'contained' : 'outlined'}
                color={scrolled ? 'primary' : 'inherit'}
                sx={{ ml: 1, ...(scrolled ? {} : { borderColor: 'rgba(255,255,255,0.7)' }) }}
              >
                {cta.label}
              </Button>
            </Stack>

            <IconButton
              color="inherit"
              edge="end"
              aria-label="Abrir menú"
              onClick={() => setOpen(true)}
              sx={{ display: { xs: 'inline-flex', md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260, pt: 2 }} role="navigation">
          <Box sx={{ px: 2, pb: 2 }}>
            <Brand size="small" color="#0B4F4A" />
          </Box>
          <Divider />
          <List>
            {links.map((l) => (
              <ListItemButton key={l.href} component="a" href={l.href} onClick={() => setOpen(false)}>
                <ListItemText primary={l.label} />
              </ListItemButton>
            ))}
          </List>
          <Box sx={{ p: 2 }}>
            <Button component={RouterLink} to={cta.to} variant="contained" fullWidth onClick={() => setOpen(false)}>
              {cta.label}
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
