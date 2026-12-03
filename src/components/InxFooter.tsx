import Image from 'next/image';
import Link from 'next/link';
const studioInstagram = 'https://www.instagram.com/inxtattoostudio/';
const phone = process.env.NEXT_PUBLIC_INX_PHONE;
const email = process.env.NEXT_PUBLIC_INX_EMAIL;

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
            <a href={`${homeHref}#work`}>Tattoo work</a>
            <a href={`${homeHref}#piercing`}>Piercings</a>
            <a href={`${homeHref}#coffee`}>INX Coffee Co.</a>
            <Link href="/careers">Join the team</Link>
          </nav>
          <nav aria-label="Stories and socials">
            <h3>Off the skin</h3>
            <a href={studioInstagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.instagram.com/inxtattoostudio/p/Df3A1RMCC3n/" target="_blank" rel="noreferrer">Meet the team</a>
            <a href="https://www.instagram.com/inxcoffeeco/" target="_blank" rel="noreferrer">Coffee stories</a>
            <a href="https://www.instagram.com/stories/highlights/18105765298673922/" target="_blank" rel="noreferrer">DA RULES</a>
            <a href={`${homeHref}#book`}>Book a tattoo</a>
          </nav>
          <div className="inx-footer-contact">
            <h3>Find us</h3>
            <address>137 High Street<br />Lincoln, LN5 7PJ<br />United Kingdom</address>
            <a href="https://www.google.com/maps/search/?api=1&query=INX+Tattoo+Studio+137+High+Street+Lincoln" target="_blank" rel="noreferrer">Get directions</a>
            <h3 className="inx-footer-contact-label">Get in touch</h3>
            {phone && <a href={'tel:' + phone.replace(/[^+\d]/g, '')}>{phone}</a>}
            {email && <a href={'mailto:' + email}>{email}</a>}
            <a href={studioInstagram} target="_blank" rel="noreferrer">@inxtattoostudio</a>
            <a href="https://ig.me/m/inxtattoostudio" target="_blank" rel="noreferrer">Message the studio</a>
          </div>
        </div>
        <div className="inx-footer-mark">
          <a href="#top" aria-label="INX, return to top"><Image src="/inx-logo.svg" width={1024} height={474} alt="INX" unoptimized /></a>
          <span>TATTOO STUDIO<br />LINCOLN, UK</span>
        </div>
        <div className="inx-footer-bottom"><span>© {new Date().getFullYear()} INX TATTOO STUDIO</span><span>INK / METAL / COFFEE</span><a href="#top">BACK TO TOP</a></div>
      </div>
    </footer>
  );
}
