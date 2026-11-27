import { useEffect } from 'react';

/* Each direct child of .v2-cards is a card; the next card slides over the previous one. */
export default function useCardStack(key) {
  useEffect(() => {
    const root = document.querySelector('.v2-cards');
    if (!root) return undefined;
    const cards = [...root.children];
    const header = document.querySelector('.v2-head');
    const mq = window.matchMedia('(min-width: 821px) and (prefers-reduced-motion: no-preference)');
    cards.forEach((c, i) => { c.style.zIndex = i + 1; });
    const layout = () => cards.forEach((c) => {
      c.style.top = mq.matches ? `${Math.min(header.offsetHeight, window.innerHeight - c.offsetHeight)}px` : '';
    });
    const tick = () => cards.forEach((c, i) => {
      const next = cards[i + 1];
      const p = mq.matches && next ? Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / window.innerHeight)) : 0;
      c.style.setProperty('--p', p);
    });
    const onResize = () => { layout(); tick(); };
    const ro = new ResizeObserver(onResize);
    cards.forEach((c) => ro.observe(c));
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', tick, { passive: true });
    onResize();
    return () => { ro.disconnect(); window.removeEventListener('resize', onResize); window.removeEventListener('scroll', tick); };
  }, [key]);
}
