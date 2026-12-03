import { useEffect, useState } from 'react';

interface CelebrationBurstProps {
  triggerKey: number;
}

const PARTICLES = [
  { id: 1, x: '12%', color: '#0284C7', delay: '0ms', rotate: '-18deg', shape: 'star' },
  { id: 2, x: '22%', color: '#F59E0B', delay: '40ms', rotate: '22deg', shape: 'circle' },
  { id: 3, x: '31%', color: '#E11D48', delay: '80ms', rotate: '-28deg', shape: 'diamond' },
  { id: 4, x: '42%', color: '#059669', delay: '20ms', rotate: '16deg', shape: 'star' },
  { id: 5, x: '52%', color: '#5B4FE9', delay: '90ms', rotate: '-12deg', shape: 'circle' },
  { id: 6, x: '63%', color: '#EA580C', delay: '50ms', rotate: '30deg', shape: 'diamond' },
  { id: 7, x: '74%', color: '#0284C7', delay: '10ms', rotate: '-22deg', shape: 'star' },
  { id: 8, x: '84%', color: '#10B981', delay: '70ms', rotate: '24deg', shape: 'circle' },
  { id: 9, x: '91%', color: '#F59E0B', delay: '30ms', rotate: '-14deg', shape: 'star' },
  { id: 10, x: '18%', color: '#5B4FE9', delay: '110ms', rotate: '18deg', shape: 'diamond' },
  { id: 11, x: '58%', color: '#E11D48', delay: '60ms', rotate: '-20deg', shape: 'star' },
  { id: 12, x: '78%', color: '#EA580C', delay: '100ms', rotate: '14deg', shape: 'circle' },
] as const;

export function CelebrationBurst({ triggerKey }: CelebrationBurstProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (triggerKey <= 0) return;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1500);
    return () => window.clearTimeout(timer);
  }, [triggerKey]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-44 overflow-hidden z-20"
    >
      {PARTICLES.map((p) => (
        <span
          key={`${triggerKey}-${p.id}`}
          className="confetti-piece absolute top-2"
          style={{
            left: p.x,
            animationDelay: p.delay,
            color: p.color,
            transform: `rotate(${p.rotate})`,
          }}
        >
          {p.shape === 'star' && (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
            </svg>
          )}
          {p.shape === 'circle' && (
            <span
              className="block w-3 h-3 rounded-full"
              style={{ backgroundColor: p.color }}
            />
          )}
          {p.shape === 'diamond' && (
            <span
              className="block w-3 h-3 rounded-[3px] rotate-45"
              style={{ backgroundColor: p.color }}
            />
          )}
        </span>
      ))}
    </div>
  );
}
