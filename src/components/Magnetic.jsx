import { useRef, useEffect } from 'react';
import gsap from 'gsap';

const canHover = typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// Magnetic wrapper — the child pulls toward the cursor while hovered and
// springs back on leave. Transform lives on this wrapper so the child's
// own CSS hover styles are untouched.
export default function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!canHover) return;
    const el = ref.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength]);

  return (
    <div className="magnetic-wrap" ref={ref}>
      {children}
    </div>
  );
}
