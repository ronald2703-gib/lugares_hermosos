import { useCallback, useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Select from '@mui/material/Select';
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
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { api } from '../../api.js';
import ConfirmDialog from '../../components/ConfirmDialog.jsx';
import { ROLES } from '../../constants.js';
import { useAuth } from '../../context/AuthContext.jsx';

export default function Usuarios() {
  const { user: me } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    try {
      setUsuarios(await api.adminUsuarios());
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

  const cambiarRol = async (usuario, rol) => {
    try {
      await api.adminCambiarRol(usuario.id_usuario, rol);
      setUsuarios((prev) => prev.map((u) => (u.id_usuario === usuario.id_usuario ? { ...u, rol } : u)));
      setToast(`${usuario.nombre_usuario} ahora es ${rol === ROLES.ADMIN ? 'administrador' : 'cliente'}`);
    } catch (err) {
      setError(err.message);
    }
  };

  const eliminar = async () => {
    setDeleting(true);
    try {
      await api.adminEliminarUsuario(toDelete.id_usuario);
      setUsuarios((prev) => prev.filter((u) => u.id_usuario !== toDelete.id_usuario));
      setToast('Usuario eliminado');
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" component="h2">
          Usuarios
        </Typography>
        <Typography color="text.secondary">Cambia el rol de una cuenta o elimínala.</Typography>
      </Box>

      {error && (
        <Alert severity="error" onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
        <TableContainer>
          <Table aria-label="Lista de usuarios">
            <TableHead>
              <TableRow>
                <TableCell>Usuario</TableCell>
                <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Registro</TableCell>
                <TableCell>Rol</TableCell>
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
                : usuarios.map((u) => {
                    const isMe = u.id_usuario === me?.id_usuario;
                    return (
                      <TableRow key={u.id_usuario} hover>
                        <TableCell>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ bgcolor: u.rol === ROLES.ADMIN ? 'secondary.main' : 'primary.main', fontWeight: 700 }}>
                              {u.nombre_usuario[0]?.toUpperCase()}
                            </Avatar>
                            <Box sx={{ minWidth: 0 }}>
                              <Typography fontWeight={600} noWrap>
                                {u.nombre_usuario}
                                {isMe && <Chip label="Tú" size="small" sx={{ ml: 1, height: 20 }} />}
                              </Typography>
                              <Typography variant="body2" color="text.secondary" noWrap>
                                {u.correo}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                          {new Date(u.creado_en).toLocaleDateString('es-CO')}
                        </TableCell>
                        <TableCell>
                          <Select
                            size="small"
                            value={u.rol}
                            disabled={isMe}
                            onChange={(e) => cambiarRol(u, e.target.value)}
                            inputProps={{ 'aria-label': `Rol de ${u.nombre_usuario}` }}
                            sx={{ minWidth: 130, borderRadius: 999 }}
                          >
                            <MenuItem value={ROLES.CLIENTE}>Cliente</MenuItem>
                            <MenuItem value={ROLES.ADMIN}>Admin</MenuItem>
                          </Select>
                        </TableCell>
                        <TableCell align="right">
                          <Tooltip title={isMe ? 'No puedes eliminar tu propia cuenta' : 'Eliminar'}>
                            <span>
                              <IconButton
                                aria-label={`Eliminar a ${u.nombre_usuario}`}
                                color="error"
                                disabled={isMe}
                                onClick={() => setToDelete(u)}
                              >
                                <DeleteOutlineIcon />
                              </IconButton>
                            </span>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    );
                  })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="¿Eliminar usuario?"
        message={`Se eliminará la cuenta de ${toDelete?.nombre_usuario} (${toDelete?.correo}) junto con sus favoritos. Esta acción no se puede deshacer.`}
        loading={deleting}
        onConfirm={eliminar}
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
