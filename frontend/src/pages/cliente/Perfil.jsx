import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useAuth } from '../../context/AuthContext.jsx';
import { v } from '../../utils/validators.js';

export default function Perfil() {
  const { user, updateProfile } = useAuth();
  const [nombre, setNombre] = useState(user?.nombre_usuario || '');
  const [touched, setTouched] = useState(false);
  const [alert, setAlert] = useState(null);
  const [saving, setSaving] = useState(false);

  const error = v.nombre(nombre);
  const unchanged = nombre.trim() === user?.nombre_usuario;
  const miembroDesde = user?.creado_en
    ? new Date(user.creado_en).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })
    : '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);
    setAlert(null);
    if (error) return;

    setSaving(true);
    try {
      await updateProfile(nombre.trim());
      setAlert({ severity: 'success', message: 'Perfil actualizado' });
    } catch (err) {
      setAlert({ severity: 'error', message: err.errors?.nombre_usuario || err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Paper elevation={0} sx={{ p: { xs: 3, sm: 4 }, maxWidth: 560, border: '1px solid', borderColor: 'divider' }}>
      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
        <Avatar sx={{ width: 64, height: 64, bgcolor: 'primary.main', fontSize: 28, fontWeight: 700 }}>
          {user?.nombre_usuario?.[0]?.toUpperCase()}
        </Avatar>
        <Box>
          <Typography variant="h5" component="h2">
            {user?.nombre_usuario}
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
            <Chip label={user?.rol} size="small" color="primary" />
            {miembroDesde && (
              <Typography variant="caption" color="text.secondary">
                Miembro desde {miembroDesde}
              </Typography>
            )}
          </Stack>
        </Box>
      </Stack>

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack spacing={0.5}>
          <TextField
            label="Nombre completo"
            value={nombre}
            autoComplete="name"
            onChange={(e) => setNombre(e.target.value)}
            onBlur={() => setTouched(true)}
            error={touched && Boolean(error)}
            helperText={(touched && error) || ' '}
          />
          <TextField
            label="Correo electrónico"
            value={user?.correo || ''}
            disabled
            helperText="El correo no se puede cambiar"
          />
        </Stack>

        {alert && (
          <Alert severity={alert.severity} sx={{ mt: 2, borderRadius: 3 }} role="alert">
            {alert.message}
          </Alert>
        )}

        <Button type="submit" variant="contained" disabled={saving || unchanged} sx={{ mt: 3, minWidth: 160 }}>
          {saving ? <CircularProgress size={22} color="inherit" aria-label="Guardando" /> : 'Guardar cambios'}
        </Button>
      </Box>
    </Paper>
  );
}
