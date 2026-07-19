'use client';

import { type FC, type ReactNode, useEffect, useRef } from 'react';

const PageTransitionTemplate: FC<{ children: ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add('animate-page-in');
    const onEnd = () => {
      if (el.classList.contains('animate-page-in')) {
        el.classList.remove('animate-page-in');
      }
    };
    el.addEventListener('animationend', onEnd);
    return () => el.removeEventListener('animationend', onEnd);
  }, []);

  return <div ref={ref}>{children}</div>;
};

export default PageTransitionTemplate;
