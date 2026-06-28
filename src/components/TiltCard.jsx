import { useRef } from 'react';

export default function TiltCard({ children, className, onClick }) {
  const ref = useRef(null);

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    // Skip tilt on touch / no-hover devices so taps don't leave it skewed
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const { top, left, width, height } = el.getBoundingClientRect();
    const rx = ((e.clientY - top) / height - 0.5) * -20;
    const ry = ((e.clientX - left) / width - 0.5) * 20;
    el.style.transition = 'transform 0.1s ease-out';
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(16px)`;
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    el.style.transform = '';
  };

  return (
    <div ref={ref} className={className} onClick={onClick} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}>
      {children}
    </div>
  );
}
