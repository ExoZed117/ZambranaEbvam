import { useRef } from 'react';
import { useScrub } from '../hooks/useScrollFx';

// Paragraph whose words light up one after another as it crosses the viewport.
export default function ScrubText({ text, className }) {
  const ref = useRef(null);
  useScrub(ref, (progress, element) => {
    const words = element.children;
    const lit = progress * (words.length + 4);
    for (let i = 0; i < words.length; i += 1) {
      words[i].style.opacity = String(0.2 + 0.8 * Math.min(1, Math.max(0, (lit - i) / 4)));
    }
  }, ['start 0.9', 'end 0.55']);

  return <p ref={ref} className={className}>{text.split(' ').map((word, i) => <span key={`${word}-${i}`}>{word} </span>)}</p>;
}
