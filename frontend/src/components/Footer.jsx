import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Brand from './Brand.jsx';

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: '#0B2B28', color: 'rgba(255,255,255,0.8)', py: 5 }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={2}
        >
          <Brand color="#fff" />
          <Typography variant="body2">
            © {new Date().getFullYear()} Lugares Hermosos. Fotografías de{' '}
            <Box component="a" href="https://unsplash.com" target="_blank" rel="noopener noreferrer" sx={{ color: 'inherit' }}>
              Unsplash
            </Box>
            .
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
