import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import PlaceIcon from '@mui/icons-material/Place';
import SafeImage from './SafeImage.jsx';

export default function DestinoCard({ destino, onOpen, favorito = false, onToggleFavorito }) {
  const calificacion = Number(destino.calificacion);

  return (
    <Card
      elevation={0}
      sx={{
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        border: '1px solid',
        borderColor: 'divider',
        transition: 'transform .25s ease, box-shadow .25s ease',
        '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 18px 40px rgba(15,118,110,0.18)' },
        '&:hover img': { transform: 'scale(1.06)' },
      }}
    >
      <CardActionArea
        onClick={() => onOpen?.(destino)}
        sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <Box sx={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', bgcolor: 'grey.200' }}>
          <SafeImage src={destino.imagen_url} alt={`${destino.nombre}, ${destino.pais}`} sx={{ transition: 'transform .6s ease' }} />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.65) 100%)',
              pointerEvents: 'none',
            }}
          />
          <Chip
            label={destino.categoria}
            size="small"
            sx={{ position: 'absolute', top: 12, left: 12, bgcolor: 'rgba(255,255,255,0.92)' }}
          />
          <Stack
            direction="row"
            spacing={0.5}
            alignItems="center"
            sx={{ position: 'absolute', left: 14, bottom: 12, color: '#fff' }}
          >
            <PlaceIcon fontSize="small" />
            <Typography variant="body2" fontWeight={600}>
              {destino.pais}
            </Typography>
          </Stack>
        </Box>

        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="h3" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700 }}>
            {destino.nombre}
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ my: 0.5 }}>
            <Rating value={calificacion} precision={0.1} readOnly size="small" aria-label={`Calificación ${calificacion.toFixed(1)} de 5`} />
            <Typography variant="caption" color="text.secondary">
              {calificacion.toFixed(1)}
            </Typography>
          </Stack>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
          >
            {destino.descripcion}
          </Typography>
        </CardContent>
      </CardActionArea>

      {onToggleFavorito && (
        <Tooltip title={favorito ? 'Quitar de favoritos' : 'Guardar en favoritos'}>
          <IconButton
            aria-label={favorito ? `Quitar ${destino.nombre} de favoritos` : `Guardar ${destino.nombre} en favoritos`}
            aria-pressed={favorito}
            onClick={() => onToggleFavorito(destino)}
            sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'rgba(255,255,255,0.92)', '&:hover': { bgcolor: '#fff' } }}
          >
            {favorito ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
          </IconButton>
        </Tooltip>
      )}
    </Card>
  );
}
