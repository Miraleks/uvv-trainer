import { createContext, useContext } from 'react';
import type { LanguageMode } from '../types/trainer';

interface LanguageContextValue {
  langMode: LanguageMode;
  isBilingual: boolean;
  setLangMode: (mode: LanguageMode) => void;
}

export const LanguageContext = createContext<LanguageContextValue>({
  langMode: 'de',
  isBilingual: false,
  setLangMode: () => {},
});

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
