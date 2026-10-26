import React, { createContext, useState, useEffect } from 'react';
import en from '../locales/en.json';
import es from '../locales/es.json';

export const LanguageContext = createContext();

const translations = { en, es };

/**
 * t(key)                  -> text in the active language, else English, else the key
 * t(key, 'fallback text') -> ... else the fallback
 * t(key, { name: 'x' })   -> fills "{name}" placeholders
 */
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => localStorage.getItem('app-language') || 'en');

  useEffect(() => {
    localStorage.setItem('app-language', language);
  }, [language]);

  const toggleLanguage = () => setLanguage((prev) => (prev === 'en' ? 'es' : 'en'));

  const t = (key, fallbackOrParams) => {
    const fallback = typeof fallbackOrParams === 'string' ? fallbackOrParams : key;
    const text = translations[language][key] ?? en[key] ?? fallback;
    if (!fallbackOrParams || typeof fallbackOrParams !== 'object') return text;
    return Object.entries(fallbackOrParams).reduce(
      (acc, [name, value]) => acc.replace(new RegExp(`{\\s*${name}\\s*}`, 'g'), value ?? ''),
      text
    );
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
