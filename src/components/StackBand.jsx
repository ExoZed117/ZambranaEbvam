import { useRef } from 'react';
import { useScrub } from '../hooks/useScrollFx';

const ROWS = [
  ['React', 'TypeScript', 'JavaScript', 'Vite', 'React Native', 'Flutter', 'Kotlin'],
  ['Node.js', 'Express', 'C#', 'ASP.NET Core', 'Python', 'PostgreSQL', 'MongoDB'],
];

// Two oversized rows of the real stack, driven only by scroll (nothing moves on its own).
export default function StackBand({ label }) {
  const ref = useRef(null);
  useScrub(ref, (progress, element) => {
    const [first, second] = element.querySelectorAll('.band-track');
    first.style.translate = `${-progress * 28}% 0`;
    second.style.translate = `${(progress - 1) * 28}% 0`;
  });

  return <section ref={ref} className="stack-band" aria-label={label}>
    <p className="visually-hidden">{ROWS.flat().join(', ')}</p>
    {ROWS.map((row, i) => <div className="band-row" aria-hidden="true" key={i}>
      <div className="band-track">{[...row, ...row].map((name, n) => <span key={`${name}-${n}`}>{name}</span>)}</div>
    </div>)}
  </section>;
}
