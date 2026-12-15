import { useEffect } from 'react';
import { useLocation } from '@tanstack/react-router';

export function ScrollReveals() {
  const pathname = useLocation({ select: location => location.pathname });
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = document.querySelectorAll<HTMLElement>('.reference-statement, .reference-editorial, .reference-impact, .reference-photo-band, .purpose-section, .service-card, .innovation-section, .home-book, .content-panel, .project-card, .page-cta, .world-section');
    const belowFold = new Set([...elements].filter(element => element.getBoundingClientRect().top >= window.innerHeight));
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (belowFold.has(entry.target as HTMLElement)) animations.push(entry.target.animate([{ opacity: 0, translate: '0 28px' }, { opacity: 1, translate: '0 0' }], { duration: 800, easing: 'cubic-bezier(.2,.7,.2,1)' }));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    elements.forEach(element => {
      observer.observe(element);
    });
    return () => { observer.disconnect(); animations.forEach(animation => animation.cancel()); };
  }, [pathname]);
  return null;
}
