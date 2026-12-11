import { createContext, useContext } from 'react';
import { ui } from './ui';

export const LangContext = createContext({
  lang: 'vi',
  t: ui.vi,
  switchLang: () => {},
});

export const resolveLang = (value) => (value === 'en' ? 'en' : 'vi');

export function useLang() {
  return useContext(LangContext);
}
