'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Bot,
  ClipboardCheck,
  Cog,
  Compass,
  Gauge,
  Globe,
  Languages,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { useTheme } from '@/components/ThemeProvider';
import { getUiText } from '@/lib/i18n';

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme, mounted } = useTheme();
  const { lang, setLang } = useLanguage();
  const t = getUiText(lang);

  const navItems = [
    { href: '/', label: t.nav.overview, icon: Compass },
    { href: '/lessons', label: t.nav.lessons, icon: BookOpen },
    { href: '/vocabulary', label: t.nav.vocabulary, icon: Languages },
    { href: '/simulators', label: t.nav.simulators, icon: Gauge },
    { href: '/exam', label: t.nav.exam, icon: ClipboardCheck },
    { href: '/ai-sensei', label: t.nav.aiSensei, icon: Bot },
  ] as const;

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md transition-colors duration-300 dark:border-[#1e2f4d]/90 dark:bg-[#0b1220]/80">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#1d4ed8] via-blue-500 to-[#d97706]" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#1d4ed8] to-blue-800 text-white shadow-sm ring-1 ring-blue-900/15 transition-transform duration-200 group-hover:scale-105 dark:from-blue-600 dark:to-blue-800 dark:ring-blue-400/30">
            <Cog className="h-5 w-5 transition-transform duration-500 group-hover:rotate-90" />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#d97706] dark:border-[#0b1220]" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-base">
              {t.nav.brandTitle}
            </span>
            <span className="font-jp text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t.nav.brandSubtitle}
            </span>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label={t.nav.mainNavAria}
        >
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                className={`relative inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'text-[#1d4ed8] dark:text-blue-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-blue-50 ring-1 ring-inset ring-blue-200/90 dark:bg-blue-500/15 dark:ring-blue-400/30"
                  />
                )}
                <Icon
                  className={`h-4 w-4 ${
                    active
                      ? 'text-[#1d4ed8] dark:text-blue-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Compact Language Switcher Pill: VI-JP | ID-JP */}
          <div
            role="group"
            aria-label={t.nav.switchLangLabel}
            className="inline-flex items-center rounded-lg border border-slate-200/90 bg-slate-100/80 p-0.5 shadow-sm dark:border-[#1e2f4d] dark:bg-[#111b2e]/90"
          >
            <button
              type="button"
              onClick={() => setLang('vi')}
              className={`rounded-md px-2 py-1 text-[11px] font-bold tracking-wide transition-all ${
                lang === 'vi'
                  ? 'bg-[#1d4ed8] text-white shadow-sm dark:bg-blue-600'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
              title={lang === 'id' ? 'Bahasa Vietnam – 日本語' : 'Tiếng Việt – 日本語'}
            >
              VI-JP
            </button>
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`rounded-md px-2 py-1 text-[11px] font-bold tracking-wide transition-all ${
                lang === 'id'
                  ? 'bg-[#d97706] text-white shadow-sm dark:bg-amber-600'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
              title="Bahasa Indonesia – 日本語"
            >
              ID-JP
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={mounted && theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
            title={mounted && theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/90 bg-white/80 text-slate-600 shadow-sm transition-all hover:border-blue-300 hover:bg-blue-50/70 hover:text-[#1d4ed8] dark:border-[#1e2f4d] dark:bg-[#111b2e]/90 dark:text-amber-400 dark:hover:border-blue-400/50 dark:hover:bg-[#17233a]"
          >
            {mounted && theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/90 bg-white/80 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:border-[#1e2f4d] dark:bg-[#111b2e]/90 dark:text-slate-300 dark:hover:bg-[#17233a] lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={t.nav.openMenu}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="overflow-hidden border-t border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-[#1e2f4d] dark:bg-[#0b1220]/95 lg:hidden"
            aria-label={t.nav.mobileNavAria}
          >
            <div className="grid gap-1 px-4 pb-4 pt-2">
              {navItems.map(({ href, label, icon: Icon }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-blue-50 text-[#1d4ed8] ring-1 ring-inset ring-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-400/30'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#17233a]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        active
                          ? 'text-[#1d4ed8] dark:text-blue-400'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    />
                    <span>{label}</span>
                  </Link>
                );
              })}

              <div className="mt-2 flex items-center justify-between rounded-lg border border-slate-200/80 bg-slate-50/80 px-3 py-2 dark:border-[#1e2f4d] dark:bg-[#111b2e]">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <Globe className="h-3.5 w-3.5 text-[#1d4ed8] dark:text-blue-400" />
                  {lang === 'vi' ? 'Ngôn ngữ hiển thị' : 'Bahasa Tampilan'}
                </span>
                <div className="inline-flex items-center rounded-md border border-slate-200 bg-white p-0.5 dark:border-[#1e2f4d] dark:bg-[#0b1220]">
                  <button
                    type="button"
                    onClick={() => setLang('vi')}
                    className={`rounded px-2.5 py-1 text-xs font-bold ${
                      lang === 'vi'
                        ? 'bg-[#1d4ed8] text-white'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    VI-JP
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('id')}
                    className={`rounded px-2.5 py-1 text-xs font-bold ${
                      lang === 'id'
                        ? 'bg-[#d97706] text-white'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    ID-JP
                  </button>
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
