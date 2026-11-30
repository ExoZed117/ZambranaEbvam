// Hand-written WebGL2 scene (no 3D library): an obsidian crystal cluster that breaks apart on scroll.

import { crystal, seeded, PROJECT_SHAPES } from './shapes';

const VERT = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aBary;
layout(location=2) in vec3 aNormal;
uniform mat4 uProj, uView, uModel;
uniform vec2 uShift;
out vec3 vWorld;
out vec3 vBary;
out vec3 vNormal;
out float vHeight;
void main() {
  vec4 world = uModel * vec4(aPos, 1.0);
  vWorld = world.xyz;
  vBary = aBary;
  vNormal = mat3(uModel) * aNormal; // rotation and uniform scale only
  vHeight = aPos.y;
  gl_Position = uProj * uView * world;
  gl_Position.xy += uShift * gl_Position.w;
}`;

const FRAG = `#version 300 es
precision highp float;
in vec3 vWorld;
in vec3 vBary;
in vec3 vNormal;
in float vHeight;
uniform vec3 uCam;
uniform float uLight;   // overall brightness of this shard
uniform float uEdge;    // edge line strength
uniform float uTime;
out vec4 outColor;

float softbox(vec3 r, vec3 dir, float tight) { return smoothstep(tight, 1.0, dot(r, normalize(dir))); }

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCam - vWorld);
  if (dot(n, v) < 0.0) n = -n;
  vec3 r = reflect(-v, n);
  float sweep = sin(uTime * 0.23) * 0.6;
  // A monochrome photo studio reflected in polished stone.
  float env = softbox(r, vec3(-0.7 + sweep, 0.55, 0.45), 0.72) * 0.85
            + softbox(r, vec3(0.85, 0.05, 0.25 - sweep), 0.82) * 0.55
            + softbox(r, vec3(0.1, -0.9, 0.35), 0.8) * 0.2
            + smoothstep(0.07, 0.0, abs(r.y - 0.22 - sweep * 0.2)) * 0.22
            + pow(max(r.y, 0.0), 3.0) * 0.16;
  float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  float diffuse = max(dot(n, normalize(vec3(-0.5, 0.7, 0.6))), 0.0);
  float core = smoothstep(1.6, -0.2, abs(vHeight)) * 0.025;
  float shade = 0.022 + diffuse * 0.13 + core + env * (0.55 + 0.45 * fresnel) + fresnel * 0.3;

  // Hidden edges have a constant barycentric, so fwidth is 0 and smoothstep(0, 0, x) is undefined
  // (visible as grain on some GPUs). The floor keeps it defined.
  vec3 width = max(fwidth(vBary) * 1.25, vec3(0.0001));
  vec3 inside = smoothstep(vec3(0.0), width, vBary);
  float edge = 1.0 - min(min(inside.x, inside.y), inside.z);
  shade += edge * uEdge * (0.35 + 0.65 * (fresnel + env));

  shade *= uLight;
  float fog = smoothstep(6.5, 13.0, length(uCam - vWorld));
  shade = mix(shade, 0.0196, fog);
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  outColor = vec4(vec3(pow(max(shade, 0.0), 0.92) + (grain - 0.5) / 160.0), 1.0);
}`;

const DUST_VERT = `#version 300 es
layout(location=0) in vec3 aPos;
uniform mat4 uProj, uView;
uniform float uTime, uPixel;
out float vFade;
void main() {
  vec3 p = aPos;
  p.y = mod(p.y + uTime * 0.05 + 4.0, 8.0) - 4.0;
  vec4 view = uView * vec4(p, 1.0);
  gl_Position = uProj * view;
  gl_PointSize = uPixel * 9.0 / -view.z;
  vFade = smoothstep(14.0, 3.0, -view.z);
}`;

const DUST_FRAG = `#version 300 es
precision mediump float;
in float vFade;
out vec4 outColor;
void main() {
  float d = length(gl_PointCoord - 0.5);
  outColor = vec4(vec3(1.0), smoothstep(0.5, 0.1, d) * vFade * 0.35);
}`;

// ---------- tiny math ----------
const perspective = (fov, aspect, near, far) => {
  const f = 1 / Math.tan(fov / 2);
  return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0];
};
const multiply = (a, b) => {
  const out = new Array(16).fill(0);
  for (let c = 0; c < 4; c += 1) for (let r = 0; r < 4; r += 1) for (let k = 0; k < 4; k += 1) out[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
  return out;
};
const translate = (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
const scaling = s => [s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1];
const rotX = a => [1, 0, 0, 0, 0, Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1];
const rotY = a => [Math.cos(a), 0, -Math.sin(a), 0, 0, 1, 0, 0, Math.sin(a), 0, Math.cos(a), 0, 0, 0, 0, 1];
const rotZ = a => [Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);

// Poses: [x, y, z, rotX, rotY, rotZ, scale, light]
const CLUSTER = [
  [0, 0.05, 0, 0, 0.35, -0.09, 1, 1],
  [-1.25, -0.85, 0.35, 0.1, 0.8, 0.52, 0.9, 0.85],
  [1.2, -0.95, 0.3, -0.05, 0.2, -0.62, 0.95, 0.85],
  [-0.72, -0.55, -0.85, -0.2, 1.4, 0.3, 1.05, 0.65],
  [0.85, -0.25, -0.9, 0.15, 2.2, -0.34, 1.1, 0.65],
];
const SCATTER = [
  [0.4, 0.2, -3.6, 0.1, 1.6, -0.2, 1, 0.34],
  [-2.7, -1.5, -1.8, 0.6, 1.9, 1.1, 0.75, 0.3],
  [2.5, 1.5, -2.4, -0.5, 0.9, -1.2, 0.8, 0.3],
  [-2.2, 1.7, -3.2, -0.8, 2.6, 0.9, 0.85, 0.28],
  [2.4, -1.7, -2.8, 0.7, 3.2, -0.8, 0.85, 0.28],
];
const FOCUS = [0, 0, 1.15, 0.12, 0, -0.16, 1.42, 1.15];
const PROJECT_KEYS = Object.keys(PROJECT_SHAPES);
const FIRST_SHAPE = CLUSTER.length;       // mesh index of the first project shape
const STORED = [0, -1.6, -2.4, 0, -1.2, 0, 0, 1]; // a project shape waiting, scaled to nothing
const stored = () => PROJECT_KEYS.map(() => STORED);

// Named poses. Pages script the scene by listing one name per section:
// cluster (assembled), focus0..focus4 (one shard steps forward), project:<key> (that project's shape steps
// forward), scatter (background), end (reassembled, centred). Returns one pose per mesh.
function posesFor(name = 'cluster') {
  if (name.startsWith('project:')) {
    const key = name.slice(8);
    const shapes = PROJECT_KEYS.map(k => (k === key ? [0, 0.1, 1.15, PROJECT_SHAPES[k].tilt[0], 0, PROJECT_SHAPES[k].tilt[1], 0.9, 1.15] : STORED));
    return [...SCATTER, ...shapes];
  }
  return [...clusterPoses(name), ...stored()];
}

function clusterPoses(name) {
  if (name.startsWith('focus')) {
    const index = Number(name.slice(5)) || 0;
    const tilt = index % 2 ? -0.28 : 0.24;
    return SCATTER.map((pose, i) => (i === index ? [...FOCUS.slice(0, 5), tilt, index === 0 ? 1.05 : FOCUS[6], FOCUS[7]] : pose));
  }
  if (name === 'scatter') return SCATTER.map(p => [p[0] * 1.15, p[1], p[2] - 0.8, p[3], p[4] + 1, p[5], p[6], p[7] * 1.8]);
  if (name === 'end') return CLUSTER.map(p => [p[0] * 0.58, p[1] * 0.58 + 0.78, p[2], p[3], p[4], p[5], p[6] * 0.6, p[7]]);
  return CLUSTER;
}

export function createScene(canvas, { reduced = false } = {}) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  const program = (vs, fs) => {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([type, source]) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      gl.attachShader(p, shader);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  };

  let solid; let dust; let meshes; let dustVao; let u; let du;
  const DUST = 420;
  const build = () => {
    solid = program(VERT, FRAG);
    dust = program(DUST_VERT, DUST_FRAG);
    u = Object.fromEntries(['uProj', 'uView', 'uModel', 'uShift', 'uCam', 'uLight', 'uEdge', 'uTime'].map(n => [n, gl.getUniformLocation(solid, n)]));
    du = Object.fromEntries(['uProj', 'uView', 'uTime', 'uPixel'].map(n => [n, gl.getUniformLocation(dust, n)]));
    const vao = (data, layout, stride) => {
      const array = gl.createVertexArray();
      gl.bindVertexArray(array);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      layout.forEach(([index, offset]) => {
        gl.enableVertexAttribArray(index);
        gl.vertexAttribPointer(index, 3, gl.FLOAT, false, stride, offset);
      });
      return { array, count: data.byteLength / stride };
    };
    meshes = [
      { sides: 6, radius: 0.74, body: 1.9, top: 1.15, bottom: 0.75, seed: 11 },
      { sides: 5, radius: 0.36, body: 0.95, top: 0.6, bottom: 0.4, seed: 23 },
      { sides: 5, radius: 0.38, body: 1.05, top: 0.65, bottom: 0.35, seed: 37 },
      { sides: 6, radius: 0.34, body: 1.2, top: 0.55, bottom: 0.4, seed: 41 },
      { sides: 5, radius: 0.32, body: 1.3, top: 0.7, bottom: 0.35, seed: 59 },
    ].map(spec => crystal(spec))
      .concat(PROJECT_KEYS.map(key => PROJECT_SHAPES[key].build()))
      .map(data => vao(data, [[0, 0], [1, 12], [2, 24]], 36));
    const rand = seeded(97);
    const points = new Float32Array(DUST * 3);
    for (let i = 0; i < DUST; i += 1) points.set([(rand() - 0.5) * 14, (rand() - 0.5) * 8, (rand() - 0.5) * 9 - 1], i * 3);
    dustVao = vao(points, [[0, 0]], 12);
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0.0196, 0.0196, 0.0196, 1);
  };
  build();

  let chapter = 0;          // continuous scroll position in chapters
  let script = ['cluster'];
  const spin = new Array(FIRST_SHAPE).fill(0);
  // On first load the cluster flies in from a wide scatter.
  const current = posesFor('cluster').map((p, i) => (reduced || i >= FIRST_SHAPE ? [...p] : [SCATTER[i][0] * 1.8, SCATTER[i][1] * 1.8, p[2] - 2, p[3] + 1.4, p[4] - 2, p[5], p[6], 0]));
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const shift = { x: 0, y: 0 };
  let paused = false;
  let time = 4;
  let last = 0;
  let frame = 0;
  let pixel = 1;

  const resize = () => {
    // Phones get a lower cap: fewer pixels, less battery and heat.
    pixel = Math.min(window.devicePixelRatio || 1, canvas.clientWidth <= 900 ? 1.35 : 1.6);
    const width = Math.round(canvas.clientWidth * pixel);
    const height = Math.round(canvas.clientHeight * pixel);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
  };

  const draw = (now) => {
    frame = 0;
    if (gl.isContextLost()) return;
    const dt = last ? Math.min((now - last) / 1000, 0.1) : 0.016; // keeps pace on slow devices
    last = now;
    const idle = !paused && !reduced;
    if (idle) time += dt;
    const follow = reduced ? 1 : 1 - Math.exp(-dt * 4.2);

    const at = Math.min(script.length - 1, reduced ? Math.round(chapter) : chapter);
    const from = script[Math.floor(at)];
    const to = script[Math.ceil(at)];
    const a = posesFor(from);
    const b = posesFor(to);
    const t = ease(at - Math.floor(at));
    const nearest = script[Math.round(at)];
    let focusIndex = nearest.startsWith('focus') ? Number(nearest.slice(5)) : -1;
    if (nearest.startsWith('project:')) focusIndex = FIRST_SHAPE + PROJECT_KEYS.indexOf(nearest.slice(8));
    let moving = false;
    current.forEach((pose, i) => pose.forEach((value, k) => {
      const goal = lerp(a[i][k], b[i][k], t);
      pose[k] = lerp(value, goal, follow);
      if (Math.abs(goal - pose[k]) > 0.002) moving = true;
    }));

    const narrow = canvas.clientWidth <= 900;
    const centred = lerp(from === 'end' ? 1 : 0, to === 'end' ? 1 : 0, t);
    const goalX = narrow ? 0 : lerp(0.42, 0, centred);
    const goalY = narrow ? lerp(0.44, 0.3, centred) : lerp(0, 0.16, centred);
    shift.x = lerp(shift.x, goalX, follow);
    shift.y = lerp(shift.y, goalY, follow);
    pointer.sx = lerp(pointer.sx, reduced ? 0 : pointer.x, follow);
    pointer.sy = lerp(pointer.sy, reduced ? 0 : pointer.y, follow);

    resize();
    const aspect = canvas.width / canvas.height;
    const distance = narrow ? Math.max(9.6, 5.2 / aspect) : Math.max(7.4, 10.4 / aspect);
    const cam = [0, 0.15, distance];
    const proj = perspective(0.62, aspect, 0.1, 40);
    const view = translate(-cam[0], -cam[1], -cam[2]);
    const group = multiply(rotX(pointer.sy * 0.14), rotY(pointer.sx * 0.28 + Math.sin(time * 0.16) * 0.22));

    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(solid);
    gl.disable(gl.BLEND);
    gl.depthMask(true);
    gl.uniformMatrix4fv(u.uProj, false, proj);
    gl.uniformMatrix4fv(u.uView, false, view);
    gl.uniform3fv(u.uCam, cam);
    gl.uniform2f(u.uShift, shift.x, shift.y);
    gl.uniform1f(u.uTime, time);
    meshes.forEach((mesh, i) => {
      const [x, y, z, rx, ry, rz, s, light] = current[i];
      if (s < (i < FIRST_SHAPE ? 0.02 : 0.1)) return; // stored (or nearly stored) project shapes are not drawn
      const focused = focusIndex === i;
      const float = Math.sin(time * 0.7 + i * 1.9) * 0.05;
      let turn;
      if (i < FIRST_SHAPE) {
        if (focused && idle) spin[i] += dt * 0.32; // accumulates, so losing focus never snaps
        turn = spin[i] + Math.sin(time * 0.2 + i) * 0.12;
      } else {
        turn = Math.sin(time * 0.45) * 0.7; // swings instead of spinning, so the silhouette stays readable
      }
      const size = narrow && i >= FIRST_SHAPE ? s * 0.9 : s; // wide shapes must fit a phone
      const local = multiply(rotZ(rz), multiply(rotX(rx), multiply(rotY(ry + turn), scaling(size))));
      gl.uniformMatrix4fv(u.uModel, false, multiply(group, multiply(translate(x, y + float, z), local)));
      const isShape = i >= FIRST_SHAPE;
      gl.uniform1f(u.uLight, light * (narrow ? 2.1 : 1) * (isShape ? 1.25 : 1));
      gl.uniform1f(u.uEdge, focused ? (isShape ? 1.15 : 0.75) : 0.34);
      gl.bindVertexArray(mesh.array);
      gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
    });

    gl.useProgram(dust);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.depthMask(false);
    gl.uniformMatrix4fv(du.uProj, false, proj);
    gl.uniformMatrix4fv(du.uView, false, multiply(view, group));
    gl.uniform1f(du.uTime, time);
    gl.uniform1f(du.uPixel, pixel);
    gl.bindVertexArray(dustVao.array);
    gl.drawArrays(gl.POINTS, 0, DUST);

    const settling = moving || Math.abs(pointer.x - pointer.sx) > 0.002 || Math.abs(goalX - shift.x) > 0.002;
    if (idle || (!reduced && settling)) request();
  };

  function request() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
  }

  const onVisibility = () => { last = 0; request(); };
  const onLost = event => { event.preventDefault(); cancelAnimationFrame(frame); frame = 0; };
  const onRestored = () => { build(); request(); };
  document.addEventListener('visibilitychange', onVisibility);
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);
  window.addEventListener('resize', request);
  request();

  return {
    setChapter(value) { chapter = value; request(); },
    setScript(names) { script = names.length ? names : ['cluster']; request(); },
    setPointer(x, y) { pointer.x = x; pointer.y = y; request(); },
    setPaused(value) { paused = value; last = 0; request(); },
    destroy() {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      window.removeEventListener('resize', request);
    },
  };
}
