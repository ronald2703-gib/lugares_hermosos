import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TerrainIcon from '@mui/icons-material/Terrain';

export default function Brand({ to = '/', color = 'inherit', size = 'medium' }) {
  const small = size === 'small';
  return (
    <Box
      component={RouterLink}
      to={to}
      aria-label="Lugares Hermosos, ir al inicio"
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, color, textDecoration: 'none' }}
    >
      <Box
        sx={{
          width: small ? 32 : 38,
          height: small ? 32 : 38,
          borderRadius: '12px',
          display: 'grid',
          placeItems: 'center',
          color: '#fff',
          background: 'linear-gradient(135deg, #0F766E, #14B8A6)',
        }}
      >
        <TerrainIcon fontSize={small ? 'small' : 'medium'} />
      </Box>
      <Typography
        component="span"
        sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: small ? 18 : 22, letterSpacing: '-0.01em' }}
      >
        Lugares Hermosos
      </Typography>
    </Box>
  );
}
