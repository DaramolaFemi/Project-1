import { existsSync } from 'node:fs';
import { join } from 'node:path';
import GalleryExhibition from './GalleryExhibition';
import './inx-gallery.css';

// Order prioritises variety of scale, linework, and composition.
// The two fallback assets already in the repository depict the same supplied work.
// Only files that actually exist in the build are rendered.
const works = [
  { file: 'work-13.webp', title: 'Full back composition', style: 'Large scale' },
  { file: 'work-03.webp', title: 'Butterfly and floral tattoo', style: 'Colour & linework' },
  { file: 'work-02.webp', title: 'Skull and koi', style: 'Black & grey' },
  { file: 'work-12.webp', title: 'Floral shoulder piece', style: 'Floral', fallback: 'neck-floral.webp' },
  { file: 'work-11.webp', title: 'Dragon sleeve', style: 'Large scale' },
  { file: 'work-07.webp', title: 'Ghost illustration', style: 'Illustrative' },
  { file: 'work-05.webp', title: 'Mandala floral sleeve', style: 'Ornamental' },
  { file: 'work-09.webp', title: 'Abstract chest piece', style: 'Blackwork' },
  { file: 'work-14.webp', title: 'Black panther', style: 'Illustrative' },
  { file: 'work-06.webp', title: 'Ornamental leg tattoo', style: 'Ornamental' },
  { file: 'work-08.webp', title: 'Skull sleeve', style: 'Black & grey' },
  { file: 'work-01.webp', title: 'Serpent illustration', style: 'Linework' },
  { file: 'work-10.webp', title: 'Floral and dragonfly back piece', style: 'Fine line', fallback: 'floral-back.webp' },
  { file: 'work-04.webp', title: 'Butterfly floral tattoo, side view', style: 'Colour & linework' },
] as const;

export default function InxGallery() {
  const photos = works.flatMap(work => {
    const path = '/images/inx/gallery/' + work.file;
    if (existsSync(join(process.cwd(), 'public', path))) return [{ src: path, title: work.title, style: work.style }];
    if ('fallback' in work && existsSync(join(process.cwd(), 'public', 'images', 'inx', work.fallback))) return [{ src: '/images/inx/' + work.fallback, title: work.title, style: work.style }];
    return [];
  });
  return <GalleryExhibition photos={photos} />;
}
