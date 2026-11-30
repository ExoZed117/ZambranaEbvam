import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { scroll } from 'motion';

// Reading position under the header. It only mirrors the user's own scroll, so it stays on
// under reduced motion.
export default function ScrollProgress() {
  const bar = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => scroll(progress => { bar.current.style.scale = `${progress} 1`; }), [pathname]);
  return <span ref={bar} className="scroll-progress" aria-hidden="true" />;
}
