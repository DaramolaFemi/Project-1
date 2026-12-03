import Image from 'next/image';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import './inx.css';

// Supplied photographs are the preferred assets. The public artist gallery URLs
// provide a temporary preview when the originals have not yet been added to Git.
const artwork = [
  { key: 'main', file: 'floral-back.webp', alt: 'Fine-line floral and dragonfly back tattoo', remoteAlt: 'Tattoo work from Naomi Pigott’s portfolio', remote: 'https://res.cloudinary.com/getink/image/upload/f_auto,q_auto,w_1200,c_limit/v1754481537/6891e5fd6d6917b1e13b8f35/gd1ihnhtsabay4ygjzul.jpg', size: '(max-width: 767px) 52vw, 32vw' },
  { key: 'bird', file: 'bird.webp', alt: 'Detailed black-and-grey bird tattoo', remoteAlt: 'Tattoo work from Matt Egan’s portfolio', remote: 'https://res.cloudinary.com/getink/image/upload/f_auto,q_auto,w_900,c_limit/v1748805194/67fe3bf3321b768c836b810e/fpetbg2bp3vxgcjno6lc.jpg', size: '(max-width: 767px) 34vw, 17vw' },
  { key: 'flower', file: 'peony.webp', alt: 'Illustrative peony tattoo', remoteAlt: 'Tattoo work from Miki Peach’s portfolio', remote: 'https://res.cloudinary.com/getink/image/upload/f_auto,q_auto,w_900,c_limit/v1774690096/678cf59afa560f894d38c9d1/re332axzgrmedsoeosif.jpg', size: '(max-width: 767px) 34vw, 18vw' },
  { key: 'tarot', file: 'tarot.webp', alt: 'Tarot-inspired hourglass and eye tattoo', remoteAlt: 'Tattoo work from Todd’s Ink portfolio', remote: 'https://res.cloudinary.com/getink/image/upload/f_auto,q_auto,w_700,c_limit/v1791211457/6ac3acf53973002a6b32113e/r8vdi915yty69mt2rmxc.jpg', size: '(max-width: 767px) 24vw, 13vw' },
  { key: 'butterfly', file: 'butterfly.webp', alt: 'Butterfly tattoo with decorative floral wings', remoteAlt: 'Tattoo work from Naomi Pigott’s portfolio', remote: 'https://res.cloudinary.com/getink/image/upload/f_auto,q_auto,w_900,c_limit/v1754481558/6891e5fd6d6917b1e13b8f35/snaauapp751yett1mp9w.jpg', size: '(max-width: 767px) 38vw, 20vw' },
] as const;

export default function InxHero() {
  return (
    <section className="inx-opening" id="top" aria-labelledby="inx-headline">
      <div className="inx-opening-inner">
        <div className="inx-hero-copy">
          <p className="inx-hero-kicker"><span aria-hidden="true" /> INDEPENDENT TATTOO STUDIO / LINCOLN, UK</p>
          <h1 id="inx-headline" className="inx-headline"><span>NOT YOUR</span><span>AVERAGE</span><span className="inx-headline-accent"><b>STUDIO.</b></span></h1>
          <p className="inx-hero-description">Tattoos. Piercings. Speciality coffee.<br />Different people. Different styles. One INX.</p>
          <div className="inx-actions">
            <a className="inx-button inx-button-yellow" href="#book">BOOK NOW</a>
            <a className="inx-button inx-button-outline" href="#artists">MEET THE ARTISTS</a>
          </div>
          <a className="inx-scroll-note" href="#machine"><span aria-hidden="true" /> GET UNDER THE SKIN</a>
        </div>
        <div className="inx-collage" aria-label="Selected INX tattoo work">
          <div className="inx-collage-grid" aria-hidden="true" />
          <div className="inx-collage-type" aria-hidden="true">INX</div>
          {artwork.map((photo, index) => {
            const local = existsSync(join(process.cwd(), 'public', 'images', 'inx', photo.file));
            return (
              <figure key={photo.key} className={`inx-photo inx-photo-${photo.key}`}>
                <div className="inx-photo-media">
                  <Image src={local ? `/images/inx/${photo.file}` : photo.remote} alt={local ? photo.alt : photo.remoteAlt} fill sizes={photo.size} unoptimized={!local} loading={index === 0 ? 'eager' : 'lazy'} />
                </div>
                <figcaption aria-hidden="true">INX / {String(index + 1).padStart(2, '0')}</figcaption>
              </figure>
            );
          })}
          <div className="inx-walkin">WALK-INS<br />WELCOME<span aria-hidden="true" /></div>
          <div className="inx-location">LINCOLN, UK</div>
          <a className="inx-about-sticker" href="#studio">WHO TF<br />ARE WE?</a>
        </div>
      </div>
      <div className="inx-hero-footer">
        <span>NOT YOUR AVERAGE TEAM.</span><span>INK / METAL / COFFEE</span><a href="#machine">THE CRAFT — II</a>
      </div>
    </section>
  );
}
