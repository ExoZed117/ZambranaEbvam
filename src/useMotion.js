import { useCallback, useEffect, useState } from 'react';
import { watchMedia } from './media';

// Motion preference: the system setting decides, but the visitor can opt in on this site.
// Many Windows PCs have animations switched off (or are on battery saver) without their owner
// knowing, which makes every browser report "reduce motion" and the 3D look frozen.
const KEY = 'motion-choice';
const QUERY = '(prefers-reduced-motion: reduce)';

function read() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}

export function useMotion() {
  const [osReduced, setOsReduced] = useState(() => window.matchMedia(QUERY).matches);
  const [choice, setChoice] = useState(read); // 'on', 'off' or null (never asked)

  useEffect(() => watchMedia(window.matchMedia(QUERY), event => setOsReduced(event.matches)), []);

  const optIn = choice === 'on';
  const reduced = osReduced && !optIn;
  useEffect(() => { document.documentElement.classList.toggle('motion-on', osReduced && optIn); }, [osReduced, optIn]);

  const choose = useCallback(value => {
    setChoice(value);
    try { localStorage.setItem(KEY, value); } catch { /* private mode: the choice lasts for this visit */ }
  }, []);

  return { osReduced, reduced, optIn, asked: choice !== null, enable: () => choose('on'), disable: () => choose('off') };
}
