'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type UIEvent } from 'react';

type Artist = { name: string; first: string; handle: string; styles: readonly string[]; accent: string; ink: string; motif: string; booking: string; portrait?: string; bio?: string; role?: string; bookingLabel?: string };
const artists: readonly Artist[] = [
  { name: 'Matt Egan', first: 'MATT', handle: 'mattegantattoo', styles: ['Black & grey', 'Realism', 'Neo-traditional', 'Geometric', 'Stippling'], accent: '#ffd500', ink: '#111', motif: 'M', booking: 'https://www.getink.app/artists/mattegantattoo', portrait: '/images/inx/artists/matt-egan.webp', role: 'CO-OWNER / TATTOO ARTIST', bio: 'Black and grey neo-traditional, realism and geometric work, from small designs to full bodysuits. Colour enquiries welcome.', bookingLabel: 'ENQUIRE WITH MATT' },
  { name: 'Victoria Egan', first: 'VICTORIA', handle: 'victoriaegantattoo', styles: ['Neo-traditional', 'Traditional', 'Watercolour', 'Fine line'], accent: '#ed96b3', ink: '#17110f', motif: 'V', booking: 'https://ig.me/m/victoriaegantattoo', portrait: '/images/inx/artists/victoria-egan.webp', role: 'CO-OWNER / TATTOO ARTIST', bio: 'Delicate, feminine and custom tattoos, with a love of traditional, neo-traditional, watercolour and fine-line work.', bookingLabel: 'DM VICTORIA TO BOOK' },
  { name: 'Naomi Pigott', first: 'NAOMI', handle: 'naomi.inx_', styles: ['Florals', 'Ornamental', 'Feminine designs', 'Pop culture'], accent: '#e8c4d7', ink: '#4e183a', motif: 'N', booking: 'https://www.getink.app/artists/naomi.inx', portrait: '/images/inx/artists/naomi-pigott.webp', bio: 'Florals, ornamental tattoos and feminine designs, with a love of character-inspired and pop culture pieces.', bookingLabel: 'BOOK WITH NAOMI' },
  { name: 'Luke Washington', first: 'LUKE', handle: 'washingtonink', styles: ['Large scale', 'Black & grey', 'Traditional'], accent: '#e1d5bb', ink: '#151515', motif: 'L', booking: '', portrait: '/images/inx/artists/luke-washington.webp', bio: 'Large-scale tattoo work, black and grey and traditional designs.' },
  { name: 'Miki Peach', first: 'MIKI', handle: 'mikipeachtattoo', styles: ['Geometric', 'Fine line', 'Feminine designs'], accent: '#9fbcab', ink: '#15251e', motif: 'M', booking: 'https://www.getink.app/artists/mikipeachtattoo', portrait: '/images/inx/artists/miki-peach.webp', bio: 'Geometric and fine-line tattoos, with a love of feminine designs.' },
  { name: 'Zoey Levi', first: 'ZOEY', handle: 'zoeylevi_tattoo', styles: ['Realism', 'Blackwork', 'Fine line', 'Script', 'Piercing'], accent: '#392b25', ink: '#f2d092', motif: 'Z', booking: '', portrait: '/images/inx/artists/zoey-levi.webp', bio: 'Tattoo artist and piercer specialising in black and grey realism, blackwork, fine line and script.' },
  { name: 'Todd', first: 'TODD', handle: 'todds_ink', styles: ['Black & grey', 'Greek mythology', 'Japanese'], accent: '#4d784d', ink: '#fff4d8', motif: 'T', booking: 'https://www.getink.app/artists/todds_ink', portrait: '/images/inx/artists/todd.webp' },
  { name: 'Lily May / Bugz', first: 'BUGZ', handle: 'bugz_tattoo', styles: ['Large scale', 'Black & grey', 'Insects', 'Gothic architecture'], accent: '#2a2927', ink: '#f4f1e9', motif: 'B', booking: '' },
] as const;

