// Geometry for the scene: the cluster crystals and one faceted shape per project.
// Every function returns a Float32Array of [position, barycentric, normal] vertices (9 floats each).
// Barycentric values drive the thin edge lines. Face normals are computed once here, and the shader
// flips them toward the camera, so winding is free.

export const seeded = seed => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

function faceNormal(a, b, c) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const length = Math.hypot(n[0], n[1], n[2]);
  return length > 1e-9 ? n.map(value => value / length) : [0, 0, 1];
}

function builder() {
  const data = [];
  // `hide` lists vertices whose opposite edge is not drawn (the diagonal inside a flat face).
  const tri = (a, b, c, ...hide) => {
    const normal = faceNormal(a, b, c);
    // A collapsed triangle (poles of the surfaces) covers no pixels; leave it out.
    if (normal[0] === 0 && normal[1] === 0 && normal[2] === 1 && Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) < 1e-9) return;
    [a, b, c].forEach((point, i) => {
      const bary = [0, 0, 0];
      bary[i] = 1;
      hide.forEach(index => { bary[index] = 1; });
      data.push(...point, ...bary, ...normal);
    });
  };
  const quad = (a, b, c, d) => { tri(a, b, c, 1); tri(a, c, d, 2); };
  return { tri, quad, done: () => new Float32Array(data) };
}

// A faceted crystal: pointed top and bottom over an irregular prism.
export function crystal({ sides, radius, body, top, bottom, seed }) {
  const rand = seeded(seed);
  const ring = y => Array.from({ length: sides }, (_, i) => {
    const a = (i / sides) * Math.PI * 2 + (rand() - 0.5) * 0.35;
    const r = radius * (0.78 + rand() * 0.42);
    return [Math.cos(a) * r, y + (rand() - 0.5) * body * 0.22, Math.sin(a) * r];
  });
  const upper = ring(body / 2);
  const lower = ring(-body / 2);
  const apex = [(rand() - 0.5) * radius * 0.7, body / 2 + top, (rand() - 0.5) * radius * 0.7];
  const base = [(rand() - 0.5) * radius * 0.4, -body / 2 - bottom, (rand() - 0.5) * radius * 0.4];
  const { tri, quad, done } = builder();
  for (let i = 0; i < sides; i += 1) {
    const j = (i + 1) % sides;
    tri(apex, upper[j], upper[i]);
    quad(upper[i], upper[j], lower[j], lower[i]);
    tri(base, lower[i], lower[j]);
  }
  return done();
}

// A flat outline cut like a gem: raised centre, bevelled rim, straight sides.
// The outline must be visible from its origin (star-shaped), so a fan can close each face.
// `flat` gives a smooth face without the spokes from the centre.
function gem(outline, depth, { bevel = 0.84, flat = false } = {}) {
  const { tri, quad, done } = builder();
  const at = (point, scale, z) => [point[0] * scale, point[1] * scale, z];
  outline.forEach((p, i) => {
    const q = outline[(i + 1) % outline.length];
    [1, -1].forEach(side => {
      tri([0, 0, side * depth * (flat ? 1 : 1.45)], at(p, bevel, side * depth), at(q, bevel, side * depth), ...(flat ? [1, 2] : []));
      quad(at(p, bevel, side * depth), at(q, bevel, side * depth), at(q, 1, side * depth * 0.4), at(p, 1, side * depth * 0.4));
    });
    quad(at(p, 1, depth * 0.4), at(q, 1, depth * 0.4), at(q, 1, -depth * 0.4), at(p, 1, -depth * 0.4));
  });
  return done();
}

// Rows of points joined into a closed surface (used by the ring, the bean and the tower).
function surface(rows, columns, point) {
  const { quad, done } = builder();
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < columns; c += 1) quad(point(r, c), point(r, c + 1), point(r + 1, c + 1), point(r + 1, c));
  }
  return done();
}

const join = (...parts) => {
  const out = new Float32Array(parts.reduce((total, part) => total + part.length, 0));
  parts.reduce((offset, part) => { out.set(part, offset); return offset + part.length; }, 0);
  return out;
};

// Citizen safety: a shield.
const shield = () => gem([[0, 1.12], [0.5, 0.98], [0.98, 0.92], [0.94, 0.14], [0.66, -0.52], [0, -1.22], [-0.66, -0.52], [-0.94, 0.14], [-0.98, 0.92], [-0.5, 0.98]], 0.24);

