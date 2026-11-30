// Subscribes to a media query, including Safari 13 where only addListener exists.
export function watchMedia(query, onChange) {
  if (query.addEventListener) {
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }
  query.addListener(onChange);
  return () => query.removeListener(onChange);
}
