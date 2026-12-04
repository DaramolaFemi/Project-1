import Image from 'next/image';
import Link from 'next/link';
import './inx.css';

// Original INX photographs supplied for the concept, optimised without altering the artwork.
const artwork = [
  { key: 'main', file: 'hero-dragon-sleeve.webp', alt: 'Intricate black and grey dragon sleeve tattoo', size: '(max-width: 767px) 54vw, 32vw' },
  { key: 'bird', file: 'hero-skeleton-jester.webp', alt: 'Illustrative skeleton jester tattoo', size: '(max-width: 767px) 39vw, 17vw' },
  { key: 'flower', file: 'hero-dragon-back.webp', alt: 'Large dragon back tattoo', size: '(max-width: 767px) 34vw, 18vw' },
  { key: 'tarot', file: 'hero-dragon-spider.webp', alt: 'Blackwork dragon and spider tattoo', size: '(max-width: 767px) 24vw, 13vw' },
  { key: 'butterfly', file: 'hero-ornamental-head.webp', alt: 'Ornamental tattoo around the side of the head', size: '(max-width: 767px) 42vw, 20vw' },
] as const;

export default function InxHero() {
  return (
    <section className="inx-opening" id="top" aria-labelledby="inx-headline">
      <div className="inx-hero-art" aria-hidden="true">
        <div className="inx-sculpture" />
        <div className="inx-edge-ink inx-edge-ink-left" />
        <div className="inx-edge-ink inx-edge-ink-right" />
        <div className="inx-art-wordmark">INX</div>
        <div className="inx-art-scratches" />
        <div className="inx-art-drips" />
      </div>
      <div className="inx-lightning" aria-hidden="true"><i /><i /></div>
      <div className="inx-opening-inner">
        <div className="inx-hero-copy">
          <span className="inx-copy-crown" aria-hidden="true" />
          <p className="inx-hero-kicker"><span aria-hidden="true" /> INDEPENDENT TATTOO STUDIO / LINCOLN, UK</p>
          <h1 id="inx-headline" className="inx-headline"><span>NOT YOUR</span><span>AVERAGE</span><span className="inx-headline-accent"><b>STUDIO.</b></span></h1>
          <p className="inx-hero-description">Tattoos, piercings, speciality coffee.<br /> <strong>9 resident artists in Lincoln.</strong></p>
          <div className="inx-actions inx-actions-desktop">
            <a className="inx-button inx-button-yellow" href="#book">BOOK NOW</a>
            <a className="inx-button inx-button-outline" href="#artists">MEET THE ARTISTS</a>
          </div>
        </div>
        <div className="inx-collage" aria-label="Selected INX tattoo work">
          <div className="inx-collage-scribble" aria-hidden="true" />
          {artwork.map((photo, index) => {
            return (
              <figure key={photo.key} className={`inx-photo inx-photo-${photo.key}`}>
                <div className="inx-photo-media">
                  <Image src={`/images/inx/${photo.file}`} alt={photo.alt} fill sizes={photo.size} loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'} />
                </div>
              </figure>
            );
          })}
          <div className="inx-walkin">WALK-INS<br />WELCOME<span aria-hidden="true" /></div>
          <div className="inx-location">LINCOLN, UK</div>
          <Link className="inx-about-sticker" href="/who-we-are">WHO TF<br />ARE WE?</Link>
        </div>
        <div className="inx-actions inx-actions-mobile">
          <a className="inx-button inx-button-yellow" href="#book">BOOK NOW</a>
          <a className="inx-button inx-button-outline" href="#artists">MEET THE ARTISTS</a>
        </div>
      </div>
      <div className="inx-hero-footer">
        <span>NOT YOUR AVERAGE TEAM.</span><a href="#machine">GET UNDER THE SKIN</a>
      </div>
    </section>
  );
}
