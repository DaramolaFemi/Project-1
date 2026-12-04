'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

// Only named editorial elements are animated. Never observe the GSAP machine,
// fixed navbar, carousel track, gallery dialog, or layout/scroll containers.
const groups = [
  ['#studio.inx-studio-intro .inx-studio-title-block > *, #studio.inx-studio-intro .inx-studio-story > p, #studio.inx-studio-intro .inx-studio-read, #studio.inx-studio-intro .inx-studio-footnote', 'print', 65],
  ['.inx-artist-heading > *', 'rise', 65],
  ['.inx-flash-card', 'card', 55],
  ['.inx-reviews-heading > *, .inx-reviews-booking > *', 'rise', 65],
  ['.inx-reviews-rating, .inx-review-note', 'review', 105],
  ['.inx-gallery-heading > *, .inx-gallery-end > *', 'rise', 65],
  ['.inx-gallery-piece', 'gallery', 45],
  ['.inx-piercing-copy > *, .inx-piercing-person-copy > *, .inx-piercing-faq > div:first-child > *, .inx-piercing-questions > details', 'print', 55],
  ['.inx-piercing-photo, .inx-piercing-portrait', 'metal', 0],
  ['.inx-coffee-copy > *, .inx-coffee-collection header > *, .inx-coffee-end > *', 'rise', 65],
  ['.inx-coffee-photo', 'coffee', 65],
  ['#book .inx-booking-copy > *, #book .inx-booking-directory-head, #book .inx-booking-tickets', 'rise', 70],
  ['.inx-footer-intro > *, .inx-footer-directory nav > *, .inx-footer-contact > h3, .inx-footer-locations > *, .inx-footer-contact-icons, .inx-footer-contact > a, .inx-footer-mark > *, .inx-footer-bottom > *', 'write', 55],
] as const;

type Reveal = { mode: string; delay: number };

export default function InxMotion() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  useEffect(() => {
    const root = document.documentElement;
    if (previousPath.current !== pathname) {
      root.removeAttribute('data-inx-skip-intro');
      previousPath.current = pathname;
    }
    if (!('IntersectionObserver' in window)) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const targets = new Map<HTMLElement, Reveal>();
    groups.forEach(([selector, mode, stagger]) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
        if (mode === 'card' && window.matchMedia('(min-width: 768px)').matches) return;
        if (!targets.has(element)) targets.set(element, { mode, delay: Math.min(index % 4 * stagger, 240) });
      });
    });
    const seen = new WeakSet<HTMLElement>();
    let observer: IntersectionObserver | undefined;
    let restoration: MutationObserver | undefined;
    const clear = (element: HTMLElement) => {
      element.removeAttribute('data-inx-motion');
      element.style.removeProperty('--inx-motion-delay');
    };
    const finish = (event: AnimationEvent) => {
      if (!event.animationName.startsWith('inx-enter-')) return;
      if (event.target instanceof HTMLElement && targets.has(event.target)) clear(event.target);
    };
    // Do not obscure a focused control while a keyboard user is navigating.
    const focus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      for (const element of targets.keys()) {
        if (element === event.target || element.contains(event.target)) {
          seen.add(element); observer?.unobserve(element); clear(element);
        }
      }
    };
    const observe = () => {
      observer?.disconnect();
      if (reduced.matches || root.hasAttribute('data-inx-restoring')) return;
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          observer?.unobserve(element);
          seen.add(element);
          if (reduced.matches || root.hasAttribute('data-inx-restoring') || element.contains(document.activeElement)) continue;
          const reveal = targets.get(element);
          if (!reveal) continue;
          element.style.setProperty('--inx-motion-delay', `${reveal.delay}ms`);
          element.setAttribute('data-inx-motion', reveal.mode);
        }
      }, { threshold: .08 });
      for (const element of targets.keys()) {
        if (seen.has(element) || !element.getClientRects().length) continue;
        const rect = element.getBoundingClientRect();
        // Already visible or passed content stays visible (including deep reloads).
        // Horizontal artist cards are exempt when still outside the viewport.
        if (rect.bottom <= 0 || (rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth)) {
          seen.add(element); continue;
        }
        observer.observe(element);
      }
    };
    const onPreference = () => {
      if (reduced.matches) {
        observer?.disconnect();
        targets.forEach((_, element) => clear(element));
      } else observe();
    };
    if (root.hasAttribute('data-inx-restoring')) {
      restoration = new MutationObserver(() => {
        if (!root.hasAttribute('data-inx-restoring')) { restoration?.disconnect(); observe(); }
      });
      restoration.observe(root, { attributes: true, attributeFilter: ['data-inx-restoring'] });
    } else observe();
    document.addEventListener('animationend', finish);
    document.addEventListener('animationcancel', finish);
    document.addEventListener('focusin', focus);
    reduced.addEventListener('change', onPreference);
    return () => {
      observer?.disconnect(); restoration?.disconnect();
      document.removeEventListener('animationend', finish);
      document.removeEventListener('animationcancel', finish);
      document.removeEventListener('focusin', focus);
      reduced.removeEventListener('change', onPreference);
      targets.forEach((_, element) => clear(element));
    };
  }, [pathname]);
  return null;
}
