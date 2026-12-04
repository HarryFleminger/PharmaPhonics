import React, { useEffect, useState } from 'react';

const LG_MEDIA_QUERY = '(min-width: 1024px)';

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
  const [isLg, setIsLg] = useState<boolean>(getInitialIsLg);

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

  const visibleItems = items.filter(
    (item) => item !== null && item !== undefined && item !== false
  );

  if (!isLg) {
    return <div className={stackClassName}>{visibleItems}</div>;
  }

  const leftColumn = visibleItems.filter((_, idx) => idx % 2 === 0);
  const rightColumn = visibleItems.filter((_, idx) => idx % 2 === 1);

  return (
    <div className={`grid grid-cols-2 items-start ${colGapClassName}`}>
      <div className={`min-w-0 ${stackClassName}`}>{leftColumn}</div>
      <div className={`min-w-0 ${stackClassName}`}>{rightColumn}</div>
    </div>
  );
};
