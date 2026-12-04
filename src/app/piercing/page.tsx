import type { Metadata } from 'next';
import Header from '@/components/Header';
import InxFooter from '@/components/InxFooter';
import InxPiercing from '@/components/InxPiercing';
import '@/components/inx.css';

export const metadata: Metadata = {
  title: 'Body piercing | INX Tattoo Studio, Lincoln',
  description: 'Discover body piercing with Zoey Levi at INX Tattoo Studio in Lincoln. Enquire about jewellery, placement and appointments.',
  robots: { index: false, follow: false },
};

export default function PiercingPage() {
  return <><Header homeHref="/" skipTarget="#piercing" /><main id="top"><InxPiercing full /></main><InxFooter homeHref="/" /></>;
}
