import React, { createContext, useCallback } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage.js';
import en from '@/locales/en.json';
import fr from '@/locales/fr.json';

const translations = { en, fr };

export const TranslationContext = createContext(null);

export function TranslationProvider({ children }) {
  const [language, setLanguage] = useLocalStorage('northshield_language', 'en');

  const t = useCallback((key) => {
    const keys = key.split('.');
    let value = translations[language];
    
    for (const k of keys) {
      if (value === undefined || value === null) {
        return key; // Fallback to key if translation is missing
      }
      value = value[k];
    }
    
    return value || key;
  }, [language]);

  const value = {
    language,
    setLanguage,
    t
  };

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
}