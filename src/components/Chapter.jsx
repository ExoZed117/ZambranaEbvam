// One screen of the story. `pose` tells the 3D stage what to show behind it
// (cluster, focus0..focus4, project:<key>, scatter, end).
export default function Chapter({ id, pose, label, className = '', children }) {
  return <section id={id} className={`chapter ${className}`.trim()} data-pose={pose} data-label={label}>
    <div className="copy">{children}</div>
  </section>;
}

// Heading whose lines rise out of a mask when the chapter arrives.
export function Title({ as = 'h2', lines, className }) {
  const Tag = as;
  return <Tag className={className}>{lines.map(line => <span key={line}><i>{line}</i></span>)}</Tag>;
}
