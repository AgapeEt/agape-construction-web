import { useEffect, useRef } from 'react';

const canHover = typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// Custom cursor — orange dot with a trailing ring. The ring grows over
// interactive elements and becomes a filled "View" badge over project images.
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!canHover) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    document.body.classList.add('custom-cursor-active');

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { x: pos.x, y: pos.y };
    let visible = false;
    let rafId;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) {
        visible = true;
        ringPos.x = pos.x;
        ringPos.y = pos.y;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
      dot.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
    };

    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16;
      ringPos.y += (pos.y - ringPos.y) * 0.16;
      ring.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`;
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    const onOver = (e) => {
      let mode = '';
      if (e.target.closest('.sector-real-image-container, .gallery-item, .detail-gallery-cell, .detail-hero-media.is-clickable')) {
        mode = 'view';
      } else if (e.target.closest('a, button, [role="button"], .grid-sector-card, input, select, textarea, label')) {
        mode = 'hover';
      }
      dot.dataset.mode = mode;
      ring.dataset.mode = mode;
    };

    const onLeaveDoc = () => {
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeaveDoc);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeaveDoc);
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  if (!canHover) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true">
        <span className="cursor-dot-inner"></span>
      </div>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span className="cursor-ring-inner">
          <span className="cursor-view-label">View</span>
        </span>
      </div>
    </>
  );
}
