'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollObserver() {
  const path = usePathname();
  useEffect(() => {
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('arrive');
        observer.unobserve(entry.target);
      }
    }, {rootMargin: '0px 0px -6% 0px'});
    document.querySelectorAll('main section:not(:first-child) > .wrap > :not(.feature, .service-list), .feature > *, main article:not(.service)').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);
  return null;
}
