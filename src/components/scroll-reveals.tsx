import { useEffect } from 'react';
import { useLocation } from '@tanstack/react-router';

export function ScrollReveals() {
  const pathname = useLocation({ select: location => location.pathname });
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = document.querySelectorAll<HTMLElement>('.purpose-section, .service-card, .innovation-section, .home-book, .content-panel, .project-card, .page-cta, .world-section');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        // Animate without changing server-rendered attributes during hydration.
        entry.target.animate([
          { opacity: 0, translate: '0 28px' },
          { opacity: 1, translate: '0 0' },
        ], { duration: 800, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    elements.forEach(element => observer.observe(element));
    return () => {
      observer.disconnect();
      elements.forEach(element => element.getAnimations().forEach(animation => animation.cancel()));
    };
  }, [pathname]);
  return null;
}
