import { useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import FavoriteIcon from '@mui/icons-material/Favorite';
import GroupIcon from '@mui/icons-material/Group';
import PlaceIcon from '@mui/icons-material/Place';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import { api } from '../../api.js';
import { useAuth } from '../../context/AuthContext.jsx';

function StatCard({ icon, valor, etiqueta, color, loading }) {
  return (
    <Paper elevation={0} sx={{ p: 3, border: '1px solid', borderColor: 'divider' }}>
      <Stack direction="row" spacing={2} alignItems="center">
        <Avatar variant="rounded" sx={{ width: 52, height: 52, bgcolor: `${color}1A`, color }}>
          {icon}
        </Avatar>
        <Box>
          {loading ? (
            <Skeleton width={60} height={40} />
          ) : (
            <Typography variant="h4" component="p" sx={{ lineHeight: 1.1 }}>
              {valor}
            </Typography>
          )}
          <Typography variant="body2" color="text.secondary">
            {etiqueta}
          </Typography>
        </Box>
      </Stack>
    </Paper>
  );
}

export default function Resumen() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    api
      .adminStats()
      .then((data) => alive && setStats(data))
      .catch((err) => alive && setError(err.message));
    return () => {
      alive = false;
    };
  }, []);

  const loading = !stats && !error;
  const t = stats?.totales;
  const maxFav = Math.max(1, ...(stats?.top_destinos.map((d) => d.favoritos) || [1]));

  return (
    <Stack spacing={4}>
      <Stack spacing={0.5}>
        <Typography variant="h4" component="h2">
          Panel de administración
        </Typography>
        <Typography color="text.secondary">Bienvenido, {user?.nombre_usuario}. Así va la plataforma hoy.</Typography>
      </Stack>

      {error && <Alert severity="error">{error}</Alert>}

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' } }}>
        <StatCard loading={loading} icon={<GroupIcon />} valor={t?.usuarios} etiqueta="Usuarios" color="#0F766E" />
        <StatCard loading={loading} icon={<VerifiedUserIcon />} valor={t?.admins} etiqueta="Administradores" color="#7C3AED" />
        <StatCard loading={loading} icon={<PlaceIcon />} valor={t?.destinos} etiqueta="Destinos" color="#E8590C" />
        <StatCard loading={loading} icon={<FavoriteIcon />} valor={t?.favoritos} etiqueta="Favoritos guardados" color="#DC2626" />
      </Box>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' } }}>
        <Paper elevation={0} sx={{ p: 3, border: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h6" component="h3" sx={{ mb: 2 }}>
            Destinos más guardados
          </Typography>
          {loading ? (
            <Skeleton variant="rounded" height={200} />
          ) : stats?.top_destinos.length ? (
            <Stack spacing={2.5}>
              {stats.top_destinos.map((d) => (
                <Stack key={d.id_destino} direction="row" spacing={2} alignItems="center">
                  <Avatar variant="rounded" src={d.imagen_url} alt={d.nombre} sx={{ width: 52, height: 52 }}>
                    <PlaceIcon />
                  </Avatar>
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Stack direction="row" justifyContent="space-between" spacing={1}>
                      <Typography fontWeight={600} noWrap>
                        {d.nombre}{' '}
                        <Typography component="span" variant="body2" color="text.secondary">
                          · {d.pais}
                        </Typography>
                      </Typography>
                      <Typography fontWeight={700}>{d.favoritos}</Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(d.favoritos / maxFav) * 100}
                      aria-label={`${d.favoritos} favoritos`}
                      sx={{ mt: 0.75, height: 8, borderRadius: 4 }}
                    />
                  </Box>
                </Stack>
              ))}
            </Stack>
          ) : (
            <Typography color="text.secondary">Todavía no hay destinos.</Typography>
          )}
        </Paper>

        <Paper elevation={0} sx={{ p: 3, border: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h6" component="h3" sx={{ mb: 2 }}>
            Destinos por categoría
          </Typography>
          {loading ? (
            <Skeleton variant="rounded" height={200} />
          ) : (
            <Stack spacing={1.5}>
              {stats?.por_categoria.map((c) => (
                <Stack key={c.categoria} direction="row" justifyContent="space-between" alignItems="center">
                  <Typography>{c.categoria}</Typography>
                  <Chip label={c.total} size="small" color="primary" variant="outlined" />
                </Stack>
              ))}
            </Stack>
          )}
        </Paper>
      </Box>
    </Stack>
  );
}
