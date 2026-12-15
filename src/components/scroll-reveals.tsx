import { useEffect } from 'react';
import { useLocation } from '@tanstack/react-router';

export function ScrollReveals() {
  const pathname = useLocation({ select: location => location.pathname });
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = document.querySelectorAll<HTMLElement>('.purpose-section, .service-card, .innovation-section, .home-book, .content-panel, .project-card, .page-cta, .world-section');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    elements.forEach(element => {
      element.classList.add('scroll-reveal');
      if (element.getBoundingClientRect().top >= window.innerHeight) element.classList.add('reveal-pending');
      observer.observe(element);
    });
    return () => { observer.disconnect(); elements.forEach(element => element.classList.remove('reveal-pending')); };
  }, [pathname]);
  return null;
}
