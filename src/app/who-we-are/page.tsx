import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import InxFooter from '@/components/InxFooter';
import '@/components/inx.css';

export const metadata: Metadata = {
  title: 'Who TF are we? | INX Tattoo Studio, Lincoln',
  description: 'Get to know the independent tattoo studio, artists, piercing and speciality coffee culture behind INX in Lincoln.',
  robots: { index: false, follow: false },
};

export default function WhoWeAre() {
  return (
    <>
      <Header homeHref="/" skipTarget="#about-content" />
      <main id="top" className="inx-about-page">
        <section className="inx-about-opening" id="about-content" aria-labelledby="about-title">
          <div className="inx-about-head">
            <Link href="/" className="inx-about-back">BACK TO INX</Link>
            <p className="inx-about-eyebrow">INDEPENDENT BY NATURE / LINCOLN, UK</p>
            <h1 id="about-title">WHO THE<br /><span>FUCK</span> ARE WE?</h1>
            <p className="inx-about-lead">Not your average studio.<br />Not your average team.</p>
            <p>INX brings tattooing, body piercing and speciality coffee together in Lincoln. Different artists, different tastes, different ways of making a mark.</p>
            <p className="inx-about-mobile-story">The studio is a collective of individual approaches, from delicate ornamental work to large-scale black and grey. Whether you have a fully formed idea or are just beginning to explore a design, the starting point is finding the artist whose work feels right for you.</p>
            <a className="inx-about-cta" href="/#artists">MEET THE ARTISTS</a>
          </div>
          <div className="inx-about-visual">
            <figure className="inx-about-photo-primary"><Image src="/images/inx/neck-floral.webp" alt="Floral tattoo work from INX" fill sizes="(max-width: 767px) 78vw, 40vw" priority /></figure>
            <figure className="inx-about-photo-small"><Image src="/images/inx/winged-spider.webp" alt="Winged spider tattoo from INX" fill sizes="(max-width: 767px) 42vw, 20vw" /></figure>
            <span className="inx-about-seal">NOT THE<br />AVERAGE.</span>
          </div>
        </section>
        <section className="inx-about-manifesto">
          <div className="inx-about-manifesto-copy">
            <p className="inx-about-eyebrow">THE PEOPLE / THE WORK</p>
            <h2>Different hands.<br /><em>Different marks.</em></h2>
            <p>From fine-line florals and ornamental designs to bold blackwork, realism and traditional tattooing, the INX artists bring their own styles to the studio. Explore their work, find the person who understands your idea, and make it yours.</p>
            <a className="inx-about-cta" href="/#work">EXPLORE THE WORK</a>
          </div>
          <figure><Image src="/images/inx/bird.webp" alt="Black and grey bird tattoo" fill sizes="(max-width: 767px) 90vw, 36vw" /></figure>
        </section>
        <section className="inx-about-services" aria-label="Explore INX">
          <p className="inx-about-eyebrow">MORE THAN ONE WAY TO EXPRESS YOURSELF.</p>
          <div className="inx-about-service-grid">
            <a href="/#artists"><h2>TATTOOS.</h2><p>Find an artist and explore their style.</p><span>THE ARTISTS</span></a>
            <a href="/#piercing"><h2>PIERCINGS.</h2><p>Explore body piercing with Zoey Levi.</p><span>PIERCING</span></a>
            <a href="/#coffee"><h2>COFFEE.</h2><p>Discover INX Coffee Co. and speciality coffee.</p><span>INX COFFEE CO.</span></a>
          </div>
        </section>
        <section className="inx-about-visit"><div><p className="inx-about-eyebrow">FIND US IN LINCOLN</p><h2>COME AS<br />YOU ARE.</h2></div><div><p>137 High Street, Lincoln, LN5 7PJ.<br />Walk-ins welcome, subject to artist availability.</p><a className="inx-about-cta" href="/#book">BOOK A TATTOO</a></div></section>
      </main>
      <InxFooter homeHref="/" />
    </>
  );
}
