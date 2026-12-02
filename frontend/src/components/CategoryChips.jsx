import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { CATEGORIAS } from '../constants.js';

export default function CategoryChips({ value, onChange, center = false }) {
  const options = ['Todos', ...CATEGORIAS];

  return (
    <Stack
      direction="row"
      spacing={1}
      role="group"
      aria-label="Filtrar por categoría"
      sx={{
        overflowX: 'auto',
        pb: 0.5,
        justifyContent: center ? { md: 'center' } : 'flex-start',
        '&::-webkit-scrollbar': { display: 'none' },
      }}
    >
      {options.map((c) => {
        const active = value === c;
        return (
          <Chip
            key={c}
            label={c}
            clickable
            color={active ? 'primary' : 'default'}
            variant={active ? 'filled' : 'outlined'}
            onClick={() => onChange(c)}
            aria-pressed={active}
            sx={{ px: 0.5, bgcolor: active ? undefined : '#fff' }}
          />
        );
      })}
    </Stack>
  );
}
