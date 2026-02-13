// ═══════════════════════════════════════════════════════════════════════════════
// MAINSNOTFLY — Root Layout
// This is the main layout that wraps the entire application
// ═══════════════════════════════════════════════════════════════════════════════

import type { Metadata, Viewport } from 'next';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import '@/styles/globals.css';

// ═══════════════════════════════════════════════════════════════════════════════
// Fonts — Using distinctive, luxury fonts
// ═══════════════════════════════════════════════════════════════════════════════

// Display font for headlines and the logo
const displayFont = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

// Body font for clean readability
const sansFont = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
  display: 'swap',
});

// ═══════════════════════════════════════════════════════════════════════════════
// Metadata
// ═══════════════════════════════════════════════════════════════════════════════

export const metadata: Metadata = {
  title: {
    default: 'MAINSNOTFLY',
    template: '%s | MAINSNOTFLY',
  },
  description: 'Infinite Luxury Flipbook Lookbook — A digital fashion magazine experience where Vogue meets Pinterest. Discover, save, and shop fashion inspiration.',
  keywords: ['fashion', 'lookbook', 'magazine', 'streetwear', 'luxury', 'style', 'digital magazine', 'fashion inspiration'],
  authors: [{ name: 'Moyosore Joseph Jobi' }],
  creator: 'Moyosore Joseph Jobi',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mainsnotfly.com',
    title: 'MAINSNOTFLY',
    description: 'Infinite Luxury Flipbook Lookbook',
    siteName: 'MAINSNOTFLY',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MAINSNOTFLY',
    description: 'Infinite Luxury Flipbook Lookbook',
    creator: '@mainsnotfly',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#E5E0D5',
};

// ═══════════════════════════════════════════════════════════════════════════════
// Root Layout Component
// ═══════════════════════════════════════════════════════════════════════════════

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
      lang="en" 
      className={`${displayFont.variable} ${sansFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Animated tab title script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const frames = ['MAINSNOTFLY', '· MAINSNOTFLY', '·· MAINSNOTFLY', '· MAINSNOTFLY'];
                let i = 0;
                setInterval(function() {
                  document.title = frames[i++ % frames.length];
                }, 700);
              })();
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
