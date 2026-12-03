import Image from 'next/image';
import './inx.css';

// Original INX photographs supplied for the concept, optimised without altering the artwork.
const artwork = [
  { key: 'main', file: 'floral-back.webp', alt: 'Fine-line floral and dragonfly back tattoo', size: '(max-width: 767px) 52vw, 32vw' },
  { key: 'bird', file: 'bird.webp', alt: 'Detailed black-and-grey bird tattoo', size: '(max-width: 767px) 34vw, 17vw' },
  { key: 'flower', file: 'peony.webp', alt: 'Illustrative peony tattoo', size: '(max-width: 767px) 34vw, 18vw' },
  { key: 'tarot', file: 'tarot.webp', alt: 'Tarot-inspired hourglass and eye tattoo', size: '(max-width: 767px) 24vw, 13vw' },
  { key: 'butterfly', file: 'butterfly.webp', alt: 'Butterfly tattoo with decorative floral wings', size: '(max-width: 767px) 38vw, 20vw' },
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
            return (
              <figure key={photo.key} className={`inx-photo inx-photo-${photo.key}`}>
                <div className="inx-photo-media">
                  <Image src={`/images/inx/${photo.file}`} alt={photo.alt} fill sizes={photo.size} loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'} />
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
