import { useMemo, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonIcon from '@mui/icons-material/Person';
import { api } from '../api.js';
import AuthLayout from '../components/AuthLayout.jsx';
import FullScreenLoader from '../components/FullScreenLoader.jsx';
import PasswordField from '../components/PasswordField.jsx';
import { ROLES } from '../constants.js';
import { useAuth } from '../context/AuthContext.jsx';
import { homeFor } from '../utils/roles.js';
import { v } from '../utils/validators.js';

const EMPTY = { nombre: '', correo: '', password: '', confirmar: '', codigo: '' };

// Campos que el backend devuelve con otro nombre
const SERVER_FIELD = { nombre_usuario: 'nombre', codigo_admin: 'codigo' };

const TITLES = {
  login: { title: 'Bienvenido de vuelta', subtitle: 'Elige tu rol e inicia sesión para continuar.' },
  register: { title: 'Crea tu cuenta', subtitle: 'Empieza a guardar tus destinos favoritos.' },
  forgot: { title: 'Recupera tu acceso', subtitle: 'Te enviaremos un enlace para crear una nueva contraseña.' },
};

export default function Auth() {
  const { user, loading, login, register } = useAuth();
  const location = useLocation();

  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
  const [rol, setRol] = useState(ROLES.CLIENTE);
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [serverErrors, setServerErrors] = useState({});
  const [alert, setAlert] = useState(null); // { severity, message }
  const [devLink, setDevLink] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const errors = useMemo(() => {
    const e = { correo: v.correo(values.correo) };
    if (mode === 'login') e.password = v.requerido(values.password, 'Ingresa tu contraseña');
    if (mode === 'register') {
      e.nombre = v.nombre(values.nombre);
      e.password = v.passwordNueva(values.password);
      e.confirmar = v.confirmar(values.password, values.confirmar);
      if (rol === ROLES.ADMIN) e.codigo = v.requerido(values.codigo, 'Ingresa el código de administrador');
    }
    return e;
  }, [mode, rol, values]);

  if (loading) return <FullScreenLoader />;
  if (user) {
    const home = homeFor(user);
    const from = location.state?.from;
    return <Navigate to={from && from.startsWith(home) ? from : home} replace />;
  }

  const resetFeedback = () => {
    setTouched({});
    setServerErrors({});
    setAlert(null);
    setDevLink('');
  };

  const changeMode = (next) => {
    resetFeedback();
    setValues((prev) => ({ ...EMPTY, correo: prev.correo }));
    setMode(next);
  };

  const fieldProps = (name, label, extra = {}) => {
    const message = (touched[name] && errors[name]) || serverErrors[name] || '';
    return {
      name,
      label,
      value: values[name],
      error: Boolean(message),
      helperText: message || extra.hint || ' ',
      onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
      onChange: (e) => {
        setValues((prev) => ({ ...prev, [name]: e.target.value }));
        setServerErrors((prev) => ({ ...prev, [name]: undefined }));
      },
      ...extra.props,
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    setDevLink('');

    const fields = {
      login: ['correo', 'password'],
      register: ['nombre', 'correo', 'password', 'confirmar', ...(rol === ROLES.ADMIN ? ['codigo'] : [])],
      forgot: ['correo'],
    }[mode];

    setTouched(Object.fromEntries(fields.map((f) => [f, true])));
    if (fields.some((f) => errors[f])) return;

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login(values.correo.trim(), values.password, rol);
      } else if (mode === 'register') {
        await register({
          nombre_usuario: values.nombre.trim(),
          correo: values.correo.trim(),
          password: values.password,
          rol,
          ...(rol === ROLES.ADMIN ? { codigo_admin: values.codigo } : {}),
        });
      } else {
        const res = await api.forgot(values.correo.trim());
        setAlert({ severity: 'success', message: res.message });
        setDevLink(res.dev_reset_link || '');
      }
      // Al iniciar o registrarse, el estado `user` cambia y este componente redirige al panel del rol.
    } catch (err) {
      if (err.errors) {
        const mapped = {};
        for (const [key, msg] of Object.entries(err.errors)) mapped[SERVER_FIELD[key] || key] = msg;
        setServerErrors(mapped);
      }
      setAlert({ severity: 'error', message: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const submitLabel = { login: 'Iniciar sesión', register: 'Crear cuenta', forgot: 'Enviar enlace' }[mode];

  return (
    <AuthLayout>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack spacing={0.5} sx={{ mb: 2.5 }}>
          <Typography variant="h4" component="h1">
            {TITLES[mode].title}
          </Typography>
          <Typography color="text.secondary">{TITLES[mode].subtitle}</Typography>
        </Stack>

        {mode !== 'forgot' && (
          <>
            <Tabs
              value={mode}
              onChange={(_, next) => changeMode(next)}
              variant="fullWidth"
              aria-label="Elegir entre iniciar sesión o crear cuenta"
              sx={{ mb: 3, borderBottom: '1px solid', borderColor: 'divider' }}
            >
              <Tab value="login" label="Iniciar sesión" />
              <Tab value="register" label="Crear cuenta" />
            </Tabs>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }} id="rol-label">
              {mode === 'login' ? 'Entrar como' : 'Registrarme como'}
            </Typography>
            <ToggleButtonGroup
              value={rol}
              exclusive
              fullWidth
              color="primary"
              onChange={(_, next) => next && setRol(next)}
              aria-labelledby="rol-label"
              sx={{ mb: 3 }}
            >
              <ToggleButton value={ROLES.CLIENTE} sx={{ gap: 1, py: 1.2 }}>
                <PersonIcon fontSize="small" /> Cliente
              </ToggleButton>
              <ToggleButton value={ROLES.ADMIN} sx={{ gap: 1, py: 1.2 }}>
                <AdminPanelSettingsIcon fontSize="small" /> Administrador
              </ToggleButton>
            </ToggleButtonGroup>
          </>
        )}

        <Stack spacing={0.5}>
          {mode === 'register' && (
            <TextField {...fieldProps('nombre', 'Nombre completo', { props: { autoComplete: 'name' } })} />
          )}

          <TextField
            {...fieldProps('correo', 'Correo electrónico', {
              props: { type: 'email', autoComplete: 'email', inputMode: 'email' },
            })}
          />

          {mode !== 'forgot' && (
            <PasswordField
              {...fieldProps('password', 'Contraseña', {
                hint: mode === 'register' ? 'Mínimo 8 caracteres, con letras y números' : undefined,
                props: { autoComplete: mode === 'login' ? 'current-password' : 'new-password' },
              })}
            />
          )}

          {mode === 'register' && (
            <PasswordField {...fieldProps('confirmar', 'Repite la contraseña', { props: { autoComplete: 'new-password' } })} />
          )}

          {mode === 'register' && rol === ROLES.ADMIN && (
            <TextField
              {...fieldProps('codigo', 'Código de administrador', {
                hint: 'Te lo entrega quien administra la plataforma',
                props: { autoComplete: 'off' },
              })}
            />
          )}
        </Stack>

        {mode === 'login' && (
          <Box sx={{ textAlign: 'right', mt: -0.5, mb: 1 }}>
            <Link component="button" type="button" variant="body2" onClick={() => changeMode('forgot')}>
              ¿Olvidaste tu contraseña?
            </Link>
          </Box>
        )}

        {alert && (
          <Alert severity={alert.severity} sx={{ mb: 2, borderRadius: 3 }} role="alert">
            {alert.message}
            {devLink && (
              <Box sx={{ mt: 1 }}>
                <Link href={devLink} sx={{ wordBreak: 'break-all' }}>
                  Abrir enlace de recuperación (solo desarrollo)
                </Link>
              </Box>
            )}
          </Alert>
        )}

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={submitting}
          sx={{ py: 1.4, mt: mode === 'login' ? 0 : 1 }}
        >
          {submitting ? <CircularProgress size={24} color="inherit" aria-label="Enviando" /> : submitLabel}
        </Button>

        {mode === 'forgot' && (
          <Button
            type="button"
            startIcon={<ArrowBackIcon />}
            onClick={() => changeMode('login')}
            sx={{ mt: 2 }}
            fullWidth
          >
            Volver a iniciar sesión
          </Button>
        )}
      </Box>
    </AuthLayout>
  );
}
