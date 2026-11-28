import React, { useCallback } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  allowOverflow?: boolean;
}

export const SpotlightCard = ({
  children,
  className = '',
  style,
  allowOverflow = false,
  onMouseMove,
  ...rest
}: SpotlightCardProps) => {
  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
      onMouseMove?.(e);
    },
    [onMouseMove]
  );

  return (
    <div
      onMouseMove={handleMove}
      className={`spotlight-card ${allowOverflow ? '!overflow-visible' : ''} ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </div>
  );
};
