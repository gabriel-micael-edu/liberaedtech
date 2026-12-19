import { useEffect, useRef } from 'react';

interface CursorRingProps {
  readonly enabled: boolean;
}

export function CursorRing({ enabled }: CursorRingProps) {
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!enabled || !ring) {
      return;
    }

    const supportsFinePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: fine)').matches;

    if (!supportsFinePointer) {
      ring.setAttribute('data-visible', 'false');
      return;
    }

    let rafId: number | null = null;
    let pointerX = -100;
    let pointerY = -100;

    const updatePosition = (): void => {
      rafId = null;
      ring.style.transform = `translate3d(${pointerX - 22}px, ${pointerY - 22}px, 0)`;
    };

    const handleMove = (event: PointerEvent): void => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      ring.setAttribute('data-visible', 'true');
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    const handleLeave = (): void => {
      ring.setAttribute('data-visible', 'false');
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      ring.setAttribute('data-visible', 'false');
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return <div ref={ringRef} className="cursor-ring" aria-hidden="true" data-visible="false" />;
}
