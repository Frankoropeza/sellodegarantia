import { SOCIAL as perfiles } from './site';

export const LEGAL = [{ text: 'Aviso de Privacidad', href: '/aviso-de-privacidad/' }];
export const SOCIAL = Object.entries(perfiles)
  .filter(([, href]) => Boolean(href))
  .map(([text, href]) => ({ text, href }));
