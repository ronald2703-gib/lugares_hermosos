import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { AUTH_IMAGE } from '../constants.js';
import Brand from './Brand.jsx';

/** Pantalla dividida: foto a la izquierda (solo escritorio) y el formulario a la derecha. */
export default function AuthLayout({ children }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1.05fr 1fr' },
        bgcolor: 'background.default',
      }}
    >
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: 6,
          color: '#fff',
          backgroundColor: '#0B3B37',
          backgroundImage: `linear-gradient(180deg, rgba(11,59,55,0.35) 0%, rgba(11,59,55,0.9) 100%), url(${AUTH_IMAGE})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Brand color="#fff" />
        <Stack spacing={2} sx={{ maxWidth: 460 }}>
          <Typography variant="h3" component="p">
            El mundo está lleno de lugares que te esperan.
          </Typography>
          <Typography sx={{ opacity: 0.85 }}>
            Guarda tus destinos favoritos y empieza a planear tu próxima aventura.
          </Typography>
        </Stack>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: { xs: 2, sm: 4 } }}>
        <Box sx={{ width: '100%', maxWidth: 460 }}>
          <Box sx={{ display: { xs: 'flex', md: 'none' }, justifyContent: 'center', mb: 3 }}>
            <Brand color="#0B4F4A" />
          </Box>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 4 },
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: '0 24px 60px rgba(15,118,110,0.10)',
            }}
          >
            {children}
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}
