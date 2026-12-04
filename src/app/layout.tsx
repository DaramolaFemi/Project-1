import type { Metadata, Viewport } from 'next';
import '@fontsource/bodoni-moda/latin-400.css';
import '@fontsource/bodoni-moda/latin-400-italic.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-900.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import './globals.css';
import '@/components/inx-motion.css';
import InxMotion from '@/components/InxMotion';
import ScrollPosition from '@/components/ScrollPosition';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://inx-tattoo-studio.vercel.app'),
  icons: { icon: '/inx-logo.svg' },
  title: 'INX Tattoo Studio — Not your average studio.',
  description: 'Independent tattoo studio in Lincoln. Tattoos, piercings and speciality coffee.',
  openGraph: { title: 'INX Tattoo Studio — Not your average studio.', description: 'Tattoos, piercings and speciality coffee in Lincoln.' },
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#0b0b0b' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-GB" suppressHydrationWarning><body><script dangerouslySetInnerHTML={{ __html: "(()=>{try{const n=performance.getEntriesByType('navigation')[0];if(location.hash&&location.hash!=='#top')document.documentElement.setAttribute('data-inx-skip-intro','');if(n&&n.type==='reload'&&sessionStorage.getItem('inx-scroll:v1:'+location.pathname+location.search)){document.documentElement.setAttribute('data-inx-restoring','');document.documentElement.setAttribute('data-inx-skip-intro','');history.scrollRestoration='manual';}}catch{}})();" }} />{children}<ScrollPosition /><InxMotion /></body></html>;
}
