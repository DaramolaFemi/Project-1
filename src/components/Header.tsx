'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import './header.css';

const destinations = [
  { id: 'artists', label: 'Artists' },
  { id: 'work', label: 'Tattoos' },
  { id: 'piercing', label: 'Piercing' },
  { id: 'coffee', label: 'Coffee' },
] as const;

export default function Header({ homeHref = "", skipTarget = "#studio", currentPage }: { homeHref?: string; skipTarget?: string; currentPage?: "careers" } = {}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [logoPressed, setLogoPressed] = useState(false);
  const logoTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const brand = useRef<HTMLAnchorElement>(null);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    let pending = false;
    const update = () => {
      pending = false;
      setScrolled(window.scrollY > 32);
      const position = window.innerHeight * .43;
      const current = [...destinations.map(item => item.id), 'book']
        .find(id => {
          const bounds = document.getElementById(id)?.getBoundingClientRect();
          return bounds ? bounds.top <= position && bounds.bottom > position : false;
        });
      setActive(current ?? '');
    };
    const schedule = () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(update);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
      schedule();
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const firstLink = navigation.current?.querySelector<HTMLAnchorElement>('.nav-link');
    if (navigation.current) navigation.current.scrollTop = 0;
    firstLink?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = [
        brand.current,
        ...Array.from(navigation.current?.querySelectorAll<HTMLAnchorElement>('a[href]') ?? []),
        toggle.current,
      ].filter((element): element is HTMLAnchorElement | HTMLButtonElement => Boolean(element));
      if (!focusable.length) return;

      const current = focusable.indexOf(document.activeElement as HTMLAnchorElement);
      if (event.shiftKey && current <= 0) {
        event.preventDefault();
        focusable[focusable.length - 1].focus();
      } else if (!event.shiftKey && current === focusable.length - 1) {
        event.preventDefault();
        focusable[0].focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  useEffect(() => () => {
    if (logoTimer.current !== null) clearTimeout(logoTimer.current);
  }, []);

  const pressLogo = (event: MouseEvent<HTMLAnchorElement>) => {
    closeMenu();
    if (!window.matchMedia('(max-width: 767px)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        event.detail === 0 || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const destination = new URL(event.currentTarget.href);
    const samePage = destination.pathname === window.location.pathname &&
      destination.search === window.location.search && destination.origin === window.location.origin;

    if (logoTimer.current !== null) clearTimeout(logoTimer.current);
    setLogoPressed(true);
    if (!samePage) event.preventDefault();
    logoTimer.current = setTimeout(() => {
      logoTimer.current = null;
      setLogoPressed(false);
      if (!samePage) window.location.assign(destination.href);
    }, 460);
  };

  return (
    <>
      <a className="skip-link" href={skipTarget}>Skip introduction</a>
      <header className={`site-header inx-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-menu-open' : ''}`}>
        <div className="header-frame">
          <a ref={brand} className="wordmark" href={`${homeHref}#top`} aria-label="INX Tattoo Studio, return to top" onClick={pressLogo}>
            <span className={`inx-logo-stage${logoPressed ? " is-pressed" : ""}`}><Image className="inx-logo" src="/inx-logo-navbar.svg" width={156} height={72} alt="INX" priority unoptimized /></span><span className="inx-logo-caption">TATTOO STUDIO<br />LINCOLN, UK</span>
          </a>

          <nav ref={navigation} id="main-navigation" aria-label="Main navigation" className={open ? 'navigation is-open' : 'navigation'}>
            {open && <div className="inx-menu-ink-wash" aria-hidden="true">
              <svg viewBox="0 0 220 240" focusable="false">
                <path fill="#ffd500" d="M107 49C117 45 124 32 132 20C140 8 145 14 140 29L133 48C148 54 165 45 182 42C192 40 198 46 188 53L164 70C175 80 185 84 197 89C211 95 207 104 194 102L169 100C167 118 155 126 148 136C139 148 153 172 145 182C137 193 131 178 128 164L120 143C109 150 103 150 94 146L79 167C70 179 61 172 67 158L75 137C62 132 60 119 45 116L22 118C8 119 8 110 20 105L48 94C43 81 36 73 28 68C16 60 22 52 35 57L61 68C71 54 88 55 96 45L96 29C95 18 104 15 106 28Z"/>
                <path fill="#0b0b0b" d="M109 64C123 67 135 58 146 67C157 77 146 87 152 98C159 111 143 117 132 120C119 124 120 142 110 139C102 136 105 125 96 124C79 126 66 112 72 98C75 91 59 86 69 79C78 73 85 82 95 73Z"/>
                <g fill="#ffd500"><ellipse cx="181" cy="28" rx="4" ry="8" transform="rotate(39 181 28)"/><circle cx="55" cy="34" r="5"/><ellipse cx="202" cy="68" rx="6" ry="3"/><circle cx="31" cy="143" r="4"/><ellipse cx="161" cy="169" rx="5" ry="10"/><ellipse cx="111" cy="190" rx="4" ry="12"/><circle cx="91" cy="212" r="3"/><circle cx="153" cy="208" r="3"/></g>
                <g fill="#0b0b0b"><circle cx="91" cy="59" r="3"/><circle cx="151" cy="127" r="4"/><ellipse cx="105" cy="151" rx="2" ry="7"/></g>
              </svg>
            </div>}
            <div className="nav-mobile-intro mono" aria-hidden="true">
              <span>THE INX DIRECTORY</span>
              <span>NOT YOUR AVERAGE TEAM</span>
            </div>
            <div className="nav-links">
              <a className="nav-link inx-nav-mobile-only" href="/who-we-are" onClick={closeMenu}><span className="nav-name">Who TF are we?</span></a>
              {destinations.map(({ id, label }) => (
                <a key={id} className="nav-link" href={`${homeHref}#${id}`} aria-current={active === id ? 'location' : undefined} onClick={closeMenu}>
                  <span className="nav-name">{label}</span>
                </a>
              ))}
              <a className="nav-link inx-nav-mobile-only" href="/tattoos" onClick={closeMenu}><span className="nav-name">Styles &amp; pricing</span></a>
              <a className="nav-link" href="/careers" aria-current={currentPage === "careers" ? "page" : undefined} onClick={closeMenu}><span className="nav-name">Careers</span></a>
            </div>
            <a className="nav-book nav-book-mobile" href={`${homeHref}#book`} aria-label="Start a tattoo enquiry" onClick={closeMenu}>
              <span className="inx-menu-ticket-copy"><small>YOUR NEXT MARK / INX</small><strong>MAKE IT YOURS.</strong><span>Book a tattoo</span></span>
              <span className="inx-menu-ticket-stub" aria-hidden="true"><span>BOOK<br />IN.</span></span>
            </a>
            <div className="nav-mobile-foot mono" aria-hidden="true">
              <span>TATTOOS / PIERCINGS / COFFEE</span><span>WALK-INS WELCOME</span>
            </div>
          </nav>

          <a className="nav-book nav-book-desktop" href={`${homeHref}#book`} aria-label="Start a tattoo enquiry" aria-current={active === 'book' ? 'location' : undefined}>
            <span className="inx-book-cover"><small>INX / APPOINTMENTS</small><strong>BOOK</strong></span><span className="inx-book-pages" aria-hidden="true" />
          </a>
          <div className="inx-mobile-quick-links" inert={open}>
            <a href={`${homeHref}#coffee`} aria-current={active === 'coffee' ? 'location' : undefined}>INX Coffee Co.</a>
            <a href={`${homeHref}#piercing`} aria-current={active === 'piercing' ? 'location' : undefined}>Piercing</a>
          </div>
          <button
            ref={toggle}
            type="button"
            className={open ? 'menu-toggle is-open' : 'menu-toggle'}
            aria-expanded={open}
            aria-controls="main-navigation"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen(value => !value)}
          >
            <span className="menu-mark" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </header>
    </>
  );
}
