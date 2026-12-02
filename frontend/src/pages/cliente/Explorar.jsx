import { useEffect, useMemo, useState } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import SearchIcon from '@mui/icons-material/Search';
import { api } from '../../api.js';
import CategoryChips from '../../components/CategoryChips.jsx';
import DestinoDetail from '../../components/DestinoDetail.jsx';
import DestinoGrid from '../../components/DestinoGrid.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useFavoritos } from '../../hooks/useFavoritos.js';

export default function Explorar() {
  const { user } = useAuth();
  const { favIds, replace, toggle, error, clearError } = useFavoritos();
  const [destinos, setDestinos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [categoria, setCategoria] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let alive = true;
    Promise.all([api.destinos(), api.favoritos()])
      .then(([lista, favs]) => {
        if (!alive) return;
        setDestinos(lista);
        replace(favs.map((f) => f.id_destino));
      })
      .catch((err) => alive && setLoadError(err.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [replace]);

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return destinos.filter(
      (d) =>
        (categoria === 'Todos' || d.categoria === categoria) &&
        (!q || `${d.nombre} ${d.pais} ${d.descripcion}`.toLowerCase().includes(q)),
    );
  }, [destinos, categoria, busqueda]);

  const nombre = user?.nombre_usuario?.split(' ')[0];
  const selectedFav = selected ? favIds.has(selected.id_destino) : false;

  return (
    <Stack spacing={4}>
      <Stack spacing={0.5}>
        <Typography variant="h4" component="h2">
          Hola, {nombre}
        </Typography>
        <Typography color="text.secondary">
          Explora destinos y toca el corazón para guardarlos en tus favoritos.
        </Typography>
      </Stack>

      <Stack spacing={2}>
        <TextField
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Busca por nombre, país o descripción"
          slotProps={{
            htmlInput: { 'aria-label': 'Buscar destino' },
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
              sx: { borderRadius: 999 },
            },
          }}
          sx={{ maxWidth: 520 }}
        />
        <CategoryChips value={categoria} onChange={setCategoria} />
      </Stack>

      {loadError && <Alert severity="error">{loadError}</Alert>}

      <DestinoGrid
        destinos={filtrados}
        loading={loading}
        onOpen={setSelected}
        favIds={favIds}
        onToggleFavorito={toggle}
        emptyAction={
          <Button
            onClick={() => {
              setBusqueda('');
              setCategoria('Todos');
            }}
          >
            Limpiar filtros
          </Button>
        }
      />

      <DestinoDetail
        destino={selected}
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        actions={
          selected && (
            <Button
              variant={selectedFav ? 'outlined' : 'contained'}
              color={selectedFav ? 'error' : 'primary'}
              startIcon={selectedFav ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              onClick={() => toggle(selected)}
            >
              {selectedFav ? 'Quitar de favoritos' : 'Guardar en favoritos'}
            </Button>
          )
        }
      />

      <Snackbar open={Boolean(error)} autoHideDuration={4000} onClose={clearError}>
        <Alert severity="error" onClose={clearError} variant="filled">
          {error}
        </Alert>
      </Snackbar>
    </Stack>
  );
}
