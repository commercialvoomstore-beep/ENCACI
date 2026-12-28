import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@/styles.css';
import { SiteHeader, SiteFooter, WhatsAppFloat, ScrollControls } from '@/components/site-shell';

const DESCRIPTION = 'ENCACI conçoit et réalise vos projets de construction et d’aménagement à Abidjan et partout en Côte d’Ivoire.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.encaci.ci'),
  title: 'ENCACI — Entreprise de construction',
  description: DESCRIPTION,
  authors: [{ name: 'ENCACI' }],
  openGraph: { title: 'ENCACI — Entreprise de construction', description: DESCRIPTION, type: 'website', locale: 'fr_CI' },
  twitter: { card: 'summary_large_image' },
  icons: { icon: [{ url: '/favicon.png', type: 'image/png' }], shortcut: '/favicon.png', apple: '/favicon.png' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" />
      </head>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppFloat />
        <ScrollControls />
      </body>
    </html>
  );
}
