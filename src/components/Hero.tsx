'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { smooth } from './hero-motion';
import type { InstrumentState } from './MachineScene';
import './hero.css';

const MachineScene = dynamic(() => import('./MachineScene'), { ssr: false, loading: () => <div className="instrument-loading" aria-hidden="true">Assembling the instrument</div> });

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const studioReveal = useRef<HTMLDivElement>(null);
  const workbenchReveal = useRef<HTMLDivElement>(null);
  const machineStage = useRef<HTMLDivElement>(null);
  const motion = useRef<InstrumentState>({ progress: 0, pointerX: 0, pointerY: 0, hoverBounds: null, mobile: false, reduced: false, invalidate: null });
  const registerInvalidate = useCallback((invalidate: (() => void) | null) => { motion.current.invalidate = invalidate; }, []);
  const [sceneKey, setSceneKey] = useState('initial');
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add({ mobile: '(max-width: 767px)', desktop: '(min-width: 768px)', reduced: '(prefers-reduced-motion: reduce)' }, context => {
      const { mobile, reduced } = context.conditions!;
      motion.current.mobile = !!mobile;
      motion.current.reduced = !!reduced;
      motion.current.progress = 0;
      motion.current.pointerX = 0;
      motion.current.pointerY = 0;
      motion.current.hoverBounds = null;
      setSceneKey(`${mobile}-${reduced}`);
      if (reduced) return;
      const updateFrame = () => {
        const p = motion.current.progress;
        if (section.current) section.current.style.setProperty("--machine-art-opacity", String(1 - smooth(p, .20, .56)));
        if (p >= .12) { motion.current.pointerX = 0; motion.current.pointerY = 0; motion.current.hoverBounds = null; }
        const pin = section.current?.querySelector('.hero-pin');
        if (pin) {
          // The assembled machine opens into two overlapping editorial spreads.
          const roomIn = smooth(p, .56, .72);
          const roomOut = 1 - smooth(p, .82, .93);
          const benchIn = smooth(p, .82, .94);
          if (studioReveal.current) {
            studioReveal.current.style.opacity = String(roomIn * roomOut);
            studioReveal.current.style.transform = `translate3d(${(1 - roomIn) * -5}%, 0, 0) scale(${1.035 - roomIn * .035})`;
            const visible = p >= .74 && p < .86;
            studioReveal.current.inert = !visible;
            studioReveal.current.setAttribute('aria-hidden', String(!visible));
            studioReveal.current.style.pointerEvents = visible ? 'auto' : 'none';
          }
          if (workbenchReveal.current) {
            workbenchReveal.current.style.opacity = String(benchIn);
            const visible = p >= .92;
            workbenchReveal.current.inert = !visible;
            workbenchReveal.current.setAttribute('aria-hidden', String(!visible));
            workbenchReveal.current.style.pointerEvents = visible ? 'auto' : 'none';
          }
          if (machineStage.current) {
            machineStage.current.style.opacity = String(1 - smooth(p, .64, .79));
          }
        }
        motion.current.invalidate?.();
        if (section.current) section.current.dataset.progress = p.toFixed(3);
      };
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: section.current, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true, onRefresh: updateFrame },
      });
      timeline.to(motion.current, { progress: 1, duration: 1, onUpdate: updateFrame }, 0)
        .to('.hero-actions, .hero-bottom', { autoAlpha: 0, duration: .12 }, .13)
        .to('.hero-kicker, .hero-description', { opacity: 0, duration: .10 }, .17)
        .to('.hero-word-give', { xPercent: -26, yPercent: -16, rotation: -4, opacity: .08, duration: .18 }, .36)
        .to('.hero-word-it', { xPercent: 28, yPercent: -22, rotation: 4, opacity: .08, duration: .18 }, .36)
        .to('.hero-word-a', { xPercent: -22, yPercent: 28, rotation: 3, opacity: .08, duration: .18 }, .36)
        .to('.hero-word-place', { xPercent: 25, yPercent: 22, rotation: -3, opacity: .08, duration: .18 }, .36)
        .to('.hero-copy', { opacity: 0, duration: .07 }, .56)
        .fromTo('.unlock-note', { opacity: 0 }, { opacity: 1, duration: .06 }, .19)
        .to('.unlock-note', { opacity: 0, duration: .09 }, .28)
        .fromTo('.inx-craft-art', { yPercent: 6, rotation: 2 }, { yPercent: 0, rotation: 0, duration: .19 }, .57)
        .fromTo('.inx-craft-copy', { y: 24 }, { y: 0, duration: .13 }, .59)
        .fromTo('.inx-expression-art', { xPercent: 8 }, { xPercent: 0, duration: .16 }, .82)
        .fromTo('.inx-expression-copy', { y: 20 }, { y: 0, duration: .14 }, .84);
      let active = true;
      const refresh = () => { if (active) ScrollTrigger.refresh(); };
      document.fonts.ready.then(refresh);
      updateFrame();
      return () => { active = false; timeline.scrollTrigger?.kill(); timeline.kill(); };
    }, section);
    return () => media.revert();
  }, []);
  return <section ref={section} className="hero-sequence cinematic-hero" aria-label="An instrument made for permanence" id="machine" data-progress="0">
    <div className="hero-pin" onPointerMove={event => {
      const m = motion.current;
      const bounds = m.hoverBounds;
      const rect = event.currentTarget.getBoundingClientRect();
      const x = (event.clientX - rect.left) / Math.max(1, rect.width);
      const y = (event.clientY - rect.top) / Math.max(1, rect.height);
      const overMachine = event.pointerType === 'mouse' && !m.mobile && !m.reduced && m.progress < .12 && bounds &&
        x >= bounds.left && x <= bounds.right && y >= bounds.top && y <= bounds.bottom;
      if (overMachine && bounds) {
        m.pointerX = Math.max(-1, Math.min(1, (x - bounds.left) / (bounds.right - bounds.left) * 2 - 1));
        m.pointerY = Math.max(-1, Math.min(1, (y - bounds.top) / (bounds.bottom - bounds.top) * 2 - 1));
      } else {
        m.pointerX = 0;
        m.pointerY = 0;
      }
      m.invalidate?.();
    }} onPointerLeave={() => { motion.current.pointerX = 0; motion.current.pointerY = 0; motion.current.invalidate?.(); }}>
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="machine-orbits" aria-hidden="true"><i /><i /><i /></div>
      <div className="inx-machine-art" aria-hidden="true"><span className="inx-machine-frame" /><span className="inx-machine-ghost">INK</span><span className="inx-machine-label">BUILT TO MAKE A MARK.</span></div>
      <div ref={studioReveal} className="studio-reveal inx-craft-reveal" aria-hidden="true" inert>
        <div className="inx-craft-art">
          <span className="inx-craft-type" aria-hidden="true">HAND<br />MADE.</span>
          <figure className="inx-craft-photo inx-craft-photo-main"><Image src="/images/inx/neck-floral.webp" alt="Large-scale floral tattoo work" fill sizes="(max-width: 767px) 72vw, 41vw" /></figure>
          <figure className="inx-craft-photo inx-craft-photo-detail"><Image src="/images/inx/winged-spider.webp" alt="Detailed illustrative winged spider tattoo" fill sizes="(max-width: 767px) 38vw, 21vw" /></figure>
          <span className="inx-craft-stamp">REAL HANDS.<br />REAL INK.</span>
        </div>
        <div className="inx-craft-copy">
          <p className="inx-scene-kicker">THE PEOPLE BEHIND THE NEEDLE</p>
          <h2>NOT A<br /><span>MACHINE JOB.</span></h2>
          <p>An instrument. An artist. A mark of your own.</p>
          <p className="inx-scene-detail">The machine is a tool. The person holding it brings the idea to life. Find the artist whose work feels like you.</p>
          <a className="inx-scene-link" href="#artists">MEET THE ARTISTS</a>
        </div>
      </div>
      <div ref={workbenchReveal} className="workbench-reveal inx-expression-reveal" aria-hidden="true" inert>
        <div className="inx-expression-copy">
          <p className="inx-scene-kicker">FROM FIRST LINE TO LASTING MARK</p>
          <h2>PRECISION.<br /><em>Then<br />expression.</em></h2>
          <p>Fine lines, bold forms, and everything in between. There is no single way to wear your story.</p>
          <a className="inx-scene-link" href="#work">EXPLORE THE WORK</a>
        </div>
        <div className="inx-expression-art">
          <figure className="inx-expression-photo inx-expression-photo-main"><Image src="/images/inx/shoulder-floral.webp" alt="Fine-line floral shoulder tattoo" fill sizes="(max-width: 767px) 55vw, 32vw" /></figure>
          <figure className="inx-expression-photo inx-expression-photo-top"><Image src="/images/inx/palm.webp" alt="Illustrative palm tattoo" fill sizes="(max-width: 767px) 30vw, 19vw" /></figure>
          <figure className="inx-expression-photo inx-expression-photo-bottom"><Image src="/images/inx/elbow-floral.webp" alt="Botanical and wishbone tattoo" fill sizes="(max-width: 767px) 34vw, 21vw" /></figure>
          <span className="inx-expression-label">YOUR SKIN.<br />YOUR RULES.</span>
        </div>
      </div>
      <div className="hero-copy">
        <p className="hero-kicker"><span /> The instrument is only the beginning.</p>
        <h2 className="hero-title"><span className="hero-word hero-word-give">Make</span>{' '}<span className="hero-word hero-word-it">it</span><br /><span className="hero-word hero-word-a">your</span>{' '}<span className="hero-word hero-word-place">own<span className="period">.</span></span></h2>
        <p className="hero-description">From a first idea to a lasting mark.<br className="desktop-break" /> Made by real artists in Lincoln.</p>
        <div className="hero-actions"><a className="button button-bone" href="#artists">Find your artist</a><a className="text-link" href="#work">See the work</a></div>
      </div>
      <div ref={machineStage} className="machine-stage" role="img" aria-label="An original tattoo machine unlocks, its parts open around the camera, revealing the next chapter."><MachineScene key={sceneKey} motion={motion} registerInvalidate={registerInvalidate} /></div>
      <span className="unlock-note mono" aria-hidden="true">01 / cartridge</span>
      <div className="hero-bottom mono"><a href="#studio">Come inside <span className="scroll-line" /></a><p>Made for the person.<br />Not the trend.</p><span>Walk-ins welcome</span></div>
    </div>
  </section>;
}
