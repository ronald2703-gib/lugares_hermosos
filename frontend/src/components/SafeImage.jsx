import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import LandscapeIcon from '@mui/icons-material/Landscape';

/** Imagen con carga diferida y un degradado de respaldo si la URL falla. */
export default function SafeImage({ src, alt, sx }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  if (!src || failed) {
    return (
      <Box
        role="img"
        aria-label={alt}
        sx={{
          display: 'grid',
          placeItems: 'center',
          width: '100%',
          height: '100%',
          color: 'rgba(255,255,255,0.9)',
          background: 'linear-gradient(135deg, #0F766E 0%, #14B8A6 55%, #F59E0B 100%)',
          ...sx,
        }}
      >
        <LandscapeIcon sx={{ fontSize: 56 }} />
      </Box>
    );
  }

  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', ...sx }}
    />
  );
}
