import { useEffect, useRef } from 'react';
import { scroll } from 'motion';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Runs `apply(progress, element)` as `ref` travels through the viewport. Does nothing under
// reduced motion, so the CSS default must always be the readable, resting state.
export function useScrub(ref, apply, offset = ['start end', 'end start']) {
  const latest = useRef(apply);
  const [from, to] = offset;
  useEffect(() => { latest.current = apply; });
  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion()) return undefined;
    return scroll(progress => latest.current(progress, element), { target: element, offset: [from, to] });
  }, [ref, from, to]);
}

// Each match drifts `distance` px against the scroll while its parent crosses the viewport.
export function useParallax(selector, distance = 40) {
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const stops = [...document.querySelectorAll(selector)].map(element => scroll(
      progress => { element.style.translate = `0 ${(0.5 - progress) * distance}px`; },
      { target: element.parentElement, offset: ['start end', 'end start'] },
    ));
    return () => stops.forEach(stop => stop());
  }, [selector, distance]);
}
