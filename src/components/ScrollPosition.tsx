'use client';

import { useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';

type Position = { y: number; section: string | null; offset: number; machineProgress?: number };

function sectionAt(y: number): HTMLElement | null {
  const probe = y + Math.min(100, window.innerHeight * .18);
  const candidates = Array.from(document.querySelectorAll<HTMLElement>('main section[id], main[id], footer'));
  return candidates.filter(el => {
    const rect = el.getBoundingClientRect();
    const top = rect.top + y;
    return rect.height > 0 && top <= probe && top + rect.height > probe;
  }).sort((a,b) => a.getBoundingClientRect().height - b.getBoundingClientRect().height)[0] ?? null;
}
function machineRange(el: HTMLElement) {
  return Math.max(1, el.offsetHeight - window.innerHeight);
}

export default function ScrollPosition() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    const root = document.documentElement;
    const key = 'inx-scroll:v1:' + window.location.pathname + window.location.search;
    let snapshot: Position | null = null;
    try {
      if (root.hasAttribute('data-inx-restoring')) {
        const value = JSON.parse(sessionStorage.getItem(key) || 'null');
        if (value && Number.isFinite(value.y) && Number.isFinite(value.offset)) snapshot = value;
      }
    } catch { /* Storage can be unavailable in private browsing. */ }

    let restoring = Boolean(snapshot);
    let disposed = false;
    let raf = 0;
    let saveFrame = 0;
    let timer = 0;
    let observer: ResizeObserver | undefined;

    const save = () => {
      if (disposed || restoring) return;
      const y = window.scrollY;
      const el = sectionAt(y);
      const offset = el ? y - (el.getBoundingClientRect().top + y) : 0;
      const record: Position = { y, section: el?.id || (el?.tagName === 'FOOTER' ? '@footer' : null), offset };
      if (el?.id === 'machine' && offset >= 0 && offset <= machineRange(el)) record.machineProgress = offset / machineRange(el);
      try { sessionStorage.setItem(key, JSON.stringify(record)); } catch {}
    };
    const scheduleSave = () => {
      if (restoring || disposed || saveFrame) return;
      saveFrame = requestAnimationFrame(() => { saveFrame = 0; save(); });
    };
    const apply = () => {
      if (disposed || !restoring || !snapshot) return;
      const el = snapshot.section === '@footer' ? document.querySelector<HTMLElement>('footer') : snapshot.section ? document.getElementById(snapshot.section) : null;
      const y = el ? el.getBoundingClientRect().top + window.scrollY +
        (el.id === 'machine' && Number.isFinite(snapshot.machineProgress) ? snapshot.machineProgress! * machineRange(el) : snapshot.offset) : snapshot.y;
      const target = Math.max(0, Math.min(y, root.scrollHeight - window.innerHeight));
      if (Math.abs(window.scrollY - target) > 1) window.scrollTo({ top: target, behavior: 'instant' });
    };
    const scheduleApply = () => {
      if (!restoring || disposed || raf) return;
      raf = requestAnimationFrame(() => { raf = 0; apply(); });
    };
    const finish = () => {
      if (!restoring) return;
      restoring = false;
      observer?.disconnect();
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(timer);
      root.removeAttribute('data-inx-restoring');
      history.scrollRestoration = 'auto';
      save();
    };
    const settle = () => { if (restoring && !disposed) { apply(); finish(); } };
    const input = (event: Event) => {
      if (event instanceof KeyboardEvent && !['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key)) return;
      finish();
    };
    if (restoring) {
      apply();
      scheduleApply();
      if ('ResizeObserver' in window) {
        observer = new ResizeObserver(scheduleApply);
        observer.observe(document.body);
      }
      // Reconcile once fonts and the scroll-driven scene have established their dimensions.
      Promise.all([document.fonts.ready, new Promise<void>(resolve => {
        if (document.readyState === 'complete') resolve();
        else window.addEventListener('load', () => resolve(), { once: true });
      })]).then(() => { if (!disposed && restoring) { requestAnimationFrame(() => requestAnimationFrame(settle)); } });
      timer = window.setTimeout(settle, 1600);
    } else {
      root.removeAttribute('data-inx-restoring');
      history.scrollRestoration = 'auto';
    }
    window.addEventListener('scroll', scheduleSave, { passive: true });
    window.addEventListener('pagehide', save);
    window.addEventListener('wheel', input, { passive: true });
    window.addEventListener('touchstart', input, { passive: true });
    window.addEventListener('pointerdown', input, { passive: true });
    window.addEventListener('keydown', input);
    return () => {
      disposed = true;
      observer?.disconnect();
      clearTimeout(timer);
      if (raf) cancelAnimationFrame(raf);
      if (saveFrame) cancelAnimationFrame(saveFrame);
      root.removeAttribute('data-inx-restoring');
      history.scrollRestoration = 'auto';
      window.removeEventListener('scroll', scheduleSave);
      window.removeEventListener('pagehide', save);
      window.removeEventListener('wheel', input);
      window.removeEventListener('touchstart', input);
      window.removeEventListener('pointerdown', input);
      window.removeEventListener('keydown', input);
    };
  }, [pathname]);
  return null;
}
