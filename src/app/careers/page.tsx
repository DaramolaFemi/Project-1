import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import InxFooter from '@/components/InxFooter';
import '@/components/inx.css';
import './careers.css';

export const metadata: Metadata = {
  title: 'Join the team | INX Tattoo Studio, Lincoln',
  description: 'Explore opportunities for tattoo artists, piercers, laser technicians and related creative professionals at INX in Lincoln.',
  robots: { index: false, follow: false },
};

const roles = [
  { title: 'Tattoo artists', detail: 'Bring your own artistic approach to an independent tattoo studio.' },
  { title: 'Piercer', detail: 'Get in touch about body piercing opportunities with INX.' },
  { title: 'Laser technician', detail: 'Enquire about joining the studio as a laser technician.' },
] as const;
const contact = 'https://ig.me/m/inxtattoostudio';

export default function Careers() {
  return (
    <>
      <Header homeHref="/" skipTarget="#careers-content" currentPage="careers" />
      <main id="top" className="inx-careers">
        <section className="inx-careers-hero" id="careers-content" aria-labelledby="careers-title">
          <div className="inx-careers-copy">
            <Link className="inx-careers-back" href="/">BACK TO INX</Link>
            <p className="inx-careers-kicker">INDEPENDENT STUDIO / LINCOLN, UK</p>
            <h1 id="careers-title">JOIN THE<br /><span>TEAM.</span></h1>
            <p className="inx-careers-lead">Not your average studio.<br />Not your average workplace.</p>
            <p>INX is expanding. Two studios close together in the centre of Lincoln, and more room for people who take pride in what they do.</p>
            <a className="inx-careers-button" href="#opportunities">EXPLORE OPPORTUNITIES</a>
          </div>
          <div className="inx-careers-art">
            <div className="inx-careers-poster" aria-hidden="true">
              <Image src="/inx-logo.svg" width={1024} height={474} alt="" />
              <span>MAKE ROOM<br />FOR MORE.</span>
              <small>LINCOLN / INX</small>
            </div>
            <figure className="inx-careers-photo"><Image src="/images/inx/neck-floral.webp" fill sizes="(max-width: 767px) 44vw, 24vw" alt="Floral tattoo work from INX" priority /></figure>
            <span className="inx-careers-stamp">TWO<br />STUDIOS.</span>
          </div>
        </section>
        <section id="opportunities" className="inx-careers-roles" aria-labelledby="roles-title">
          <div className="inx-careers-roles-head"><div><p className="inx-careers-kicker">THE RECRUITMENT ANNOUNCEMENT</p><h2 id="roles-title">MAKE YOUR <em>mark.</em></h2></div><p>INX has announced opportunities in these three areas. Contact the studio to check current availability and discuss working together.</p></div>
          <div className="inx-careers-list">
            {roles.map(role => <article key={role.title} className="inx-careers-role"><h3>{role.title}</h3><p>{role.detail}</p><a href={contact} target="_blank" rel="noreferrer" aria-label={'Enquire about ' + role.title.toLowerCase()}>ENQUIRE</a></article>)}
          </div>
          <div className="inx-careers-room"><h3>Room for something different.</h3><p>The studio also announced three separate rooms for people working in related industries who would like to work inside a tattoo studio. If that sounds like you, get in touch.</p></div>
        </section>
        <section className="inx-careers-contact" aria-labelledby="contact-title">
          <div><p className="inx-careers-kicker">LET'S TALK</p><h2 id="contact-title">GOOD WORK.<br />GOOD PEOPLE.</h2></div>
          <div><p>Already have your own client base? That's an advantage, not a requirement. INX highlights the central Lincoln location for access, visibility and parking.</p><p>Introduce yourself, tell the team what you do and share a link to your work or portfolio.</p><a className="inx-careers-button" href={contact} target="_blank" rel="noreferrer">MESSAGE INX</a><a className="inx-careers-instagram" href="https://www.instagram.com/inxtattoostudio/" target="_blank" rel="noreferrer">@inxtattoostudio</a></div>
        </section>
      </main>
      <InxFooter homeHref="/" />
    </>
  );
}
