import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const sans = localFont({
  src: '../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2',
  variable: '--font-sans',
  display: 'swap',
  weight: '100 1000',
});
const display = localFont({
  src: '../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2',
  variable: '--font-display',
  display: 'swap',
  weight: '300 700',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      process.env.URL ||
      'http://localhost:3000',
  ),
  title: 'ORRERY — A planetary playground',
  description:
    'A little perspective, on a cosmic scale. Explore eight extraordinary worlds in an interactive solar-system playground.',
  applicationName: 'ORRERY',
  openGraph: {
    title: 'ORRERY — A planetary playground',
    description:
      'Eight worlds. Endless curiosity. An interactive solar-system explorer.',
    type: 'website',
    images: [
      {
        url: '/social-card.png',
        width: 1200,
        height: 630,
        alt: 'ORRERY — A planetary playground',
      },
    ],
  },
  icons: { icon: '/icon.svg' },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
