import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import InxFooter from '@/components/InxFooter';
import '@/components/inx.css';
import './tattoos.css';

export const metadata: Metadata = {
 title: 'Tattoo styles & pricing | INX Tattoo Studio, Lincoln',
 description: 'Find your tattoo style, compare published artist session rates and enquire directly with INX artists in Lincoln.',
 robots: { index: false, follow: false },
};

const artists = [
 {id:'matt',name:'Matt Egan',styles:'Black & grey, neo-traditional, realism, geometric',url:'https://www.getink.app/artists/mattegantattoo',rates:[['Day · up to 5 hours','£450'],['Long day · up to 8 hours','£600'],['Tap-out session','£750']]},
 {id:'victoria',name:'Victoria Egan',styles:'Traditional, neo-traditional, watercolour, fine line',url:'https://ig.me/m/victoriaegantattoo',rates:[]},
 {id:'naomi',name:'Naomi Pigott',styles:'Floral, ornamental, feminine, pop culture',url:'https://www.getink.app/artists/naomi.inx',rates:[['Half day','£200'],['Day rate','£300']]},
 {id:'luke',name:'Luke Washington',styles:'Large scale, black & grey, traditional',url:'mailto:inxtattooltd@gmail.com?subject=Tattoo%20enquiry%20for%20Luke',rates:[]},
 {id:'miki',name:'Miki Peach',styles:'Geometric, fine line, feminine designs',url:'https://www.getink.app/artists/mikipeachtattoo',rates:[['Half day · 3 hours','£200'],['Day · 11am–4:30pm','£350'],['Selected repeatable flash designs','£50']]},
 {id:'zoey',name:'Zoey Levi',styles:'Realism, blackwork, fine line, script',url:'mailto:inxtattooltd@gmail.com?subject=Tattoo%20enquiry%20for%20Zoey',rates:[]},
 {id:'todd',name:'Todd',styles:'Black & grey, Greek mythology, Japanese',url:'https://www.getink.app/artists/todds_ink',rates:[['Minimum charge','£60'],['Half day · 10am–2pm','£175'],['Full day · 10am–4pm','£300']]},
 {id:'bugz',name:'Lily May / Bugz',styles:'Large scale, black & grey, insects, gothic architecture',url:'mailto:inxtattooltd@gmail.com?subject=Tattoo%20enquiry%20for%20Bugz',rates:[]},
] as const;
const styles = [
 ['Black & grey / realism','Tonal shading, contrast and depth.',['matt','zoey','luke','todd','bugz']],
 ['Fine line','Delicate lines and restrained detail.',['victoria','miki','zoey']],
 ['Traditional / neo-traditional','Bold composition and illustrative forms.',['matt','victoria','luke']],
 ['Blackwork','Strong black ink and expressive silhouettes.',['zoey']],
 ['Geometric','Pattern, symmetry and precise forms.',['matt','miki']],
 ['Floral / ornamental','Botanical shapes and decorative linework.',['naomi','bugz']],
 ['Japanese-inspired','Distinctive motifs and flowing compositions.',['todd']],
 ['Large scale','Sleeves, back pieces and larger compositions.',['matt','luke','bugz']],
 ['Watercolour / pop culture / script','Colour, character and lettering-led work.',['victoria','naomi','zoey']],
] as const;

export default function TattooStylesPage(){
 return <>
  <Header homeHref="/" skipTarget="#tattoo-styles" />
  <main id="top" className="inx-tattoo-guide">
   <section id="tattoo-styles" className="inx-guide-hero">
    <div><p className="inx-guide-kicker">TATTOOS / LINCOLN / INX</p><h1>FIND YOUR<br/><span>STYLE.</span></h1><p className="inx-guide-lead">Different hands. Different marks.</p><p>Find the approach that feels like you. Explore the artists' specialties and their published session guides, then take your idea straight to the right person.</p><div className="inx-guide-actions"><a href="#style-index">EXPLORE STYLES</a><a href="#session-prices">SESSION PRICES</a></div></div>
    <div className="inx-guide-collage"><figure><Image src="/images/inx/gallery/work-13.webp" alt="Large-scale back tattoo from the INX gallery" fill sizes="(max-width: 767px) 60vw, 28vw" priority /></figure><figure><Image src="/images/inx/gallery/work-05.webp" alt="Ornamental floral sleeve from the INX gallery" fill sizes="(max-width: 767px) 40vw, 19vw" /></figure><span>YOUR SKIN.<br/>YOUR CALL.</span></div>
   </section>
   <section id="style-index" className="inx-guide-index">
    <header><div><p className="inx-guide-kicker">THE STYLE INDEX</p><h2>Not one kind of <em>ink.</em></h2></div><Link href="/gallery">VIEW THE FULL GALLERY</Link></header>
    <div className="inx-guide-styles">{styles.map(([name,description,ids])=><article key={name}><h3>{name}</h3><p>{description}</p><div className="inx-guide-artist-links">{ids.map(id=>{const artist=artists.find(a=>a.id===id)!;return <a key={id} href={'#rate-'+id}>{artist.name}</a>})}</div></article>)}</div>
   </section>
   <section id="session-prices" className="inx-guide-rates">
    <header><div><p className="inx-guide-kicker">THE MONEY / THE TIME</p><h2>What will it <em>cost?</em></h2></div><p>Every piece is different. These are individual artist guides, not studio-wide fixed prices. Confirm the final quote, availability and location before paying a booking fee.</p></header>
    <div className="inx-guide-rate-grid">{artists.map(artist=><article id={'rate-'+artist.id} key={artist.id}><h3>{artist.name}</h3><p>{artist.styles}</p>{artist.rates.length ? <><dl>{artist.rates.map(([label,price])=><div key={label}><dt>{label}</dt><dd>{price}</dd></div>)}</dl><small>Published Get Ink price guide · checked 4 Dec 2026</small></>:<p className="inx-guide-quote">Individual quote required. No verified public session price.</p>}<a className="inx-guide-enquire" href={artist.url} {...(artist.url.startsWith('https:')?{target:'_blank',rel:'noreferrer'}:{})}>{artist.rates.length?'CHECK BOOKING PROFILE':'REQUEST A QUOTE'}</a></article>)}</div>
    <p className="inx-guide-note">Rates may change; some diaries may be closed. Selected flash prices apply only to the listed designs, not every small tattoo. Contact INX if you need help choosing an artist.</p>
   </section>
   <section className="inx-guide-end"><div><h2>Bring the idea.</h2><p>Tell us what you want, where you want it, and roughly how big. Reference images help.</p></div><Link href="/#artists">MEET THE ARTISTS</Link><a href="mailto:inxtattooltd@gmail.com">EMAIL THE STUDIO</a></section>
  </main><InxFooter homeHref="/" />
 </>;
}
