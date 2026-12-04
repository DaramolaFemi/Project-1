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
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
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
              <svg viewBox="0 0 400 860" preserveAspectRatio="none" focusable="false">
                <path fill="#ffd500" d="M-80-90H480V573C453 619 464 719 432 755C414 776 395 708 376 744C355 783 373 849 346 876C316 900 314 813 290 803C265 792 259 854 235 868C207 884 199 799 173 785C145 766 150 840 125 852C95 865 91 747 65 743C40 740 53 807 23 794C-6 782 6 724-23 718L-80 730Z"/>
                <path fill="#e1b800" opacity=".55" d="M-20 593C71 632 80 711 155 675S272 707 307 636S374 594 425 629V-30H-20Z"/>
                <g fill="#ffd500"><ellipse cx="22" cy="844" rx="13" ry="26" transform="rotate(-18 22 844)"/><ellipse cx="94" cy="894" rx="8" ry="19"/><ellipse cx="278" cy="914" rx="16" ry="26"/><circle cx="380" cy="819" r="7"/><circle cx="55" cy="826" r="4"/></g>
                <g fill="#0b0b0b" opacity=".8"><path d="M334 20c-37 13-58 52-20 65 22 8 17-29 45-33 24-4 16-47-25-32Z"/><circle cx="281" cy="43" r="7"/><circle cx="373" cy="99" r="5"/><circle cx="308" cy="111" r="3"/><path d="M51 234c-18 8-16 24 0 23s21-24 0-23Z"/></g>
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
