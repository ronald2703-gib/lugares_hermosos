import { useEffect, useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import InputAdornment from '@mui/material/InputAdornment';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LuggageIcon from '@mui/icons-material/Luggage';
import SearchIcon from '@mui/icons-material/Search';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import { api } from '../api.js';
import CategoryChips from '../components/CategoryChips.jsx';
import DestinoDetail from '../components/DestinoDetail.jsx';
import DestinoGrid from '../components/DestinoGrid.jsx';
import Footer from '../components/Footer.jsx';
import Navbar from '../components/Navbar.jsx';
import { HERO_IMAGE } from '../constants.js';
import { useAuth } from '../context/AuthContext.jsx';
import { destinosFallback } from '../data/destinosFallback.js';
import { homeFor } from '../utils/roles.js';

const pasos = [
  { icon: <TravelExploreIcon fontSize="large" />, titulo: 'Explora', texto: 'Recorre destinos por categoría y descubre paisajes que no sabías que existían.' },
  { icon: <FavoriteBorderIcon fontSize="large" />, titulo: 'Guarda tus favoritos', texto: 'Crea tu cuenta de cliente y reúne en un solo lugar los sitios que más te inspiran.' },
  { icon: <LuggageIcon fontSize="large" />, titulo: 'Planea tu viaje', texto: 'Consulta la mejor época para viajar y prepárate para tu próxima aventura.' },
];

export default function Landing() {
  const { user } = useAuth();
  const [destinos, setDestinos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);
  const [categoria, setCategoria] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let alive = true;
    api
      .destinos()
      .then((data) => alive && setDestinos(data))
      .catch(() => {
        if (!alive) return;
        setDestinos(destinosFallback); // la landing sigue viéndose bien sin backend
        setOffline(true);
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return destinos.filter(
      (d) =>
        (categoria === 'Todos' || d.categoria === categoria) &&
        (!q || `${d.nombre} ${d.pais} ${d.descripcion}`.toLowerCase().includes(q)),
    );
  }, [destinos, categoria, busqueda]);

  const stats = useMemo(() => {
    const paises = new Set(destinos.map((d) => d.pais)).size;
    const promedio = destinos.length
      ? destinos.reduce((acc, d) => acc + Number(d.calificacion), 0) / destinos.length
      : 0;
    return [
      { valor: destinos.length, etiqueta: 'Destinos' },
      { valor: paises, etiqueta: 'Países' },
      { valor: promedio ? promedio.toFixed(1) : '–', etiqueta: 'Calificación media' },
    ];
  }, [destinos]);

  const irADestinos = (e) => {
    e.preventDefault();
    document.getElementById('destinos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box>
      <Navbar />

      {/* Hero */}
      <Box
        component="header"
        sx={{
          position: 'relative',
          minHeight: { xs: 560, md: '88vh' },
          display: 'flex',
          alignItems: 'center',
          color: '#fff',
          backgroundColor: '#0B3B37',
          backgroundImage: `linear-gradient(180deg, rgba(6,32,30,0.55) 0%, rgba(6,32,30,0.25) 45%, rgba(6,32,30,0.8) 100%), url(${HERO_IMAGE})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          pb: { xs: 10, md: 14 },
          pt: 12,
        }}
      >
        <Container maxWidth="lg">
          <Stack spacing={3} sx={{ maxWidth: 720 }}>
            <Typography variant="overline" sx={{ letterSpacing: '0.2em', opacity: 0.9 }}>
              Inspiración para viajar
            </Typography>
            <Typography variant="h1" component="h1" sx={{ fontSize: { xs: '2.6rem', sm: '3.6rem', md: '4.4rem' }, lineHeight: 1.05 }}>
              Descubre los lugares más hermosos del mundo
            </Typography>
            <Typography sx={{ fontSize: { xs: '1rem', md: '1.2rem' }, opacity: 0.92, maxWidth: 560 }}>
              Playas de agua turquesa, montañas nevadas y ciudades llenas de historia. Encuentra tu próximo destino y guárdalo para soñar despierto.
            </Typography>

            <Box
              component="form"
              onSubmit={irADestinos}
              role="search"
              sx={{ display: 'flex', gap: 1.5, flexDirection: { xs: 'column', sm: 'row' }, maxWidth: 560 }}
            >
              <TextField
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="¿A dónde quieres ir?"
                hiddenLabel
                slotProps={{
                  htmlInput: { 'aria-label': 'Buscar destino' },
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                    sx: { borderRadius: 999, bgcolor: '#fff', color: 'text.primary' },
                  },
                }}
              />
              <Button type="submit" variant="contained" color="secondary" size="large" sx={{ px: 4, flexShrink: 0 }}>
                Explorar
              </Button>
            </Box>

            {!user && (
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                ¿Ya tienes cuenta?{' '}
                <Box component={RouterLink} to="/acceso" sx={{ color: '#fff', fontWeight: 700 }}>
                  Inicia sesión
                </Box>
              </Typography>
            )}
          </Stack>
        </Container>
      </Box>

      {/* Estadísticas */}
      <Container maxWidth="md" sx={{ mt: { xs: -6, md: -8 }, position: 'relative', zIndex: 1 }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 3.5 },
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            textAlign: 'center',
            boxShadow: '0 24px 60px rgba(8,47,44,0.18)',
          }}
        >
          {stats.map((s) => (
            <Box key={s.etiqueta}>
              <Typography variant="h4" component="p" color="primary">
                {s.valor}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {s.etiqueta}
              </Typography>
            </Box>
          ))}
        </Paper>
      </Container>

      {/* Destinos */}
      <Box component="section" id="destinos" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Stack spacing={1.5} alignItems="center" textAlign="center" sx={{ mb: 5 }}>
            <Typography variant="overline" color="secondary" sx={{ letterSpacing: '0.18em', fontWeight: 700 }}>
              Destinos
            </Typography>
            <Typography variant="h2" component="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' } }}>
              Lugares que te quitarán el aliento
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 560 }}>
              Una selección de rincones del planeta para inspirar tu próxima escapada.
            </Typography>
          </Stack>

          <Stack spacing={4}>
            <CategoryChips value={categoria} onChange={setCategoria} center />

            {offline && (
              <Alert severity="info" sx={{ borderRadius: 3 }}>
                Mostrando destinos de ejemplo: aún no hay conexión con el servidor.
              </Alert>
            )}

            <DestinoGrid
              destinos={filtrados}
              loading={loading}
              onOpen={setSelected}
              emptyAction={
                <Button
                  onClick={() => {
                    setBusqueda('');
                    setCategoria('Todos');
                  }}
                >
                  Limpiar filtros
                </Button>
              }
            />
          </Stack>
        </Container>
      </Box>

      {/* Cómo funciona */}
      <Box component="section" id="como-funciona" sx={{ py: { xs: 8, md: 10 }, bgcolor: '#fff' }}>
        <Container maxWidth="lg">
          <Stack spacing={1.5} alignItems="center" textAlign="center" sx={{ mb: 6 }}>
            <Typography variant="overline" color="secondary" sx={{ letterSpacing: '0.18em', fontWeight: 700 }}>
              Cómo funciona
            </Typography>
            <Typography variant="h2" component="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' } }}>
              Tres pasos para empezar
            </Typography>
          </Stack>
          <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
            {pasos.map((p, i) => (
              <Stack key={p.titulo} spacing={1.5} alignItems="center" textAlign="center">
                <Box
                  sx={{
                    width: 72,
                    height: 72,
                    borderRadius: '24px',
                    display: 'grid',
                    placeItems: 'center',
                    color: 'primary.main',
                    bgcolor: 'rgba(15,118,110,0.10)',
                  }}
                >
                  {p.icon}
                </Box>
                <Typography variant="h5" component="h3">
                  {i + 1}. {p.titulo}
                </Typography>
                <Typography color="text.secondary" sx={{ maxWidth: 320 }}>
                  {p.texto}
                </Typography>
              </Stack>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Llamado a la acción */}
      <Box component="section" sx={{ py: { xs: 8, md: 10 } }}>
        <Container maxWidth="md">
          <Paper
            elevation={0}
            sx={{
              p: { xs: 4, md: 7 },
              textAlign: 'center',
              color: '#fff',
              background: 'linear-gradient(135deg, #0F766E 0%, #0B4F4A 60%, #082F2C 100%)',
            }}
          >
            <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.9rem', md: '2.6rem' }, mb: 2 }}>
              Tu próximo viaje empieza aquí
            </Typography>
            <Typography sx={{ opacity: 0.9, mb: 4, maxWidth: 480, mx: 'auto' }}>
              Crea tu cuenta gratis y guarda los destinos que más te inspiran.
            </Typography>
            <Button
              component={RouterLink}
              to={user ? homeFor(user) : '/acceso'}
              variant="contained"
              color="secondary"
              size="large"
              sx={{ px: 5 }}
            >
              {user ? 'Ir a mi panel' : 'Crear cuenta o ingresar'}
            </Button>
          </Paper>
        </Container>
      </Box>

      <Footer />

      <DestinoDetail
        destino={selected}
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        actions={
          user ? (
            <Button component={RouterLink} to={homeFor(user)} variant="contained">
              Ir a mi panel
            </Button>
          ) : (
            <Button component={RouterLink} to="/acceso" variant="contained">
              Inicia sesión para guardarlo
            </Button>
          )
        }
      />
    </Box>
  );
}
