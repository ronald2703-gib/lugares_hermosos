import { useCallback, useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import PlaceIcon from '@mui/icons-material/Place';
import StarIcon from '@mui/icons-material/Star';
import { api } from '../../api.js';
import ConfirmDialog from '../../components/ConfirmDialog.jsx';
import DestinoFormDialog from './DestinoFormDialog.jsx';

export default function Destinos() {
  const [destinos, setDestinos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [form, setForm] = useState({ open: false, destino: null });
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    try {
      setDestinos(await api.destinos());
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (payload) => {
    if (form.destino) {
      await api.actualizarDestino(form.destino.id_destino, payload);
      setToast('Destino actualizado');
    } else {
      await api.crearDestino(payload);
      setToast('Destino creado');
    }
    setForm({ open: false, destino: null });
    await load();
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.eliminarDestino(toDelete.id_destino);
      setToast(`"${toDelete.nombre}" eliminado`);
      setToDelete(null);
      await load();
    } catch (err) {
      setError(err.message);
      setToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2}>
        <Box>
          <Typography variant="h4" component="h2">
            Destinos
          </Typography>
          <Typography color="text.secondary">Crea, edita o elimina los lugares que ven tus clientes.</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setForm({ open: true, destino: null })}>
          Nuevo destino
        </Button>
      </Stack>

      {error && <Alert severity="error">{error}</Alert>}

      <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
        <TableContainer>
          <Table aria-label="Lista de destinos">
            <TableHead>
              <TableRow>
                <TableCell>Destino</TableCell>
                <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Categoría</TableCell>
                <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Calificación</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell colSpan={4}>
                        <Skeleton height={44} />
                      </TableCell>
                    </TableRow>
                  ))
                : destinos.map((d) => (
                    <TableRow key={d.id_destino} hover>
                      <TableCell>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar variant="rounded" src={d.imagen_url} alt={d.nombre} sx={{ width: 56, height: 56 }}>
                            <PlaceIcon />
                          </Avatar>
                          <Box sx={{ minWidth: 0 }}>
                            <Typography fontWeight={600} noWrap>
                              {d.nombre}
                              {d.destacado && (
                                <Chip label="Destacado" size="small" color="secondary" sx={{ ml: 1, height: 20 }} />
                              )}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {d.pais}
                            </Typography>
                          </Box>
                        </Stack>
                      </TableCell>
                      <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                        <Chip label={d.categoria} size="small" variant="outlined" />
                      </TableCell>
                      <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>
                        <Stack direction="row" spacing={0.5} alignItems="center">
                          <StarIcon sx={{ fontSize: 18, color: '#F59E0B' }} />
                          <span>{Number(d.calificacion).toFixed(1)}</span>
                        </Stack>
                      </TableCell>
                      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                        <Tooltip title="Editar">
                          <IconButton aria-label={`Editar ${d.nombre}`} onClick={() => setForm({ open: true, destino: d })}>
                            <EditOutlinedIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Eliminar">
                          <IconButton aria-label={`Eliminar ${d.nombre}`} color="error" onClick={() => setToDelete(d)}>
                            <DeleteOutlineIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
              {!loading && !destinos.length && (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                    Aún no hay destinos. Crea el primero con el botón "Nuevo destino".
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <DestinoFormDialog
        open={form.open}
        destino={form.destino}
        onClose={() => setForm({ open: false, destino: null })}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="¿Eliminar destino?"
        message={`Se eliminará "${toDelete?.nombre}" y también de los favoritos de los clientes. Esta acción no se puede deshacer.`}
        loading={deleting}
        onConfirm={handleDelete}
        onClose={() => setToDelete(null)}
      />

      <Snackbar open={Boolean(toast)} autoHideDuration={3500} onClose={() => setToast('')}>
        <Alert severity="success" variant="filled" onClose={() => setToast('')}>
          {toast}
        </Alert>
      </Snackbar>
    </Stack>
  );
}
