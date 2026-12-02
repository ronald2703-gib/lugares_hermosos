import { useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import SafeImage from '../../components/SafeImage.jsx';
import { CATEGORIAS } from '../../constants.js';
import { validarDestino } from '../../utils/validators.js';

const EMPTY = {
  nombre: '',
  pais: '',
  categoria: '',
  descripcion: '',
  imagen_url: '',
  calificacion: '4.5',
  mejor_epoca: '',
  destacado: false,
};

const fromDestino = (d) => ({
  nombre: d.nombre,
  pais: d.pais,
  categoria: d.categoria,
  descripcion: d.descripcion,
  imagen_url: d.imagen_url,
  calificacion: String(d.calificacion),
  mejor_epoca: d.mejor_epoca || '',
  destacado: Boolean(d.destacado),
});

/** Crear (destino = null) o editar un destino. `onSave(payload)` debe devolver una promesa. */
export default function DestinoFormDialog({ open, destino, onClose, onSave }) {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [serverErrors, setServerErrors] = useState({});
  const [alert, setAlert] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setValues(destino ? fromDestino(destino) : EMPTY);
    setTouched({});
    setServerErrors({});
    setAlert('');
  }, [open, destino]);

  const errors = validarDestino(values);

  const field = (name, label, extra = {}) => {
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
    setAlert('');
    setTouched(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, true])));
    if (Object.keys(errors).length) return;

    setSaving(true);
    try {
      await onSave({
        nombre: values.nombre.trim(),
        pais: values.pais.trim(),
        categoria: values.categoria,
        descripcion: values.descripcion.trim(),
        imagen_url: values.imagen_url.trim(),
        calificacion: Number(values.calificacion),
        mejor_epoca: values.mejor_epoca.trim(),
        destacado: values.destacado,
      });
    } catch (err) {
      if (err.errors) setServerErrors(err.errors);
      setAlert(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={saving ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      scroll="paper"
      aria-labelledby="destino-form-title"
    >
      <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'contents' }}>
        <DialogTitle id="destino-form-title">{destino ? 'Editar destino' : 'Nuevo destino'}</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={0.5} sx={{ pt: 1 }}>
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              <TextField {...field('nombre', 'Nombre')} />
              <TextField {...field('pais', 'País')} />
            </Box>

            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              <TextField select {...field('categoria', 'Categoría')}>
                {CATEGORIAS.map((c) => (
                  <MenuItem key={c} value={c}>
                    {c}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                {...field('calificacion', 'Calificación (0 a 5)', {
                  props: { type: 'number', slotProps: { htmlInput: { min: 0, max: 5, step: 0.1 } } },
                })}
              />
            </Box>

            <TextField {...field('descripcion', 'Descripción', { props: { multiline: true, minRows: 3 } })} />

            <TextField
              {...field('imagen_url', 'URL de la imagen', {
                hint: 'Debe empezar con https:// (por ejemplo, una foto de Unsplash)',
              })}
            />
            {values.imagen_url.trim() && !errors.imagen_url && (
              <Box sx={{ height: 140, borderRadius: 3, overflow: 'hidden', mb: 2, bgcolor: 'grey.200' }}>
                <SafeImage src={values.imagen_url.trim()} alt="Vista previa de la imagen" />
              </Box>
            )}

            <TextField {...field('mejor_epoca', 'Mejor época para viajar (opcional)')} />

            <FormControlLabel
              control={
                <Switch
                  checked={values.destacado}
                  onChange={(e) => setValues((prev) => ({ ...prev, destacado: e.target.checked }))}
                />
              }
              label="Destacado (aparece primero en la lista)"
            />
          </Stack>

          {alert && (
            <Alert severity="error" sx={{ mt: 2, borderRadius: 3 }} role="alert">
              {alert}
            </Alert>
          )}
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={onClose} disabled={saving} color="inherit">
            Cancelar
          </Button>
          <Button type="submit" variant="contained" disabled={saving} sx={{ minWidth: 120 }}>
            {saving ? <CircularProgress size={22} color="inherit" aria-label="Guardando" /> : 'Guardar'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
