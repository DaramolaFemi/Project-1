'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * A shared SVG layer follows the actual transformed eyelets on BOTH cards.
 * It never owns a card's transform, and cannot intercept a pointer or link.
 * RAF runs only during layout changes or the short hover settling interval.
 */
export default function ReviewRopeLayout({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const layer = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = root.current;
    const svg = layer.current;
    if (!el || !svg) return;

    const desktop = window.matchMedia('(min-width: 1051px)');
    const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const cards = Array.from(el.querySelectorAll<HTMLElement>('.inx-reviews-rating, .inx-review-note'));
    const segments = Array.from(svg.querySelectorAll<SVGGElement>('[data-rope]'));
    if (cards.length !== 4 || segments.length !== 3) return;
    const links = segments.map((group, i) => ({
      group,
      from: cards[i].querySelector<HTMLElement>('.inx-rope-anchor-right'),
      to: cards[i + 1].querySelector<HTMLElement>('.inx-rope-anchor-left'),
      paths: Array.from(group.querySelectorAll<SVGPathElement>('path')),
    }));
    let raf = 0;
    let until = 0;
    let pulseAt = -Infinity;
    let pulseCard = -1;
    let hovered = -1;

    const draw = (now: number) => {
      raf = 0;
      if (!desktop.matches) return;
      const bounds = svg.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      // SVG user units are CSS pixels. The viewBox also handles scaled ancestors.
      svg.setAttribute('viewBox', '0 0 ' + bounds.width + ' ' + bounds.height);
      const frames = links.map(({from, to}) => ({
        a: from?.getBoundingClientRect(), b: to?.getBoundingClientRect()
      }));
      frames.forEach(({a,b}, i) => {
        if (!a || !b) return;
        const x1 = a.left + a.width / 2 - bounds.left;
        const y1 = a.top + a.height / 2 - bounds.top;
        const x2 = b.left + b.width / 2 - bounds.left;
        const y2 = b.top + b.height / 2 - bounds.top;
        const dx = x2 - x1, dy = y2 - y1;
        const distance = Math.min(Math.abs(i - pulseCard), Math.abs(i + 1 - pulseCard));
        const age = (now - pulseAt - distance * 65) / 1000;
        // Short damped ripple, strongest at the moving card; no idle animation.
        const wave = motion.matches && age >= 0 && age < 1.15 && pulseCard >= 0
          ? Math.sin(age * 12) * Math.exp(-age * 4.8) * 4.2 / (1 + distance * 1.5) : 0;
        const sag = Math.max(4, Math.min(11, Math.abs(dx) * .17 - Math.abs(dy) * .12));
        const d = 'M ' + x1 + ' ' + y1 + ' C ' +
          (x1 + dx * .25) + ' ' + (y1 + dy * .25 + sag + wave) + ', ' +
          (x1 + dx * .75) + ' ' + (y1 + dy * .75 + sag - wave * .4) + ', ' +
          x2 + ' ' + y2;
        links[i].paths.forEach(path => path.setAttribute('d', d));
      });
      svg.style.opacity = '1';
      if (now < until) raf = requestAnimationFrame(draw);
    };

    const schedule = (duration = 0) => {
      if (!desktop.matches) return;
      until = Math.max(until, performance.now() + duration);
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const cardIndex = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return -1;
      const card = target.closest<HTMLElement>('.inx-reviews-rating, .inx-review-note');
      return card ? cards.indexOf(card) : -1;
    };
    const pulse = (index: number) => {
      if (!desktop.matches || !motion.matches) return;
      pulseCard = index;
      pulseAt = performance.now();
      schedule(1450);
    };
    const over = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const index = cardIndex(event.target);
      if (index >= 0 && index !== hovered) {
        hovered = index;
        pulse(index);
      }
    };
    const out = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const index = cardIndex(event.target);
      if (index >= 0 && index !== cardIndex(event.relatedTarget)) {
        hovered = -1;
        pulse(index);
      }
    };
    const resize = () => {
      if (desktop.matches) schedule(500);
      else { cancelAnimationFrame(raf); raf = 0; until = 0; hovered = -1; svg.style.opacity = '0'; }
    };
    const settle = (event: Event) => {
      if (cards.includes(event.target as HTMLElement)) schedule(100);
    };
    const observer = new ResizeObserver(() => schedule(100));
    observer.observe(el);
    cards.forEach(card => observer.observe(card));
    // Entrance animations use individual scale, not the existing hover transform.
    // Track both attachment points for the bounded entrance duration, including delay.
    const entranceObserver = new MutationObserver(() => schedule(1120));
    cards.forEach(card => entranceObserver.observe(card, { attributes: true, attributeFilter: ['data-inx-motion'] }));
    el.addEventListener('pointerover', over);
    el.addEventListener('pointerout', out);
    el.addEventListener('transitionend', settle);
    el.addEventListener('transitioncancel', settle);
    desktop.addEventListener('change', resize);
    motion.addEventListener('change', resize);
    window.addEventListener('resize', resize);
    resize();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      entranceObserver.disconnect();
      el.removeEventListener('pointerover', over);
      el.removeEventListener('pointerout', out);
      el.removeEventListener('transitionend', settle);
      el.removeEventListener('transitioncancel', settle);
      desktop.removeEventListener('change', resize);
      motion.removeEventListener('change', resize);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div ref={root} className="inx-reviews-layout">
      {children}
      <svg ref={layer} className="inx-review-ropes" aria-hidden="true" focusable="false" style={{ opacity: 0 }} preserveAspectRatio="none">
        {[0,1,2].map(index => (
          <g key={index} data-rope={index} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path stroke="#16120e" strokeWidth="4.8" />
            <path stroke="#967954" strokeWidth="3.5" />
            <path stroke="#e0c59c" strokeWidth="2.3" strokeDasharray="1.3 1.9" />
          </g>
        ))}
      </svg>
    </div>
  );
}
