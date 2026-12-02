import { ROLES } from '../constants.js';

export const homeFor = (user) => (user?.rol === ROLES.ADMIN ? '/admin' : '/cliente');
