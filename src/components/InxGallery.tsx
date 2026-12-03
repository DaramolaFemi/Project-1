import GalleryExhibition from './GalleryExhibition';
import './inx-gallery.css';

// Order prioritises variety of scale, linework, and composition.
// All fourteen supplied photographs are stored locally in public/images/inx/gallery.
const works = [
  { file: 'work-13.webp', title: 'Full back composition', style: 'Large scale' },
  { file: 'work-03.webp', title: 'Butterfly and floral tattoo', style: 'Colour & linework' },
  { file: 'work-02.webp', title: 'Skull and koi', style: 'Black & grey' },
  { file: 'work-12.webp', title: 'Floral shoulder piece', style: 'Floral' },
  { file: 'work-11.webp', title: 'Dragon sleeve', style: 'Large scale' },
  { file: 'work-07.webp', title: 'Ghost illustration', style: 'Illustrative' },
  { file: 'work-05.webp', title: 'Mandala floral sleeve', style: 'Ornamental' },
  { file: 'work-09.webp', title: 'Abstract chest piece', style: 'Blackwork' },
  { file: 'work-14.webp', title: 'Black panther', style: 'Illustrative' },
  { file: 'work-06.webp', title: 'Ornamental leg tattoo', style: 'Ornamental' },
  { file: 'work-08.webp', title: 'Skull sleeve', style: 'Black & grey' },
  { file: 'work-01.webp', title: 'Serpent illustration', style: 'Linework' },
  { file: 'work-10.webp', title: 'Floral and dragonfly back piece', style: 'Fine line' },
  { file: 'work-04.webp', title: 'Butterfly floral tattoo, side view', style: 'Colour & linework' },
] as const;

export default function InxGallery({ full = false }: { full?: boolean } = {}) {
  const photos = works.map(work => ({ src: '/images/inx/gallery/' + work.file, title: work.title, style: work.style }));
  return <GalleryExhibition photos={photos} full={full} />;
}
