import { useEffect, useRef, useState } from 'react';

export type RevealDirection = 'up' | 'left' | 'right' | 'down' | 'scale';

export function useReveal<T extends HTMLElement>(
  threshold = 0.15,
  direction: RevealDirection = 'up',
  once = true,
) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            if (once) obs.disconnect();
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [threshold, once, direction]);

  const cls =
    direction === 'left'
      ? 'reveal-left'
      : direction === 'right'
        ? 'reveal-right'
        : direction === 'down'
          ? 'reveal-down'
          : direction === 'scale'
            ? 'reveal-scale'
            : 'reveal';

  return { ref, visible, cls: `${cls} ${visible ? 'is-visible' : ''}` };
}
