import Image from 'next/image';
import Link from 'next/link';
import './inx-piercing.css';

const enquiry = 'https://ig.me/m/zoeylevi_piercing';
const questions = [
  { title: 'What can I get pierced?', text: 'Tell Zoey the placement you have in mind. She can confirm the options available and whether the piercing is suitable for your anatomy.' },
  { title: 'How much will it cost?', text: 'Ask for a quote for your chosen piercing and jewellery before making an appointment.' },
  { title: 'Do I need an appointment?', text: 'Contact Zoey to confirm availability before visiting the studio.' },
  { title: 'What about aftercare?', text: 'Discuss healing, jewellery changes and aftercare with your piercer. Follow the instructions provided for your individual piercing.' },
] as const;

export default function InxPiercing({ full = false }: { full?: boolean } = {}) {
  return (
    <section id="piercing" className={`inx-piercing${full ? ' inx-piercing-full' : ''}`} aria-labelledby="inx-piercing-title">
      <div className="inx-piercing-spread">
        <div className="inx-piercing-copy">
          {full && <Link className="inx-piercing-back" href="/#piercing">BACK TO INX</Link>}
          <p className="inx-piercing-kicker">INX / BODY PIERCING / LINCOLN</p>
          {full ? <h1 id="inx-piercing-title">MORE THAN<br /><em>ink.</em></h1> : <h2 id="inx-piercing-title">MORE THAN<br /><em>ink.</em></h2>}
          <p className="inx-piercing-lead">A little metal.<br />A lot of personality.</p>
          <p className="inx-piercing-description">From the first piercing to the next addition, make it your own. Explore body piercing with Zoey Levi at INX in Lincoln.</p>
          {full ? <a className="inx-piercing-cta" href={enquiry} target="_blank" rel="noreferrer">ENQUIRE WITH ZOEY</a> : <Link className="inx-piercing-cta" href="/piercing">EXPLORE PIERCING</Link>}
          <div className="inx-piercing-rule"><span>YOUR BODY. YOUR EXPRESSION.</span></div>
        </div>
        <div className="inx-piercing-art">
          <div className="inx-metal-type" aria-hidden="true">METAL</div>
          <div className="inx-piercing-orbit" aria-hidden="true" />
          <figure className="inx-piercing-photo">
            <Image src="/images/inx/piercing/septum.webp" alt="Close-up of a silver spiked septum ring" fill sizes="(max-width: 767px) 84vw, 43vw" quality={88} priority={full} />
            <figcaption>SEPTUM / THE DETAILS MATTER</figcaption>
          </figure>
          <span className="inx-piercing-stamp">NOT<br />THE<br />AVERAGE.</span>
        </div>
      </div>
      {full && <>
        <div className="inx-piercing-person">
          <div className="inx-piercing-portrait"><Image src="/images/inx/artists/zoey-levi.webp" alt="Zoey Levi, tattoo artist and body piercer" fill sizes="(max-width: 767px) 90vw, 38vw" /></div>
          <div className="inx-piercing-person-copy">
            <p className="inx-piercing-kicker">THE PERSON BEHIND THE NEEDLE</p>
            <h3>Meet <em>Zoey.</em></h3>
            <p>Zoey Levi is a tattoo artist and body piercer based in Lincoln. Bring your ideas, discuss placement and jewellery, and find out what works for you.</p>
            <a className="inx-piercing-cta" href={enquiry} target="_blank" rel="noreferrer">ASK ZOEY ABOUT PIERCING</a>
            <Link className="inx-piercing-textlink" href="/#artists">MEET THE INX ARTISTS</Link>
          </div>
        </div>
        <div className="inx-piercing-faq">
          <div><p className="inx-piercing-kicker">BEFORE YOU VISIT</p><h3>Good to <em>know.</em></h3><p>A few things to discuss before your appointment.</p></div>
          <div className="inx-piercing-questions">{questions.map(item => <details key={item.title}><summary>{item.title}</summary><p>{item.text}</p></details>)}</div>
        </div>
        <div className="inx-piercing-end"><div><p className="inx-piercing-kicker">LINCOLN / INX</p><h3>Make it yours.</h3></div><a className="inx-piercing-cta" href={enquiry} target="_blank" rel="noreferrer">START A CONVERSATION</a></div>
      </>}
    </section>
  );
}
