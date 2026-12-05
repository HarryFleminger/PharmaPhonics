import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

const LG_MEDIA_QUERY = '(min-width: 1024px)';
const MIN_TWO_COL_CONTAINER_PX = 620;

function getInitialIsLg(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(LG_MEDIA_QUERY).matches;
}

interface AdaptiveSubCardGridProps {
  items: React.ReactNode[];
  colGapClassName?: string;
  stackClassName?: string;
}

export const AdaptiveSubCardGrid: React.FC<AdaptiveSubCardGridProps> = ({
  items,
  colGapClassName = 'gap-3.5',
  stackClassName = 'space-y-3.5',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isLg, setIsLg] = useState<boolean>(getInitialIsLg);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mql = window.matchMedia(LG_MEDIA_QUERY);
    setIsLg(mql.matches);
    const handleChange = (event: MediaQueryListEvent) => {
      setIsLg(event.matches);
    };
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      setContainerWidth(el.getBoundingClientRect().width);
    };

    updateWidth();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      updateWidth();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visibleItems = items.filter(
    (item) => item !== null && item !== undefined && item !== false
  );

  const canFitTwoCols = isLg && containerWidth >= MIN_TWO_COL_CONTAINER_PX;

  if (!canFitTwoCols) {
    return (
      <div ref={containerRef} className={stackClassName}>
        {visibleItems}
      </div>
    );
  }

  const leftColumn = visibleItems.filter((_, idx) => idx % 2 === 0);
  const rightColumn = visibleItems.filter((_, idx) => idx % 2 === 1);

  return (
    <div ref={containerRef} className={`grid grid-cols-2 items-start ${colGapClassName}`}>
      <div className={`min-w-0 ${stackClassName}`}>{leftColumn}</div>
      <div className={`min-w-0 ${stackClassName}`}>{rightColumn}</div>
    </div>
  );
};
