import { useState } from 'react';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { api } from '../api.js';
import AuthLayout from '../components/AuthLayout.jsx';
import PasswordField from '../components/PasswordField.jsx';
import { v } from '../utils/validators.js';

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get('token') || '';

  const [password, setPassword] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [touched, setTouched] = useState({});
  const [alert, setAlert] = useState(null);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const errors = {
    password: v.passwordNueva(password),
    confirmar: v.confirmar(password, confirmar),
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    setTouched({ password: true, confirmar: true });
    if (errors.password || errors.confirmar) return;

    setSubmitting(true);
    try {
      const res = await api.reset(token, password);
      setAlert({ severity: 'success', message: res.message });
      setDone(true);
    } catch (err) {
      setAlert({ severity: 'error', message: err.errors?.password || err.errors?.token || err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <Stack spacing={0.5} sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1">
          Nueva contraseña
        </Typography>
        <Typography color="text.secondary">Elige una contraseña segura para tu cuenta.</Typography>
      </Stack>

      {!token ? (
        <Stack spacing={2}>
          <Alert severity="error" sx={{ borderRadius: 3 }}>
            El enlace no es válido. Solicita uno nuevo desde la pantalla de acceso.
          </Alert>
          <Button component={RouterLink} to="/acceso" variant="contained">
            Ir a iniciar sesión
          </Button>
        </Stack>
      ) : (
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={0.5}>
            <PasswordField
              label="Nueva contraseña"
              value={password}
              autoComplete="new-password"
              disabled={done}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, password: true }))}
              error={Boolean(touched.password && errors.password)}
              helperText={(touched.password && errors.password) || 'Mínimo 8 caracteres, con letras y números'}
            />
            <PasswordField
              label="Repite la contraseña"
              value={confirmar}
              autoComplete="new-password"
              disabled={done}
              onChange={(e) => setConfirmar(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, confirmar: true }))}
              error={Boolean(touched.confirmar && errors.confirmar)}
              helperText={(touched.confirmar && errors.confirmar) || ' '}
            />
          </Stack>

          {alert && (
            <Alert severity={alert.severity} sx={{ mb: 2, borderRadius: 3 }} role="alert">
              {alert.message}
            </Alert>
          )}

          {done ? (
            <Button component={RouterLink} to="/acceso" variant="contained" size="large" fullWidth sx={{ py: 1.4 }}>
              Iniciar sesión
            </Button>
          ) : (
            <Button type="submit" variant="contained" size="large" fullWidth disabled={submitting} sx={{ py: 1.4 }}>
              {submitting ? <CircularProgress size={24} color="inherit" aria-label="Guardando" /> : 'Guardar contraseña'}
            </Button>
          )}
        </Box>
      )}
    </AuthLayout>
  );
}
