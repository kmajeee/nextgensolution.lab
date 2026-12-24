import React, { useRef, useState } from 'react';

interface TiltGlareCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  maxTilt?: number;
}

/**
 * Tactile desktop-only 3D mouse-follow tilt + subtle monochrome specular glare overlay.
 * Automatically disables pointer tilt on touch devices and reduced-motion preferences,
 * keeping mobile scrolling smooth and crisp.
 */
export const TiltGlareCard: React.FC<TiltGlareCardProps> = ({
  children,
  className = '',
  onClick,
  maxTilt = 6,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const canTilt = () => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  };

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setState({
      rx: (0.5 - ny) * maxTilt * 2,
      ry: (nx - 0.5) * maxTilt * 2,
      gx: nx * 100,
      gy: ny * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={`relative ${className}`}
      style={{
        transform: state.active
          ? `perspective(1000px) rotateX(${state.rx}deg) rotateY(${state.ry}deg) translateY(-4px)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transition: state.active
          ? 'transform 0.12s ease-out'
          : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: 'transform',
      }}
    >
      {children}

      {/* Soft monochrome cursor specular glare overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: state.active ? 1 : 0,
          background: `radial-gradient(circle 240px at ${state.gx}% ${state.gy}%, rgba(255,255,255,0.16), transparent 68%)`,
        }}
      />
    </div>
  );
};
