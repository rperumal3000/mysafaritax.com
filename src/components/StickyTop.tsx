import { Box } from '@mui/material';
import { useLayoutEffect, useRef, type ReactNode } from 'react';

/**
 * Keeps both header lines on screen. Their height is recorded as the page's scroll padding,
 * so linked sections and focused controls land below them instead of underneath.
 */
export function StickyTop({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const element = ref.current!;
    const measure = () => {
      // An open phone menu is temporary and must not change where links land.
      if (element.querySelector('[aria-expanded="true"]')) return;
      document.documentElement.style.scrollPaddingTop = `${element.offsetHeight}px`;
    };
    // Measuring now forces an early page layout, so do it only when a link has to scroll on arrival.
    // Otherwise the observer reports the height after the first paint at no extra cost.
    if (window.location.hash || window.location.pathname !== '/') measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Box ref={ref} sx={{ position: 'sticky', top: 0, zIndex: 1100, maxHeight: '100dvh', overflowY: 'auto', boxShadow: '0 10px 30px #0f172a29' }}>
      {children}
    </Box>
  );
}
