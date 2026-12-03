import type { Metadata } from 'next';
import Header from '@/components/Header';
import InxFooter from '@/components/InxFooter';
import InxGallery from '@/components/InxGallery';
import '@/components/inx.css';

export const metadata: Metadata = {
  title: 'Tattoo gallery | INX Tattoo Studio, Lincoln',
  description: 'Explore the full INX tattoo exhibition, from fine-line florals to large-scale blackwork and illustrative tattoos.',
  robots: { index: false, follow: false },
};

export default function GalleryPage() {
  return (
    <>
      <Header homeHref="/" skipTarget="#work" />
      <main id="top"><InxGallery full /></main>
      <InxFooter homeHref="/" />
    </>
  );
}