// Hardware sales and service: a processor, a square chip with its pins.
const chip = () => {
  const outline = [];
  const side = [[0.78, -0.78], [0.78, -0.56], [1.08, -0.5], [1.08, -0.34], [0.78, -0.28], [0.78, -0.08], [1.08, -0.02], [1.08, 0.14], [0.78, 0.2], [0.78, 0.4], [1.08, 0.46], [1.08, 0.62], [0.78, 0.68]];
  for (let turn = 0; turn < 4; turn += 1) {
    side.forEach(([x, y]) => {
      const a = (turn * Math.PI) / 2;
      outline.push([x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]);
    });
  }
  const die = [[0.44, 0.44], [-0.44, 0.44], [-0.44, -0.44], [0.44, -0.44]];
  // The board with its pins, plus the raised die in the middle.
  return join(gem(outline, 0.16, { bevel: 0.9, flat: true }), gem(die, 0.34, { bevel: 0.72 }));
};

// Emergency button: an alarm burst, an octahedron with a spike on every face.
const burst = () => {
  const { tri, done } = builder();
  const core = 0.62;
  const spike = 0.78;
  [1, -1].forEach(x => [1, -1].forEach(y => [1, -1].forEach(z => {
    const corners = [[x * core, 0, 0], [0, y * core, 0], [0, 0, z * core]];
    const tip = [x * spike, y * spike, z * spike];
    corners.forEach((corner, i) => tri(tip, corner, corners[(i + 1) % 3]));
  })));
  [[1.25, 0, 0], [-1.25, 0, 0], [0, 1.25, 0], [0, -1.25, 0]].forEach(([x, y]) => {
    const rim = x ? [[0, core, 0], [0, 0, core], [0, -core, 0], [0, 0, -core]] : [[core, 0, 0], [0, 0, core], [-core, 0, 0], [0, 0, -core]];
    rim.forEach((point, i) => tri([x, y, 0], point, rim[(i + 1) % 4]));
  });
  return done();
};

// Clinic management: a medical cross.
const cross = () => gem([[0.38, 1.12], [0.38, 0.38], [1.12, 0.38], [1.12, -0.38], [0.38, -0.38], [0.38, -1.12], [-0.38, -1.12], [-0.38, -0.38], [-1.12, -0.38], [-1.12, 0.38], [-0.38, 0.38], [-0.38, 1.12]], 0.27);

// LoopShare: a closed loop.
const loop = () => surface(14, 6, (r, c) => {
  const a = (r / 14) * Math.PI * 2;
  const b = (c / 6) * Math.PI * 2 + a * 0.5;
  const radius = 0.86 + Math.cos(b) * 0.32;
  return [Math.cos(a) * radius, Math.sin(a) * radius, Math.sin(b) * 0.32];
});

// Logistics: an arrow in motion.
const arrow = () => gem([[1.28, 0], [0.12, 0.98], [0.12, 0.42], [-1.18, 0.42], [-0.82, 0], [-1.18, -0.42], [0.12, -0.42], [0.12, -0.98]], 0.25);

// Corporate site: a stepped office tower.
const tower = () => {
  const profile = [[0, -1.25], [0.72, -1.2], [0.7, -0.3], [0.52, -0.24], [0.5, 0.45], [0.33, 0.51], [0.3, 1.02], [0, 1.38]];
  return surface(profile.length - 1, 4, (r, c) => {
    const [radius, y] = profile[r];
    const a = (c / 4) * Math.PI * 2 + Math.PI / 4;
    return [Math.cos(a) * radius, y, Math.sin(a) * radius];
  });
};

// Coffee shop: a coffee bean, two halves split by an S-shaped groove.
const beanHalf = side => surface(8, 7, (r, c) => {
  const lat = (r / 8) * Math.PI - Math.PI / 2;
  const lon = ((c % 7) / 6) * Math.PI - Math.PI / 2; // the last step closes the flat inner face
  const y = Math.sin(lat) * 1.18;
  const groove = Math.sin(y * 2.3) * 0.17;
  return [groove + side * (0.075 + Math.cos(lat) * Math.cos(lon) * 0.76), y, Math.cos(lat) * Math.sin(lon) * 0.52];
});
const bean = () => join(beanHalf(1), beanHalf(-1));

// Keys match src/data/projects.js. `tilt` is the resting [x, z] rotation that reads best.
export const PROJECT_SHAPES = {
  shield: { build: shield, tilt: [0.05, -0.1] },
  wiltech: { build: chip, tilt: [0.18, 0.2] },
  panic: { build: burst, tilt: [0.35, 0.25] },
  nursing: { build: cross, tilt: [0.12, -0.16] },
  loop: { build: loop, tilt: [0.55, -0.3] },
  kaypikani: { build: arrow, tilt: [0.1, 0.24] },
  osdav: { build: tower, tilt: [0.2, -0.12] },
  prediletta: { build: bean, tilt: [0.1, -0.42] },
};