export default function InxArtistCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const frame = useRef(0);
  const [atEnd, setAtEnd] = useState(false);

  function stops(el: HTMLDivElement) {
    const cards = Array.from(el.children) as HTMLElement[];
    const first = cards[0]?.offsetLeft ?? 0;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    const positions = cards.map(card => Math.min(max, Math.max(0, card.offsetLeft - first)));
    return { positions, max };
  }

  function sync(el: HTMLDivElement) {
    const { positions, max } = stops(el);
    const left = Math.max(0, Math.min(max, el.scrollLeft));
    const end = left >= max - 2;
    let nearest = 0;
    let distance = Infinity;
    positions.forEach((position, i) => {
      const d = Math.abs(position - left);
      if (d < distance) { nearest = i; distance = d; }
    });
    setIndex(end && max > 2 ? artists.length - 1 : nearest);
    setAtEnd(end);
  }

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const resize = () => sync(el);
    resize();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : undefined;
    observer?.observe(el);
    window.addEventListener('resize', resize);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  function move(step: number) {
    const el = track.current;
    if (!el) return;
    const { positions, max } = stops(el);
    const left = Math.max(0, Math.min(max, el.scrollLeft));
    const unique = positions.filter((position, i) => i === 0 || position - positions[i - 1] > 1);
    const target = step > 0 ? unique.find(position => position > left + 2) ?? max
      : [...unique].reverse().find(position => position < left - 2) ?? 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: target, behavior: reduced ? 'auto' : 'smooth' });
  }

  function onScroll(event: UIEvent<HTMLDivElement>) {
    const el = event.currentTarget;
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      sync(el);
    });
  }
  return (
    <div className="inx-artist-carousel">
      <div className="inx-artist-heading">
        <p className="inx-studio-eyebrow">MEET THE ARTISTS</p>
        <h2 id="inx-artists-title">DIFFERENT HANDS.<br /><em>Different marks.</em></h2>
        <p>Find the person whose work speaks to you. Explore their styles and get to know the artist before you book.</p>
      </div>
      <div className="inx-flash-track" ref={track} onScroll={onScroll} role="region" aria-label="Artist profiles, scroll or use next and previous to explore" tabIndex={0}>
        {artists.map((artist) => (
          <article key={artist.handle} className="inx-flash-card" style={{ backgroundColor: artist.accent, color: artist.ink }}>
            {artist.portrait ? (
              <div className={`inx-flash-art inx-flash-portrait inx-portrait-${artist.first.toLowerCase()}`}>
                <Image src={artist.portrait} alt={`${artist.name}, INX tattoo artist`} fill sizes="(max-width: 767px) 76vw, (max-width: 1050px) 28vw, 25vw" />
                <span className="inx-flash-portrait-tag" aria-hidden="true">{artist.first}</span>
              </div>
            ) : (
              <div className="inx-flash-art" aria-hidden="true">
                <span className="inx-flash-orbit" /><span className="inx-flash-orbit inx-flash-orbit-two" /><span className="inx-flash-initial">{artist.motif}</span>
                <span className="inx-flash-word">{artist.first}</span>
                <span className="inx-flash-inkmark">INX</span>
              </div>
            )}
            <div className="inx-flash-info">
              <p className="inx-flash-role">{artist.role ?? (artist.handle === 'zoeylevi_tattoo' ? 'TATTOO ARTIST / PIERCER' : 'RESIDENT ARTIST')}</p>
              <h3>{artist.name}</h3>
              {artist.bio && <p className="inx-flash-bio">{artist.bio}</p>}
              <ul aria-label={artist.name + ' preferred styles'}>{artist.styles.map(style => <li key={style}>{style}</li>)}</ul>
              <div className="inx-flash-links">
                <a className="inx-flash-portfolio" href={'https://www.instagram.com/' + artist.handle + '/'} target="_blank" rel="noreferrer">VIEW PORTFOLIO</a>
                {artist.booking && <a className="inx-flash-book" href={artist.booking} target="_blank" rel="noreferrer">{artist.bookingLabel ?? ('BOOK WITH ' + artist.first)}</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="inx-flash-controls">
        <p aria-live="polite">{artists[index].name}<span className="inx-flash-mobile-hint">SWIPE TO EXPLORE</span><span className="inx-flash-desktop-hint">SCROLL TO EXPLORE</span></p>
        <div className="inx-flash-navigation">
          <button type="button" disabled={index === 0} onClick={() => move(-1)} aria-label="Previous artist">PREV</button>
          <button type="button" disabled={atEnd} onClick={() => move(1)} aria-label="Next artist">NEXT</button>
        </div>
      </div>
      <div className="inx-flash-progress" aria-hidden="true"><span style={{ width: ((index + 1) / artists.length * 100) + '%' }} /></div>
    </div>
  );
}
