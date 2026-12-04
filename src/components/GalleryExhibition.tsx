'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

type Photo = { src: string; title: string; style: string };

export default function GalleryExhibition({ photos, full = false }: { photos: Photo[]; full?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const open = selected !== null;
  const visible = full ? photos : photos.slice(0, 6);
  const current = selected === null ? undefined : photos[selected];

  useEffect(() => {
    const element = dialog.current;
    if (!element || !open) return;
    if (!element.open) element.showModal();
    close.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      if (element.open) element.close();
      document.body.style.overflow = previousOverflow;
      trigger.current?.focus();
    };
  }, [open]);

  function move(step: number) {
    if (!photos.length) return;
    setSelected(index => index === null ? null : (index + step + photos.length) % photos.length);
  }

  return (
    <section id="work" className={`inx-gallery${full ? " inx-gallery-full" : ""}`} aria-labelledby="inx-gallery-title">
      <div className="inx-gallery-wrap">
        {full && <Link className="inx-gallery-back" href="/#work">BACK TO HOME</Link>}
        <header className="inx-gallery-heading">
          <div><p className="inx-gallery-kicker">THE WORK / ON SKIN</p><h2 id="inx-gallery-title">MADE TO<br /><em>leave a mark.</em></h2></div>
          <div><p>Different styles. Different stories. A collection of work from the INX studio.</p><span className="inx-gallery-label">{full ? `${photos.length} PHOTOGRAPHS / THE INX PORTFOLIO` : "THE INX PORTFOLIO"}</span></div>
        </header>
        <div className={`inx-gallery-exhibition${visible.length < 3 ? ' inx-gallery-pair' : ''}`}>
          {visible.map((photo, i) => (
            <figure className={`inx-gallery-piece inx-gallery-piece-${i % 6}`} key={photo.src}>
              <button type="button" className="inx-gallery-image" onClick={event => { trigger.current = event.currentTarget; setSelected(i); }} aria-label={'View ' + photo.title}>
                <Image src={photo.src} alt={photo.title} fill sizes="(max-width: 767px) 92vw, (max-width: 1050px) 45vw, 34vw" />
                <span className="inx-gallery-view">VIEW PIECE</span>
              </button>
              <figcaption><span>{photo.title}</span><span>{photo.style}</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="inx-gallery-end">
          {!full && <Link className="inx-gallery-more" href="/gallery">EXPLORE ALL THE WORK</Link>}
          {full && <Link className="inx-gallery-more" href="/#artists">MEET THE ARTISTS</Link>}
          <Link className="inx-gallery-more" href="/tattoos">FIND YOUR STYLE &amp; PRICING</Link>
          <a className="inx-gallery-book" href={full ? "/#book" : "#book"}>MAKE IT YOURS</a>
        </div>
      </div>
      <dialog ref={dialog} className="inx-gallery-dialog" aria-label="Tattoo photograph viewer" onCancel={event => { event.preventDefault(); setSelected(null); }} onClick={event => { if (event.target === event.currentTarget) setSelected(null); }} onKeyDown={event => { if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); } if (event.key === 'ArrowRight') { event.preventDefault(); move(1); } }}>
        {current && <div className="inx-gallery-dialog-inner">
          <div className="inx-gallery-dialog-bar"><p>{current.title}</p><button ref={close} onClick={() => setSelected(null)} type="button">CLOSE</button></div>
          <div className="inx-gallery-dialog-photo"><Image src={current.src} alt={current.title} fill sizes="(max-width: 767px) 94vw, 80vw" /></div>
          <div className="inx-gallery-dialog-bar"><button onClick={() => move(-1)} type="button" disabled={photos.length < 2}>PREV</button><span>{current.style}</span><button onClick={() => move(1)} type="button" disabled={photos.length < 2}>NEXT</button></div>
        </div>}
      </dialog>
    </section>
  );
}
