import Link from 'next/link';
import InxFooter from '@/components/InxFooter';
import Header from '@/components/Header';
import InxHero from '@/components/InxHero';
import Hero from '@/components/Hero';
import InxArtistCarousel from '@/components/InxArtistCarousel';

// The previous Nocturne lower sections remain in the repository. For this
// first INX preview, truthful interim links replace the fictional profiles
// and studio photographs until each new section is designed.
const artists = [
  ['Matt Egan', 'mattegantattoo', 'https://www.getink.app/artists/mattegantattoo'],
  ['Victoria Egan', 'victoriaegantattoo', ''],
  ['Naomi Pigott', 'naomi.inx_', 'https://www.getink.app/artists/naomi.inx'],
  ['Luke Washington', 'washingtonink', ''],
  ['Lily May / Bugz', 'bugz_tattoo', ''],
  ['Miki Peach', 'mikipeachtattoo', 'https://www.getink.app/artists/mikipeachtattoo'],
  ['Zoey Levi', 'zoeylevi_tattoo', ''],
  ['Todd', 'todds_ink', 'https://www.getink.app/artists/todds_ink'],
] as const;
const instagram = 'https://www.instagram.com/inxtattoostudio/';
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <InxHero />
        <Hero />
        <section id="studio" className="inx-interim inx-studio-intro">
          <div className="inx-interim-inner inx-studio-desktop">
            <h2>Who TF are we?</h2>
            <div><p>Not your average studio. Not your average team. An independent tattoo studio in Lincoln with different artists, different styles, piercings and speciality coffee.</p><div className="inx-links"><Link href="/who-we-are">Get to know INX</Link></div></div>
          </div>
          <div className="inx-studio-mobile">
            <div className="inx-studio-flash" aria-hidden="true" />
            <p className="inx-studio-eyebrow">LINCOLN / THE PEOPLE BEHIND INX</p>
            <h2>WHO TF<br /><span>ARE WE?</span></h2>
            <p className="inx-studio-lead">Not your average studio.<br />Not your average team.</p>
            <div className="inx-studio-story">
              <p>INX is an independent tattoo studio in Lincoln, home to artists who approach the same craft in very different ways. From delicate florals to heavy blackwork, there is room for more than one kind of expression here.</p>
              <p>Come for the ink, a piercing or a proper coffee. Bring an idea, find the artist who gets it, and make something that belongs to you.</p>
            </div>
            <Link className="inx-studio-read" href="/who-we-are">GET TO KNOW INX</Link>
            <p className="inx-studio-footnote">TATTOOS / PIERCINGS / SPECIALITY COFFEE</p>
          </div>
        </section>
        <section id="artists" className="inx-interim inx-interim-dark inx-artist-intro">
          <div className="inx-interim-inner inx-artist-desktop">
            <h2>Different hands.<br />Different marks.</h2>
            <div><p>Explore the artists and find the person whose work speaks to you.</p><div className="inx-links">{artists.map(([name, handle]) => <a key={handle} href={`https://www.instagram.com/${handle}/`} target="_blank" rel="noreferrer">{name}</a>)}</div></div>
          </div>
          <InxArtistCarousel />
        </section>
        <section id="work" className="inx-interim">
          <div className="inx-interim-inner"><h2>Made to leave a mark.</h2><div><p>From delicate linework to bold black and grey, explore recent work from the INX team.</p><div className="inx-links"><a href={instagram} target="_blank" rel="noreferrer">Explore the work</a></div></div></div>
        </section>
        <section id="piercing" className="inx-interim inx-interim-dark">
          <div className="inx-interim-inner"><h2>More than ink.</h2><div><p>Body piercing with Zoey Levi.</p><div className="inx-links"><a href="https://www.instagram.com/zoeylevi_piercing/" target="_blank" rel="noreferrer">Explore piercing</a></div></div></div>
        </section>
        <section id="coffee" className="inx-interim">
          <div className="inx-interim-inner"><h2>Ink meets coffee.</h2><div><p>Discover INX Coffee Co. and its speciality coffee.</p><div className="inx-links"><a href="https://www.instagram.com/inxcoffeeco/" target="_blank" rel="noreferrer">Explore INX Coffee Co.</a></div></div></div>
        </section>
        <section id="book" className="inx-interim inx-interim-dark">
          <div className="inx-interim-inner"><h2>Make it yours.</h2><div><p>Enquire with your chosen artist. Walk-ins available, subject to artist availability.</p><div className="inx-links">{artists.map(([name, handle, booking]) => <a key={handle} href={booking || `https://www.instagram.com/${handle}/`} target="_blank" rel="noreferrer">{name}</a>)}</div></div></div>
        </section>
      </main>
      <InxFooter />
    </>
  );
}
