import { useEffect } from 'react';

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// One delegated listener for the whole app (mouse/pen only):
// - `.button` leans a few px toward the cursor (magnetic), via the independent `translate` property.
// - `[data-spot]` gets --mx/--my so CSS can paint a light under the pointer.
export function usePointerFx() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let magnet = null;
    let offset = { x: 0, y: 0 };

    const release = () => {
      if (magnet) magnet.style.translate = '';
      magnet = null;
      offset = { x: 0, y: 0 };
    };
    const onMove = event => {
      if (!fine.matches || event.pointerType === 'touch') return;
      const target = event.target instanceof Element ? event.target : null;
      const spot = target?.closest('[data-spot]');
      if (spot) {
        const box = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${event.clientX - box.left}px`);
        spot.style.setProperty('--my', `${event.clientY - box.top}px`);
      }
      const button = reduced.matches ? null : target?.closest('.button');
      if (button !== magnet) release();
      if (!button) return;
      magnet = button;
      const box = button.getBoundingClientRect();
      // Subtract the current offset so the button does not chase its own movement.
      const dx = event.clientX - (box.left - offset.x + box.width / 2);
      const dy = event.clientY - (box.top - offset.y + box.height / 2);
      offset = { x: clamp(dx * 0.18, -8, 8), y: clamp(dy * 0.3, -6, 6) };
      button.style.translate = `${offset.x}px ${offset.y}px`;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', release);
    return () => {
      release();
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', release);
    };
  }, []);
}
