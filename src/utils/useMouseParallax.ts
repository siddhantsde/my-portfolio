import { useState, useEffect, useRef } from 'react';

export interface MousePos {
  x: number;
  y: number;
}

export function useMouseParallax(): MousePos {
  const [mousePos, setMousePos] = useState<MousePos>({ x: 0, y: 0 });
  const targetRef = useRef<MousePos>({ x: 0, y: 0 });

  useEffect(() => {
    let animId: number;

    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;
      targetRef.current = { x: normX, y: normY };
    };

    const update = () => {
      setMousePos((prev) => {
        const dx = targetRef.current.x - prev.x;
        const dy = targetRef.current.y - prev.y;
        if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return prev;
        return {
          x: prev.x + dx * 0.07,
          y: prev.y + dy * 0.07,
        };
      });
      animId = requestAnimationFrame(update);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    animId = requestAnimationFrame(update);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return mousePos;
}
