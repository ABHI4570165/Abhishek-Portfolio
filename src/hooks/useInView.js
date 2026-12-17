import { useEffect, useRef, useState } from 'react';

// Tracks whether an element is on screen. With `once`, it stays true after the first time.
export default function useInView({ threshold = 0.25, once = false } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && once) {
          setInView(true);
          observer.disconnect();
        } else {
          setInView(entry.isIntersecting);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once]);

  return [ref, inView];
}

// True when the visitor asked the OS for less motion; animations then show their end state.
export function usePrefersReducedMotion() {
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  return reduced;
}
