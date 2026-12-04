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
            <div className="nav-mobile-intro mono" aria-hidden="true">
              <span>THE INX DIRECTORY</span>
              <span>NOT YOUR AVERAGE TEAM</span>
            </div>
            <div className="nav-links">
              {destinations.map(({ id, label }) => (
                <a key={id} className="nav-link" href={`${homeHref}#${id}`} aria-current={active === id ? 'location' : undefined} onClick={closeMenu}>
                  <span className="nav-name">{label}</span>
                </a>
              ))}
              <a className="nav-link" href="/careers" aria-current={currentPage === "careers" ? "page" : undefined} onClick={closeMenu}><span className="nav-name">Careers</span></a>
            </div>
            <a className="nav-book nav-book-mobile" href={`${homeHref}#book`} aria-label="Start a tattoo enquiry" onClick={closeMenu}>
              <span>Book</span><span className="nav-book-mark" aria-hidden="true" />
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
