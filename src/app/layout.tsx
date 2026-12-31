import type { Metadata } from 'next';
import { Inter, Noto_Sans_JP } from 'next/font/google';
import { LanguageProvider } from '@/components/LanguageProvider';
import { Navbar } from '@/components/Navbar';
import { ThemeProvider } from '@/components/ThemeProvider';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-inter',
  display: 'swap',
});

const notoSansJp = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-sans-jp',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Tokutei Cơ Khí — Luyện thi Đặc định Kỹ năng Ngành Cơ khí Nhật Bản',
  description:
    'Nền tảng tự học và luyện thi Tokutei Ginou ngành Chế tạo máy & Gia công cơ khí song ngữ Việt–Nhật / Indonesia–Nhật: giáo trình chuẩn, từ vựng 16 ngành, mô phỏng đo lường 3D & KYT, đề thi thử và AI Sensei.',
};

const themeAndLangInitScript = `
(function() {
  try {
    var storedTheme = localStorage.getItem('tokutei-kikai-theme-v1');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    var storedLang = localStorage.getItem('tokutei_lang');
    if (storedLang === 'id' || storedLang === 'vi') {
      document.documentElement.lang = storedLang;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSansJp.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeAndLangInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <LanguageProvider>
          <ThemeProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <footer className="border-t border-slate-200/90 bg-white/80 backdrop-blur-sm transition-colors dark:border-[#1e2f4d] dark:bg-[#0b1220]/90">
              <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
                <p>
                  Tokutei Cơ Khí ·{' '}
                  <span className="font-jp">
                    特定技能 素形材・産業機械・電気電子情報関連製造業
                  </span>
                </p>
                <p className="text-slate-400 dark:text-slate-500">
                  VI–JP · ID–JP · 5S/KYT · JIS · 3D · CNC · QC
                </p>
              </div>
            </footer>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
