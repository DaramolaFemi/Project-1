import Link from 'next/link';
import InxFooter from '@/components/InxFooter';
import Header from '@/components/Header';
import InxHero from '@/components/InxHero';
import Hero from '@/components/Hero';
import InxArtistCarousel from '@/components/InxArtistCarousel';
import InxReviews from '@/components/InxReviews';
import InxGallery from '@/components/InxGallery';
import InxCoffee from '@/components/InxCoffee';
import InxPiercing from '@/components/InxPiercing';

import { artists } from '@/data/artists';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <InxHero />
        <Hero />
        <section id="studio" className="inx-studio-intro" aria-labelledby="inx-studio-title">
          <div className="inx-studio-panel">
            <div className="inx-studio-flash" aria-hidden="true" />
            <div className="inx-studio-title-block">
              <p className="inx-studio-eyebrow">LINCOLN / THE PEOPLE BEHIND INX</p>
              <h2 id="inx-studio-title">WHO TF<br /><span>ARE WE?</span></h2>
              <p className="inx-studio-lead">Not your average studio.<br />Not your average team.</p>
            </div>
            <div className="inx-studio-copy-block">
              <div className="inx-studio-story">
                <p>INX is an independent tattoo studio in Lincoln, home to artists who approach the same craft in very different ways. From delicate florals to heavy blackwork, there is room for more than one kind of expression here.</p>
                <p>Come for the ink, a piercing or a proper coffee. Bring an idea, find the artist who gets it, and make something that belongs to you.</p>
              </div>
              <Link className="inx-studio-read" href="/who-we-are">GET TO KNOW INX</Link>
            </div>
            <p className="inx-studio-footnote">TATTOOS / PIERCINGS / SPECIALITY COFFEE</p>
          </div>
        </section>
        <section id="artists" className="inx-artist-intro" aria-labelledby="inx-artists-title">
          <InxArtistCarousel />
        </section>
        <InxReviews />
        <InxGallery />
        <InxPiercing />
        <InxCoffee />
        <section id="book" className="inx-booking-panel" aria-labelledby="inx-booking-title">
          <div className="inx-booking-inner">
            <div className="inx-booking-copy">
              <p className="inx-booking-kicker">THE NEXT MARK / INX</p>
              <h2 id="inx-booking-title">MAKE IT<br /><em>yours.</em></h2>
              <p>Got an idea? Take it to the artist whose work feels right for you. Walk-ins welcome, subject to availability.</p>
              <Link className="inx-booking-prices" href="/tattoos">STYLES &amp; SESSION PRICES</Link>
            </div>
            <div className="inx-booking-directory">
              <div className="inx-booking-directory-head">
                <h3>Choose your artist.</h3>
                <span>DIRECT ENQUIRIES</span>
              </div>
              <div className="inx-booking-tickets">
                {artists.map(artist => (
                  <a key={artist.handle} className="inx-booking-ticket" href={artist.booking || `https://www.instagram.com/${artist.handle}/`} target="_blank" rel="noreferrer" style={{ backgroundColor: artist.accent, color: artist.ink }} aria-label={`Enquire with ${artist.name}`}>
                    <span>{artist.name}</span>
                    <span aria-hidden="true" className="inx-booking-ticket-stub">INX</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <InxFooter />
    </>
  );
}
