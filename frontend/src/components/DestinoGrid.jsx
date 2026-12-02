import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import DestinoCard from './DestinoCard.jsx';

const gridSx = {
  display: 'grid',
  gap: 3,
  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
};

export default function DestinoGrid({
  destinos,
  loading = false,
  onOpen,
  favIds,
  onToggleFavorito,
  emptyTitle = 'No encontramos destinos',
  emptyText = 'Prueba con otra búsqueda o categoría.',
  emptyAction,
}) {
  if (loading) {
    return (
      <Box sx={gridSx} aria-busy="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} elevation={0} sx={{ border: '1px solid', borderColor: 'divider' }}>
            <Skeleton variant="rectangular" sx={{ aspectRatio: '4 / 3', height: 'auto' }} />
            <Box sx={{ p: 2 }}>
              <Skeleton width="60%" height={32} />
              <Skeleton width="40%" />
              <Skeleton />
              <Skeleton width="85%" />
            </Box>
          </Card>
        ))}
      </Box>
    );
  }

  if (!destinos.length) {
    return (
      <Stack alignItems="center" spacing={1.5} sx={{ py: 8, textAlign: 'center' }}>
        <SearchOffIcon sx={{ fontSize: 56, color: 'text.disabled' }} />
        <Typography variant="h6">{emptyTitle}</Typography>
        <Typography color="text.secondary">{emptyText}</Typography>
        {emptyAction}
      </Stack>
    );
  }

  return (
    <Box sx={gridSx}>
      {destinos.map((d) => (
        <DestinoCard
          key={d.id_destino}
          destino={d}
          onOpen={onOpen}
          favorito={favIds ? favIds.has(d.id_destino) : false}
          onToggleFavorito={onToggleFavorito}
        />
      ))}
    </Box>
  );
}
