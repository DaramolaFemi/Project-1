import Image from 'next/image';
import Link from 'next/link';
import './inx-coffee.css';

const photographs = [
  { file: '05-hot-and-iced-coffee.webp', title: 'Hot or iced', alt: 'Hot and iced coffee drinks from INX Coffee Co.' },
  { file: '06-iced-latte.webp', title: 'Over ice', alt: 'Iced latte' },
  { file: '07-chocolate-cookie.webp', title: 'Something sweet', alt: 'Chocolate cookie' },
  { file: '01-protein-smoothies.webp', title: 'A different kind of fuel', alt: 'Protein smoothies' },
  { file: '08-chocolate-brownies.webp', title: 'Chocolate fix', alt: 'Chocolate brownies' },
  { file: '02-coffee-and-matcha-signs.webp', title: 'Coffee & matcha', alt: 'Coffee and matcha signs at INX' },
  { file: '04-syrup-selection.webp', title: 'Make it yours', alt: 'Selection of drink syrups' },
  { file: '03-coffee-cup-station.webp', title: 'Behind the counter', alt: 'Coffee cup station at INX' },
] as const;

function CoffeePhoto({ index, className = '', priority = false }: { index: number; className?: string; priority?: boolean }) {
  const photo = photographs[index];
  return <figure className={`inx-coffee-photo ${className}`}><div className="inx-coffee-image"><Image src={'/images/inx/coffee/' + photo.file} alt={photo.alt} fill sizes="(max-width: 767px) 85vw, 45vw" priority={priority} /></div><figcaption>{photo.title}</figcaption></figure>;
}

export default function InxCoffee({ full = false }: { full?: boolean } = {}) {
  return (
    <section id="coffee" className={`inx-coffee${full ? ' inx-coffee-full' : ''}`} aria-labelledby="inx-coffee-title">
      <div className="inx-coffee-inner">
        {full && <Link href="/#coffee" className="inx-coffee-back">BACK TO THE STUDIO</Link>}
        <div className="inx-coffee-opening">
          <div className="inx-coffee-copy">
            <p className="inx-coffee-kicker"><span aria-hidden="true" /> INX COFFEE CO. / LINCOLN</p>
            {full ? <h1 id="inx-coffee-title">INK MEETS<br /><em>coffee.</em></h1> : <h2 id="inx-coffee-title">INK MEETS<br /><em>coffee.</em></h2>}
            <p className="inx-coffee-lead">A little less ink.<br />A little more caffeine.</p>
            <p>Speciality coffee, something sweet and a moment to yourself. Discover the other side of INX.</p>
            {!full && <Link className="inx-coffee-cta" href="/coffee">EXPLORE INX COFFEE CO.</Link>}
            {full && <a className="inx-coffee-cta" href="#coffee-collection">SEE WHAT'S POURING</a>}
          </div>
          <div className="inx-coffee-composition">
            <div className="inx-coffee-ring" aria-hidden="true" />
            <span className="inx-coffee-backtype" aria-hidden="true">BREW.</span>
            <CoffeePhoto index={0} className="inx-coffee-main" priority={full} />
            <CoffeePhoto index={1} className="inx-coffee-small" />
            <CoffeePhoto index={2} className="inx-coffee-treat" />
            <div className="inx-coffee-stamp" aria-hidden="true"><span className="inx-coffee-stamp-copy">GOOD<br />TO THE<br /><em>last drop.</em></span></div>
          </div>
        </div>
        <div className="inx-coffee-strip"><span>HOT.</span><span>ICED.</span><span>SOMETHING SWEET.</span><span>INX COFFEE CO.</span></div>
        {full && <>
          <section id="coffee-collection" className="inx-coffee-collection" aria-labelledby="coffee-collection-title">
            <header><div><p className="inx-coffee-kicker">THE OTHER SIDE OF INX</p><h2 id="coffee-collection-title">More than <em>a brew.</em></h2></div><p>From coffee and matcha to smoothies and chocolate treats, take a closer look at INX Coffee Co.</p></header>
            <div className="inx-coffee-grid">
              {[3, 5, 4, 6, 7].map(index => <CoffeePhoto key={index} index={index} className={'inx-coffee-piece-' + index} />)}
            </div>
          </section>
          <div className="inx-coffee-end"><div><p className="inx-coffee-kicker">INK / METAL / COFFEE</p><h2>Make time for <em>good things.</em></h2><p>Explore the studio, meet the artists and discover what makes INX different.</p></div><Link href="/who-we-are" className="inx-coffee-cta">GET TO KNOW INX</Link></div>
        </>}
      </div>
    </section>
  );
}
