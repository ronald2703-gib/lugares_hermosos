import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ExploreOffIcon from '@mui/icons-material/ExploreOff';

export default function NotFound() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 3 }}>
      <Stack alignItems="center" spacing={2} textAlign="center">
        <ExploreOffIcon sx={{ fontSize: 72, color: 'primary.main' }} />
        <Typography variant="h3" component="h1">
          Te perdiste en el camino
        </Typography>
        <Typography color="text.secondary">La página que buscas no existe o fue movida.</Typography>
        <Button component={RouterLink} to="/" variant="contained" size="large">
          Volver al inicio
        </Button>
      </Stack>
    </Box>
  );
}
