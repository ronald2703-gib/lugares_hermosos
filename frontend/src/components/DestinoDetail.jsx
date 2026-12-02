import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import EventIcon from '@mui/icons-material/Event';
import PlaceIcon from '@mui/icons-material/Place';
import SafeImage from './SafeImage.jsx';

/** Detalle de un destino. `actions` recibe los botones del pie (favorito, iniciar sesión, etc.). */
export default function DestinoDetail({ destino, open, onClose, actions }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  if (!destino) return null;
  const calificacion = Number(destino.calificacion);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={fullScreen}
      fullWidth
      maxWidth="md"
      aria-labelledby="destino-title"
    >
      <Box sx={{ position: 'relative', height: { xs: 260, sm: 360 }, bgcolor: 'grey.200', flexShrink: 0 }}>
        <SafeImage src={destino.imagen_url} alt={`${destino.nombre}, ${destino.pais}`} />
        <Box
          sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0) 40%)' }}
        />
        <IconButton
          onClick={onClose}
          aria-label="Cerrar"
          sx={{ position: 'absolute', top: 12, right: 12, bgcolor: 'rgba(255,255,255,0.92)', '&:hover': { bgcolor: '#fff' } }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent sx={{ pt: 3 }}>
        <Stack direction="row" spacing={1} sx={{ mb: 1.5, flexWrap: 'wrap', rowGap: 1 }}>
          <Chip label={destino.categoria} color="primary" size="small" />
          {destino.destacado && <Chip label="Destacado" color="secondary" size="small" />}
        </Stack>

        <Typography id="destino-title" variant="h4" component="h2">
          {destino.nombre}
        </Typography>

        <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: 'text.secondary', mt: 0.5 }}>
          <PlaceIcon fontSize="small" />
          <Typography>{destino.pais}</Typography>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center" sx={{ my: 2 }}>
          <Rating value={calificacion} precision={0.1} readOnly aria-label={`Calificación ${calificacion.toFixed(1)} de 5`} />
          <Typography fontWeight={600}>{calificacion.toFixed(1)}</Typography>
        </Stack>

        <Typography sx={{ lineHeight: 1.75 }}>{destino.descripcion}</Typography>

        {destino.mejor_epoca && (
          <Stack
            direction="row"
            spacing={1.5}
            alignItems="center"
            sx={{ mt: 3, p: 2, borderRadius: 3, bgcolor: 'rgba(15,118,110,0.08)' }}
          >
            <EventIcon color="primary" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                Mejor época para viajar
              </Typography>
              <Typography fontWeight={600}>{destino.mejor_epoca}</Typography>
            </Box>
          </Stack>
        )}
      </DialogContent>

      {actions && <DialogActions sx={{ px: 3, pb: 3, pt: 0, flexWrap: 'wrap', gap: 1 }}>{actions}</DialogActions>}
    </Dialog>
  );
}
