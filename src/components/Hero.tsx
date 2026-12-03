'use client';

import dynamic from 'next/dynamic';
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
        if (p >= .12) { motion.current.pointerX = 0; motion.current.pointerY = 0; motion.current.hoverBounds = null; }
        const pin = section.current?.querySelector('.hero-pin');
        if (pin) {
          // The room arrives as a physical camera move, not a graphic wipe.
          const roomIn = smooth(p, .57, .77);
          const roomOut = 1 - smooth(p, .82, .91);
          if (studioReveal.current) {
            studioReveal.current.style.opacity = String(roomIn * roomOut);
            studioReveal.current.style.transform = `translate3d(${(1 - roomIn) * -12}%, 0, 0) scale(${1.08 - roomIn * .08})`;
          }
          if (workbenchReveal.current) {
            workbenchReveal.current.style.opacity = String(smooth(p, .84, .95));
          }
          if (machineStage.current) {
            machineStage.current.style.opacity = String(1 - smooth(p, .65, .81));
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
        .fromTo('.studio-title', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .09 }, .68)
        .to('.studio-title', { opacity: 0, duration: .06 }, .82)
        .fromTo('.bench-title', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .08 }, .90);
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
      <div ref={studioReveal} className="studio-reveal" aria-hidden="true"><div className="studio-title"><span className="mono">INX / THE CRAFT</span><strong>Not a<br />machine job.</strong><p>An instrument. An artist.<br />A mark of your own.</p></div></div>
      <div ref={workbenchReveal} className="workbench-reveal" aria-hidden="true"><div className="bench-title"><span className="mono">01 / THE WORK BEGINS BEFORE THE NEEDLE</span><strong>Precision.<br /><em>Then expression.</em></strong></div></div>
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
