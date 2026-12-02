import { useCallback, useState } from 'react';
import { api } from '../api.js';

/**
 * Maneja el conjunto de favoritos del cliente con actualización optimista:
 * el corazón cambia al instante y se revierte si el servidor responde con error.
 */
export function useFavoritos(initial = []) {
  const [favIds, setFavIds] = useState(() => new Set(initial));
  const [error, setError] = useState('');

  const replace = useCallback((ids) => setFavIds(new Set(ids)), []);

  const toggle = useCallback(
    async (destino) => {
      const id = destino.id_destino;
      const wasFav = favIds.has(id);

      const apply = (add) =>
        setFavIds((prev) => {
          const next = new Set(prev);
          if (add) next.add(id);
          else next.delete(id);
          return next;
        });

      apply(!wasFav);
      try {
        if (wasFav) await api.quitarFavorito(id);
        else await api.agregarFavorito(id);
        return !wasFav;
      } catch (err) {
        apply(wasFav); // revertir
        setError(err.message);
        return wasFav;
      }
    },
    [favIds],
  );

  return { favIds, replace, toggle, error, clearError: () => setError('') };
}
