import Image from 'next/image';
import Header from '@/components/Header';
import InxHero from '@/components/InxHero';
import Hero from '@/components/Hero';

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
        <section id="studio" className="inx-interim">
          <div className="inx-interim-inner">
            <h2>Who TF are we?</h2>
            <div><p>Not your average studio. Not your average team. An independent tattoo studio in Lincoln with different artists, different styles, piercings and speciality coffee.</p><div className="inx-links"><a href={instagram} target="_blank" rel="noreferrer">Meet INX on Instagram</a></div></div>
          </div>
        </section>
        <section id="artists" className="inx-interim inx-interim-dark">
          <div className="inx-interim-inner">
            <h2>Different hands.<br />Different marks.</h2>
            <div><p>Explore the artists and find the person whose work speaks to you.</p><div className="inx-links">{artists.map(([name, handle]) => <a key={handle} href={`https://www.instagram.com/${handle}/`} target="_blank" rel="noreferrer">{name}</a>)}</div></div>
          </div>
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
      <footer className="inx-footer"><a href="#top" aria-label="INX, back to top"><Image src="/inx-logo.svg" width={100} height={46} alt="INX" unoptimized /></a><span>INX TATTOO STUDIO / LINCOLN, UK</span><a href={instagram} target="_blank" rel="noreferrer">INSTAGRAM</a></footer>
    </>
  );
}
