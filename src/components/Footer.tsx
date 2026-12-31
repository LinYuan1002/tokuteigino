'use client';

import { useLanguage } from '@/components/LanguageProvider';
import { getUiText } from '@/lib/i18n';

export function Footer() {
  const { lang } = useLanguage();
  const t = getUiText(lang);

  return (
    <footer className="border-t border-slate-200/90 bg-white/80 backdrop-blur-sm transition-colors dark:border-[#1e2f4d] dark:bg-[#0b1220]/90">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <p>
          {t.nav.brandTitle} ·{' '}
          <span className="font-jp">
            特定技能 素形材・産業機械・電気電子情報関連製造業
          </span>
        </p>
        <p className="text-slate-400 dark:text-slate-500">{t.footer.tagline}</p>
      </div>
    </footer>
  );
}
