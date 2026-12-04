import Image from 'next/image';
import Link from 'next/link';
const studioInstagram = 'https://www.instagram.com/inxtattoostudio/';
const phone = process.env.NEXT_PUBLIC_INX_PHONE;
const email = process.env.NEXT_PUBLIC_INX_EMAIL || 'inxtattooltd@gmail.com';
const studioFacebook = 'https://www.facebook.com/109489147257784';

function ContactIcon({ kind }: { kind: "instagram" | "email" | "phone" | "facebook" }) {
  return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === "instagram" ? <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" /></> : kind === "facebook" ? <path fill="currentColor" stroke="none" d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8H18V2.4c-.4-.1-1.6-.4-3-.4-3 0-5 1.8-5 5.1v2.4H7V13h3v9z" /> : kind === "email" ? <><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m4 7 8 6 8-6" /></> : <path d="M7 3H4.5C3.7 3 3 3.7 3 4.5 3 13.6 10.4 21 19.5 21c.8 0 1.5-.7 1.5-1.5V17l-5-2-2 2a14.2 14.2 0 0 1-7-7l2-2-2-5Z" />}
  </svg>;
}

export default function InxFooter({ homeHref = "" }: { homeHref?: string } = {}) {
  return (
    <footer className="inx-print-footer" aria-label="INX studio information">
      <div className="inx-print-edge" aria-hidden="true" />
      <div className="inx-footer-sheet">
        <div className="inx-footer-intro">
          <p className="inx-footer-kicker">LINCOLN / INDEPENDENT TATTOO STUDIO</p>
          <h2>NOT YOUR<br /><em>AVERAGE TEAM.</em></h2>
          <p>Different hands, different styles. Tattoos, piercings and speciality coffee. A place to make your own mark.</p>
          <a href={`${homeHref}#book`} className="inx-footer-cta">MAKE IT YOURS</a>
        </div>
        <div className="inx-footer-directory">
          <nav aria-label="Explore INX">
            <h3>The studio</h3>
            <Link href="/who-we-are">Who TF are we?</Link>
            <a href={`${homeHref}#artists`}>The artists</a>
            <Link href="/gallery">Tattoo work</Link>
            <Link href="/tattoos">Styles &amp; pricing</Link>
            <Link href="/piercing">Piercings</Link>
            <Link href="/coffee">INX Coffee Co.</Link>
            <Link href="/careers">Join the team</Link>
          </nav>
          <nav aria-label="Stories and socials">
            <h3>Off the skin</h3>
            <a href="https://www.instagram.com/inxtattoostudio/p/Df3A1RMCC3n/" target="_blank" rel="noreferrer">Meet the team</a>
            <Link href="/coffee">Coffee stories</Link>
            <Link href="/da-rules">DA RULES</Link>
            <a href={`${homeHref}#book`}>Book a tattoo</a>
          </nav>
          <div className="inx-footer-contact">
            <h3>Find us</h3>
            <div className="inx-footer-locations">
              <address><a href="https://www.google.com/maps/search/?api=1&query=137+High+Street+Lincoln+LN5+7PJ+UK" target="_blank" rel="noreferrer">137 High Street<br />Lincoln, LN5 7PJ</a></address>
              <address><a href="https://www.google.com/maps/search/?api=1&query=373-374+High+Street+Lincoln+LN5+7RU+UK" target="_blank" rel="noreferrer">373–374 High Street<br />Lincoln, LN5 7RU</a></address>
              <small>Confirm your appointment location with your artist.</small>
            </div>
            <h3 className="inx-footer-contact-label">Get in touch</h3>
            <div className="inx-footer-contact-icons" aria-label="Studio contact methods">
              <a href={studioInstagram} target="_blank" rel="noreferrer" aria-label="INX on Instagram" title="Instagram"><ContactIcon kind="instagram" /></a>
              <a href={studioFacebook} target="_blank" rel="noreferrer" aria-label="INX on Facebook" title="Facebook"><ContactIcon kind="facebook" /></a>
              {email ? <a href={'mailto:' + email} aria-label="Email INX" title={email}><ContactIcon kind="email" /></a> : <span aria-label="Email not yet confirmed" title="Email not yet confirmed"><ContactIcon kind="email" /></span>}
              {phone ? <a href={'tel:' + phone.replace(/[^+\d]/g, '')} aria-label="Call INX" title={phone}><ContactIcon kind="phone" /></a> : <span aria-label="Phone number not yet confirmed" title="Phone number not yet confirmed"><ContactIcon kind="phone" /></span>}
            </div>
            {email && <a href={'mailto:' + email}>{email}</a>}
            {phone && <a href={'tel:' + phone.replace(/[^+\d]/g, '')}>{phone}</a>}
          </div>
        </div>
        <div className="inx-footer-mark">
          <a href="#top" aria-label="INX, return to top"><Image src="/inx-logo.svg" width={1024} height={474} alt="INX" unoptimized /></a>
          <span>TATTOO STUDIO<br />LINCOLN, UK</span>
        </div>
        <div className="inx-footer-bottom"><span>© {new Date().getFullYear()} INX TATTOO STUDIO</span><a className="inx-designer-credit" href="https://fearme.xyz" target="_blank" rel="noreferrer">Designed by <strong>Femi</strong></a><a href="#top">BACK TO TOP</a></div>
      </div>
    </footer>
  );
}
