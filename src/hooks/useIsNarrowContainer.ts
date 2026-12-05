import { RefObject, useLayoutEffect, useState } from 'react';

/**
 * Observes a container element's rendered width and returns true when it is
 * narrower than `minWidthPx` (and has a non-zero layout width).
 */
export function useIsNarrowContainer(
  ref: RefObject<HTMLElement | null>,
  minWidthPx: number,
  enabled = true
): boolean {
  const [isNarrow, setIsNarrow] = useState(false);

  useLayoutEffect(() => {
    if (!enabled) {
      setIsNarrow(false);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const updateWidth = () => {
      const width = el.getBoundingClientRect().width;
      setIsNarrow(width > 0 && width < minWidthPx);
    };

    updateWidth();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      updateWidth();
    });
    observer.observe(el);

    return () => observer.disconnect();
  }, [ref, minWidthPx, enabled]);

  return isNarrow;
}
