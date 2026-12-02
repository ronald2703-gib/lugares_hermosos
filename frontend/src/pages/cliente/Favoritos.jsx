import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { api } from '../../api.js';
import DestinoDetail from '../../components/DestinoDetail.jsx';
import DestinoGrid from '../../components/DestinoGrid.jsx';

export default function Favoritos() {
  const [destinos, setDestinos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let alive = true;
    api
      .favoritos()
      .then((lista) => alive && setDestinos(lista))
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  const quitar = async (destino) => {
    const anterior = destinos;
    setDestinos((prev) => prev.filter((d) => d.id_destino !== destino.id_destino));
    setSelected(null);
    try {
      await api.quitarFavorito(destino.id_destino);
    } catch (err) {
      setDestinos(anterior);
      setError(err.message);
    }
  };

  // En esta vista todos son favoritos: el corazón siempre aparece lleno y al tocarlo se quita
  const favIds = new Set(destinos.map((d) => d.id_destino));

  return (
    <Stack spacing={4}>
      <Stack spacing={0.5}>
        <Typography variant="h4" component="h2">
          Tus lugares guardados
        </Typography>
        <Typography color="text.secondary">
          {loading ? 'Cargando…' : `${destinos.length} ${destinos.length === 1 ? 'destino guardado' : 'destinos guardados'}`}
        </Typography>
      </Stack>

      <DestinoGrid
        destinos={destinos}
        loading={loading}
        onOpen={setSelected}
        favIds={favIds}
        onToggleFavorito={quitar}
        emptyTitle="Aún no tienes favoritos"
        emptyText="Explora los destinos y guarda los que más te gusten."
        emptyAction={
          <Button component={RouterLink} to="/cliente" variant="contained">
            Explorar destinos
          </Button>
        }
      />

      <DestinoDetail
        destino={selected}
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        actions={
          selected && (
            <Button variant="outlined" color="error" onClick={() => quitar(selected)}>
              Quitar de favoritos
            </Button>
          )
        }
      />

      <Snackbar open={Boolean(error)} autoHideDuration={4000} onClose={() => setError('')}>
        <Alert severity="error" variant="filled" onClose={() => setError('')}>
          {error}
        </Alert>
      </Snackbar>
    </Stack>
  );
}
