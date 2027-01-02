import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { siteUrl } from './seo';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollObserver from '@/components/ScrollObserver';
import { Analytics } from '@vercel/analytics/next';

const sora = localFont({
  src: './fonts/sora-latin.woff2',
  display: 'swap',
  variable: '--font-sora',
  weight: '400 800',
  style: 'normal',
  fallback: ['-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
});

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  display: 'swap',
  variable: '--font-inter',
  weight: '300 700',
  style: 'normal',
  fallback: ['-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: { google: 'TyxtCbrJSfzU1EE3dGpPeED82P2ZCMpB-YNWzqh2FCA' },
  title: 'Ambros Studio',
  keywords: [
    'Ambros Studio',
    'Ambros Studio Surat',
    'Ambros Studio Gujarat',
    'Digital Studio Surat',
    'Web Design Surat',
    'Web Development Surat',
    'Website Designer in Surat',
    'Digital Agency Surat',
    'Digital Marketing Agency Surat',
    'Meta Ads Surat',
    'Facebook Ads Agency Surat',
    'Metal NFC Cards',
    'Metal NFC Business Cards Surat',
    'Digital Business Card India',
    'Luxury Web Agency',
  ],
  authors: [{ name: 'Ambros Studio Team', url: 'https://wa.me/919157778915' }],
  creator: 'Ambros Studio',
  publisher: 'Ambros Studio',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
      ...[48, 96, 192, 512].map(size => ({
        url: `/favicon-${size}.png`, sizes: `${size}x${size}`, type: 'image/png',
      })),
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon-192.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en" data-scroll-behavior="smooth" className={`${sora.variable} ${inter.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html:
          "try{if(localStorage.getItem('ambros-theme')==='light')document.documentElement.dataset.theme='light'}catch{}"
        }} />
        {/* Seamless redirect if Supabase password-recovery token lands on root or general pages */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var h = window.location.hash || '';
                  var s = window.location.search || '';
                  var p = window.location.pathname || '';
                  if (p !== '/admin/reset-password' && p !== '/admin/reset-password/') {
                    if (
                      h.indexOf('type=recovery') !== -1 ||
                      s.indexOf('type=recovery') !== -1 ||
                      (s.indexOf('token_hash=') !== -1 && s.indexOf('recovery') !== -1)
                    ) {
                      window.location.replace('/admin/reset-password' + s + h);
                    }
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased">
        <ScrollObserver />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
