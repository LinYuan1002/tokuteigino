'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { AppLanguage } from '@/types/tokutei';

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  toggleLang: () => void;
}

const STORAGE_KEY = 'tokutei_lang';

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function applyDocumentLang(lang: AppLanguage) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>('vi');

  useEffect(() => {
    let initial: AppLanguage = 'vi';
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === 'vi' || stored === 'id') {
        initial = stored;
      }
    } catch {
      // Ignore storage errors in private mode
    }

    setLangState(initial);
    applyDocumentLang(initial);

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && (event.newValue === 'vi' || event.newValue === 'id')) {
        setLangState(event.newValue);
        applyDocumentLang(event.newValue);
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const setLang = useCallback((next: AppLanguage) => {
    setLangState(next);
    applyDocumentLang(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: AppLanguage = prev === 'vi' ? 'id' : 'vi';
      applyDocumentLang(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ lang, setLang, toggleLang }),
    [lang, setLang, toggleLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
