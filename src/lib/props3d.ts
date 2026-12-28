/* Real 3D props for the homepage: a modelled laptop and a modelled developer
   figure, lit by three coloured lights and viewed through a perspective camera
   (ogl, the same renderer the language-brain scene uses). Every prop is built
   from geometry, so it has real volume, real depth and real parallax as the
   camera and the prop move. Nothing here is a tilted picture. */

import { Renderer, Camera, Transform, Program, Mesh, Geometry, Texture } from "ogl";

const VERT = `
attribute vec3 position;
attribute vec3 normal;
attribute vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;
varying vec3 vNormal;
varying vec3 vView;
varying vec2 vUv;
void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = `
precision highp float;
varying vec3 vNormal;
varying vec3 vView;
varying vec2 vUv;
uniform vec3 uColor;
uniform float uMetal;
uniform float uShine;
uniform vec3 uKeyDir;
uniform vec3 uKeyCol;
uniform vec3 uFillDir;
uniform vec3 uFillCol;
uniform vec3 uRimDir;
uniform vec3 uRimCol;
uniform vec3 uAmbient;
uniform vec3 uEmissive;
uniform vec3 uFresnel;
uniform sampler2D uMap;
uniform float uUseMap;
void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vView);
  vec3 base = uUseMap > 0.5 ? texture2D(uMap, vUv).rgb : uColor;
  vec3 col = uAmbient * base;

  vec3 L1 = normalize(uKeyDir);
  vec3 H1 = normalize(L1 + V);
  float d1 = max(dot(N, L1), 0.0);
  float s1 = pow(max(dot(N, H1), 0.0), uShine);
  col += uKeyCol * base * d1 + uKeyCol * s1 * uMetal;

  vec3 L2 = normalize(uFillDir);
  vec3 H2 = normalize(L2 + V);
  float d2 = max(dot(N, L2), 0.0);
  float s2 = pow(max(dot(N, H2), 0.0), uShine);
  col += uFillCol * base * d2 * 0.85 + uFillCol * s2 * uMetal * 0.6;

  vec3 L3 = normalize(uRimDir);
  float d3 = max(dot(N, L3), 0.0);
  col += uRimCol * base * d3 * 0.9;

  float f = pow(1.0 - max(dot(N, V), 0.0), 2.6);
  col += uFresnel * f;
  col += uEmissive;
  gl_FragColor = vec4(col, 1.0);
}`;

const GLOW_FRAG = `
precision highp float;
varying vec3 vNormal;
varying vec3 vView;
varying vec2 vUv;
uniform vec3 uColor;
uniform float uAlpha;
void main() {
  float f = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 1.6);
  gl_FragColor = vec4(uColor, uAlpha * (0.3 + 0.7 * f));
}`;

type Vec3 = [number, number, number];

const LIGHTS = {
  uKeyDir: { value: [-0.55, 0.85, 0.6] as Vec3 },
  uKeyCol: { value: [0.95, 0.72, 1.0] as Vec3 },
  uFillDir: { value: [0.85, 0.25, 0.55] as Vec3 },
  uFillCol: { value: [0.42, 0.55, 1.0] as Vec3 },
  uRimDir: { value: [-0.15, 0.55, -0.85] as Vec3 },
  uRimCol: { value: [0.85, 0.5, 1.35] as Vec3 },
  uAmbient: { value: [0.1, 0.11, 0.2] as Vec3 },
};

let whiteTexture: Texture | null = null;
function fallbackTexture(gl: WebGLRenderingContext) {
  if (!whiteTexture) {
    const c = document.createElement("canvas");
    c.width = 1;
    c.height = 1;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 1, 1);
    whiteTexture = new Texture(gl, { image: c, generateMipmaps: false });
  }
  return whiteTexture;
}

function material(
  gl: WebGLRenderingContext,
  opts: {
    color?: Vec3;
    metal?: number;
    shine?: number;
    emissive?: Vec3;
    fresnel?: Vec3;
    map?: Texture;
    glow?: boolean;
    glowAlpha?: number;
    side?: "back" | "none";
  },
) {
  const uniforms = {
    ...LIGHTS,
    uColor: { value: opts.color ?? [0.2, 0.22, 0.38] },
    uMetal: { value: opts.metal ?? 0.4 },
    uShine: { value: opts.shine ?? 40 },
    uEmissive: { value: opts.emissive ?? [0, 0, 0] },
    uFresnel: { value: opts.fresnel ?? [0.05, 0.04, 0.12] },
    uMap: { value: opts.map ?? fallbackTexture(gl) },
    uUseMap: { value: opts.map ? 1 : 0 },
    uAlpha: { value: opts.glowAlpha ?? 0.5 },
  };
  return new Program(gl, {
    vertex: VERT,
    fragment: opts.glow ? GLOW_FRAG : FRAG,
    uniforms,
    transparent: !!opts.glow,
    depthWrite: !opts.glow,
    depthTest: true,
    cullFace: null,
  });
}

/* ---------- geometry builders ---------- */

function roundedRectPts(w: number, d: number, r: number, segs: number) {
  const hw = Math.max(w / 2 - r, 0);
  const hd = Math.max(d / 2 - r, 0);
  const corners: [number, number, number][] = [
    [hw, hd, 0],
    [-hw, hd, Math.PI / 2],
    [-hw, -hd, Math.PI],
    [hw, -hd, -Math.PI / 2],
  ];
  const out: [number, number, number, number][] = [];
  for (const [cx, cz, a0] of corners) {
    for (let i = 0; i <= segs; i++) {
      const a = a0 + (i / segs) * (Math.PI / 2);
      const nx = Math.cos(a);
      const nz = Math.sin(a);
      out.push([cx + nx * r, cz + nz * r, nx, nz]);
    }
  }
  return out;
}

function slab(gl: WebGLRenderingContext, w: number, d: number, t: number, r: number, segs = 4) {
  const pts = roundedRectPts(w, d, r, segs);
  const pos: number[] = [];
  const nor: number[] = [];
  const uv: number[] = [];
  const hy = t / 2;
  const push = (p: Vec3, n: Vec3, u: number, v: number) => {
    pos.push(p[0], p[1], p[2]);
    nor.push(n[0], n[1], n[2]);
    uv.push(u, v);
  };
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const quad: [Vec3, Vec3][] = [
      [[a[0], -hy, a[1]], [a[2], 0, a[3]]],
      [[b[0], -hy, b[1]], [b[2], 0, b[3]]],
      [[b[0], hy, b[1]], [b[2], 0, b[3]]],
      [[a[0], hy, a[1]], [a[2], 0, a[3]]],
    ];
    for (const k of [0, 1, 2, 0, 2, 3]) {
      const [p, n] = quad[k];
      push(p, n, i / pts.length, k > 2 ? 1 : 0);
    }
  }
  for (const sign of [1, -1]) {
    const n: Vec3 = [0, sign, 0];
    for (let i = 1; i < pts.length - 1; i++) {
      const ring = [pts[0], pts[i], pts[i + 1]];
      const order = sign > 0 ? ring : [ring[0], ring[2], ring[1]];
      for (const q of order) {
        push([q[0], sign * hy, q[1]], n, q[0] / w + 0.5, q[1] / d + 0.5);
      }
    }
  }
  return new Geometry(gl, {
    position: { size: 3, data: new Float32Array(pos) },
    normal: { size: 3, data: new Float32Array(nor) },
    uv: { size: 2, data: new Float32Array(uv) },
  });
}

function plane(gl: WebGLRenderingContext, w: number, h: number) {
  const pos = new Float32Array([
    -w / 2, -h / 2, 0, w / 2, -h / 2, 0, w / 2, h / 2, 0, -w / 2, h / 2, 0,
  ]);
  const nor = new Float32Array([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1]);
  const uv = new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]);
  const index = new Uint16Array([0, 1, 2, 0, 2, 3]);
  return new Geometry(gl, {
    position: { size: 3, data: pos },
    normal: { size: 3, data: nor },
    uv: { size: 2, data: uv },
    index: { size: 1, data: index },
  });
}

function sphere(gl: WebGLRenderingContext, radius: number, seg = 32) {
  const pos: number[] = [];
  const nor: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  const rings = Math.max(8, Math.round(seg / 2));
  for (let y = 0; y <= rings; y++) {
    const v = y / rings;
    const phi = v * Math.PI;
    for (let x = 0; x <= seg; x++) {
      const u = x / seg;
      const theta = u * Math.PI * 2;
      const nx = Math.sin(phi) * Math.cos(theta);
      const ny = Math.cos(phi);
      const nz = Math.sin(phi) * Math.sin(theta);
      pos.push(nx * radius, ny * radius, nz * radius);
      nor.push(nx, ny, nz);
      uv.push(u, 1 - v);
    }
  }
  for (let y = 0; y < rings; y++) {
    for (let x = 0; x < seg; x++) {
      const a = y * (seg + 1) + x;
      const b = a + seg + 1;
      index.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  return new Geometry(gl, {
    position: { size: 3, data: new Float32Array(pos) },
    normal: { size: 3, data: new Float32Array(nor) },
    uv: { size: 2, data: new Float32Array(uv) },
    index: { size: 1, data: new Uint16Array(index) },
  });
}

function torus(gl: WebGLRenderingContext, radius: number, tube: number, seg = 96, tubeSeg = 12) {
  const pos: number[] = [];
  const nor: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= seg; i++) {
    const u = (i / seg) * Math.PI * 2;
    const cu = Math.cos(u);
    const su = Math.sin(u);
    for (let j = 0; j <= tubeSeg; j++) {
      const v = (j / tubeSeg) * Math.PI * 2;
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      const nx = cu * cv;
      const ny = sv;
      const nz = su * cv;
      pos.push((radius + tube * cv) * cu, tube * sv, (radius + tube * cv) * su);
      nor.push(nx, ny, nz);
      uv.push(i / seg, j / tubeSeg);
    }
  }
  for (let i = 0; i < seg; i++) {
    for (let j = 0; j < tubeSeg; j++) {
      const a = i * (tubeSeg + 1) + j;
      const b = a + tubeSeg + 1;
      index.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  return new Geometry(gl, {
    position: { size: 3, data: new Float32Array(pos) },
    normal: { size: 3, data: new Float32Array(nor) },
    uv: { size: 2, data: new Float32Array(uv) },
    index: { size: 1, data: new Uint16Array(index) },
  });
}

/* ---------- screen texture ---------- */

const TOKENS = ["#c792ea", "#82aaff", "#c3e88d", "#ffcb6b", "#f78c6c", "#89ddff", "#e8e6ff"];

function screenCanvas(lines: string[], tint: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d")!;
  const bg = ctx.createLinearGradient(0, 0, 512, 320);
  bg.addColorStop(0, "#070a1e");
  bg.addColorStop(1, "#0d0a24");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = "#1b1f45";
  ctx.fillRect(0, 0, 512, 26);
  ["#ff6b81", "#ffd166", "#4ade80"].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(18 + i * 16, 13, 5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = tint;
  ctx.font = "600 12px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("~/izdrail — zsh", 74, 17);

  ctx.font = "13px ui-monospace, SFMono-Regular, Menlo, monospace";
  let y = 52;
  lines.forEach((line, row) => {
    ctx.fillStyle = "#4b5385";
    ctx.fillText(String(row + 1).padStart(2, " "), 12, y);
    let x = 40;
    const parts = line.split("|");
    parts.forEach((part, i) => {
      ctx.fillStyle = TOKENS[i % TOKENS.length];
      ctx.fillText(part, x, y);
      x += ctx.measureText(part).width;
    });
    y += 21;
  });

  const glow = ctx.createRadialGradient(256, 320, 20, 256, 320, 320);
  glow.addColorStop(0, "rgba(120, 90, 255, 0.16)");
  glow.addColorStop(1, "rgba(120, 90, 255, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 320);
  return canvas;
}

function keyCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 200;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#12162f";
  ctx.fillRect(0, 0, 512, 200);
  const rows = 5;
  const cols = 14;
  const pad = 4;
  const kw = (512 - pad * (cols + 1)) / cols;
  const kh = (200 - pad * (rows + 1)) / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ctx.fillStyle = "#232a52";
      ctx.beginPath();
      const x = pad + c * (kw + pad);
      const yy = pad + r * (kh + pad);
      const radius = 3;
      ctx.moveTo(x + radius, yy);
      ctx.arcTo(x + kw, yy, x + kw, yy + kh, radius);
      ctx.arcTo(x + kw, yy + kh, x, yy + kh, radius);
      ctx.arcTo(x, yy + kh, x, yy, radius);
      ctx.arcTo(x, yy, x + kw, yy, radius);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#39406f";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }
  return canvas;
}

/* ---------- stage ---------- */

type Stage = {
  gl: WebGLRenderingContext;
  renderer: Renderer;
  camera: Camera;
  scene: Transform;
  canvas: HTMLCanvasElement;
  dispose: () => void;
};

function createStage(container: HTMLElement, fov: number): Stage {
  const renderer = new Renderer({ alpha: true, antialias: true, dpr: Math.min(window.devicePixelRatio || 1, 2) });
  const gl = renderer.gl as WebGLRenderingContext;
  gl.clearColor(0, 0, 0, 0);
  const canvas = gl.canvas as HTMLCanvasElement;
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  container.appendChild(canvas);

  const camera = new Camera(gl, { fov, near: 0.1, far: 60 });
  const scene = new Transform();

  const resize = () => {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h);
    camera.perspective({ aspect: w / h });
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  return {
    gl,
    renderer,
    camera,
    scene,
    canvas,
    dispose: () => {
      ro.disconnect();
      canvas.remove();
    },
  };
}

function laptopModel(gl: WebGLRenderingContext) {
  const group = new Transform();
  const bodyMat = material(gl, { color: [0.16, 0.19, 0.36], metal: 0.95, shine: 70, fresnel: [0.16, 0.13, 0.4] });
  const deckMat = material(gl, { color: [0.09, 0.11, 0.22], metal: 0.5, shine: 60 });
  const darkMat = material(gl, { color: [0.05, 0.06, 0.13], metal: 0.2, shine: 24 });

  const base = new Mesh(gl, { geometry: slab(gl, 3.0, 2.0, 0.13, 0.13), program: bodyMat });
  base.position.y = 0;
  base.setParent(group);

  const deck = new Mesh(gl, { geometry: slab(gl, 2.84, 1.84, 0.03, 0.12), program: deckMat });
  deck.position.y = 0.075;
  deck.setParent(group);

  const keys = new Mesh(gl, {
    geometry: plane(gl, 2.34, 0.92),
    program: material(gl, { map: new Texture(gl, { image: keyCanvas(), generateMipmaps: false }), metal: 0.25, shine: 30 }),
  });
  keys.rotation.x = -Math.PI / 2;
  keys.position.set(0, 0.093, 0.2);
  keys.setParent(group);

  const trackpad = new Mesh(gl, { geometry: slab(gl, 0.88, 0.56, 0.012, 0.07), program: darkMat });
  trackpad.position.set(0, 0.093, -0.62);
  trackpad.setParent(group);

  const lidGroup = new Transform();
  lidGroup.position.set(0, 0.06, -1.0);
  lidGroup.rotation.x = -0.12;
  lidGroup.setParent(group);

  const lid = new Mesh(gl, { geometry: slab(gl, 3.0, 2.0, 0.1, 0.13), program: bodyMat });
  lid.rotation.x = Math.PI / 2;
  lid.position.y = 1.0;
  lid.setParent(lidGroup);

  const screenTex = new Texture(gl, {
    image: screenCanvas(
      [
        "const| engineer |= {|",
        "  stack:| [|Laravel|, |Go|, |React|],|",
        "  focus:| '|backend| at |scale|',|",
        "  ships:| |fast|, |clean|, |tested|,|",
        "};|",
        "",
        "async |function| build|(idea)| {|",
        "  return| await| ship|(idea);|",
        "}|",
        "",
        "> |deploy| --prod| |izdrail.com|",
        "  |✓ |live| in |1.2s|",
      ],
      "#8f9bd8",
    ),
    generateMipmaps: false,
  });
  const display = new Mesh(gl, {
    geometry: plane(gl, 2.72, 1.7),
    program: material(gl, {
      map: screenTex,
      emissive: [0.05, 0.045, 0.13],
      metal: 0.0,
      shine: 8,
      fresnel: [0, 0, 0],
    }),
  });
  display.position.set(0, 1.0, 0.06);
  display.setParent(lidGroup);

  const hinge = new Mesh(gl, { geometry: slab(gl, 2.6, 0.08, 0.05, 0.02), program: darkMat });
  hinge.position.set(0, 0.07, -1.0);
  hinge.setParent(group);

  return { group, lidGroup };
}

function rings(gl: WebGLRenderingContext, group: Transform, radius: number, y: number, color: Vec3, alpha: number) {
  const ring = new Mesh(gl, {
    geometry: torus(gl, radius, 0.012, 120, 8),
    program: material(gl, { glow: true, color, glowAlpha: alpha }),
  });
  ring.position.y = y;
  ring.setParent(group);
  const halo = new Mesh(gl, {
    geometry: torus(gl, radius, 0.05, 120, 8),
    program: material(gl, { glow: true, color, glowAlpha: alpha * 0.4 }),
  });
  halo.position.y = y;
  halo.setParent(group);
  return ring;
}

function cube(gl: WebGLRenderingContext, size: number, color: Vec3, glow: number) {
  return new Mesh(gl, {
    geometry: slab(gl, size, size, size, size * 0.18),
    program: material(gl, { color, metal: 0.7, shine: 60, emissive: [color[0] * glow, color[1] * glow, color[2] * glow] }),
  });
}

/* ---------- laptop scene ---------- */

export function mountLaptop(container: HTMLElement, reduce: boolean) {
  const stage = createStage(container, 34);
  const { gl, renderer, camera, scene } = stage;
  camera.position.set(0.35, 1.4, 5.5);
  camera.lookAt([0, 0.55, 0]);

  const prop = new Transform();
  prop.setParent(scene);
  const { group: laptop, lidGroup } = laptopModel(gl);
  laptop.setParent(prop);
  laptop.position.y = -0.05;

  const ringA = rings(gl, prop, 2.25, -0.62, [0.72, 0.42, 1.0], 0.85);
  ringA.rotation.z = 0.16;
  const ringB = rings(gl, prop, 2.75, -0.74, [0.35, 0.55, 1.0], 0.5);
  ringB.rotation.z = -0.1;

  const cubes = [
    { mesh: cube(gl, 0.2, [0.62, 0.4, 1.0], 0.5), r: 2.2, y: 1.25, speed: 0.28, phase: 0.4 },
    { mesh: cube(gl, 0.15, [0.4, 0.62, 1.0], 0.6), r: 2.55, y: 0.45, speed: -0.2, phase: 2.1 },
    { mesh: cube(gl, 0.11, [0.8, 0.5, 1.0], 0.7), r: 1.85, y: 1.65, speed: 0.34, phase: 4.2 },
  ];
  cubes.forEach((c) => c.mesh.setParent(prop));

  let drag = 0;
  let dragTarget = 0;
  let pitch = 0;
  let pitchTarget = 0;
  let pointerDown = false;
  let lastX = 0;
  let lastY = 0;

  if (!reduce) {
    stage.canvas.style.cursor = "grab";
    stage.canvas.addEventListener("pointerdown", (e) => {
      pointerDown = true;
      lastX = e.clientX;
      lastY = e.clientY;
      stage.canvas.style.cursor = "grabbing";
    });
    window.addEventListener("pointermove", (e) => {
      if (!pointerDown) return;
      dragTarget += (e.clientX - lastX) * 0.008;
      pitchTarget = Math.max(-0.5, Math.min(0.5, pitchTarget + (e.clientY - lastY) * 0.004));
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener("pointerup", () => {
      pointerDown = false;
      stage.canvas.style.cursor = "grab";
    });
  }

  let raf = 0;
  let visible = true;
  const clock = { t: 0 };

  const draw = () => {
    raf = requestAnimationFrame(draw);
    if (!visible) return;
    if (!reduce) clock.t += 0.016;
    const t = clock.t;
    drag += (dragTarget - drag) * 0.08;
    pitch += (pitchTarget - pitch) * 0.08;

    prop.rotation.y = -0.34 + Math.sin(t * 0.32) * 0.26 + drag;
    prop.rotation.x = -0.06 + Math.sin(t * 0.26) * 0.02 + pitch;
    prop.position.y = Math.sin(t * 0.9) * 0.05;

    ringA.rotation.y = t * 0.12;
    ringB.rotation.y = -t * 0.09;
    lidGroup.rotation.x = -0.12 + Math.sin(t * 0.4) * 0.015;

    cubes.forEach((c) => {
      const a = t * c.speed + c.phase;
      c.mesh.position.set(Math.cos(a) * c.r, c.y + Math.sin(t * 0.8 + c.phase) * 0.12, Math.sin(a) * c.r * 0.55 - 0.2);
      c.mesh.rotation.y = a * 1.4;
      c.mesh.rotation.x = a * 0.7;
    });

    renderer.render({ scene, camera });
    if (reduce) cancelAnimationFrame(raf);
  };
  draw();

  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => (visible = e.isIntersecting)),
    { rootMargin: "120px" },
  );
  io.observe(container);

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    stage.dispose();
  };
}

/* ---------- developer figure scene ---------- */

export function mountFigure(container: HTMLElement, reduce: boolean) {
  const stage = createStage(container, 30);
  const { gl, renderer, camera, scene } = stage;
  camera.position.set(0.32, 0.46, 5.15);
  camera.lookAt([0, -0.32, 0]);

  const prop = new Transform();
  prop.setParent(scene);

  const skin = material(gl, { color: [0.9, 0.71, 0.62], metal: 0.12, shine: 30, fresnel: [0.2, 0.13, 0.12] });
  const skinDeep = material(gl, { color: [0.78, 0.58, 0.52], metal: 0.1, shine: 24, fresnel: [0.16, 0.1, 0.1] });
  const hoodie = material(gl, { color: [0.17, 0.19, 0.42], metal: 0.24, shine: 22, fresnel: [0.2, 0.15, 0.42] });
  const hoodieDeep = material(gl, { color: [0.11, 0.12, 0.3], metal: 0.2, shine: 18, fresnel: [0.16, 0.12, 0.34] });
  const hairMat = material(gl, { color: [0.1, 0.08, 0.15], metal: 0.42, shine: 64, fresnel: [0.26, 0.16, 0.38] });
  const eyeWhiteMat = material(gl, { color: [0.9, 0.9, 0.98], metal: 0.1, shine: 50 });
  const eyeMat = material(gl, { color: [0.06, 0.05, 0.1], metal: 0.7, shine: 110 });
  const frameMat = material(gl, { color: [0.5, 0.35, 0.92], metal: 0.9, shine: 90, emissive: [0.1, 0.04, 0.26] });

  // ---- body: a bust behind the laptop, the way the illustration frames it ----
  const shoulders = new Mesh(gl, { geometry: sphere(gl, 0.5, 40), program: hoodie });
  shoulders.scale.set(1.42, 0.56, 0.7);
  shoulders.position.set(0, -0.44, 0.02);
  shoulders.setParent(prop);

  const upperBody = new Mesh(gl, { geometry: sphere(gl, 0.5, 32), program: hoodie });
  upperBody.scale.set(1.0, 0.62, 0.6);
  upperBody.position.set(0, -0.92, 0.02);
  upperBody.setParent(prop);

  for (const side of [-1, 1]) {
    const deltoid = new Mesh(gl, { geometry: sphere(gl, 0.24, 26), program: hoodie });
    deltoid.scale.set(0.9, 0.95, 0.9);
    deltoid.position.set(side * 0.6, -0.5, 0.04);
    deltoid.setParent(prop);
  }

  const hood = new Mesh(gl, { geometry: sphere(gl, 0.5, 32), program: hoodieDeep });
  hood.scale.set(0.86, 0.44, 0.46);
  hood.position.set(0, -0.24, -0.24);
  hood.setParent(prop);

  const neck = new Mesh(gl, { geometry: sphere(gl, 0.15, 24), program: skinDeep });
  neck.scale.set(1.15, 0.85, 1.05);
  neck.position.set(0, 0.02, 0.02);
  neck.setParent(prop);

  // ---- head (grouped so the whole head can be scaled to the body) ----
  const headGroup = new Transform();
  headGroup.setParent(prop);
  headGroup.scale.set(0.82, 0.82, 0.82);
  headGroup.position.set(0, 0.02, 0);

  const head = new Mesh(gl, { geometry: sphere(gl, 0.42, 44), program: skin });
  head.scale.set(1, 1.06, 0.98);
  head.position.set(0, 0.45, 0.02);
  head.setParent(headGroup);

  const jaw = new Mesh(gl, { geometry: sphere(gl, 0.37, 32), program: skin });
  jaw.scale.set(0.94, 0.8, 0.92);
  jaw.position.set(0, 0.33, 0.04);
  jaw.setParent(headGroup);

  for (const side of [-1, 1]) {
    const ear = new Mesh(gl, { geometry: sphere(gl, 0.09, 20), program: skinDeep });
    ear.scale.set(0.5, 1, 0.85);
    ear.position.set(side * 0.41, 0.45, 0.0);
    ear.setParent(headGroup);
  }

  const nose = new Mesh(gl, { geometry: sphere(gl, 0.055, 18), program: skinDeep });
  nose.scale.set(1, 1.15, 1.35);
  nose.position.set(0, 0.41, 0.41);
  nose.setParent(headGroup);

  const hairBack = new Mesh(gl, { geometry: sphere(gl, 0.435, 40), program: hairMat });
  hairBack.scale.set(1.02, 1.03, 1.0);
  hairBack.position.set(0, 0.5, -0.06);
  hairBack.setParent(headGroup);

  const hairTop = new Mesh(gl, { geometry: sphere(gl, 0.4, 36), program: hairMat });
  hairTop.scale.set(1.02, 0.82, 1.0);
  hairTop.position.set(0, 0.66, -0.02);
  hairTop.setParent(headGroup);

  const tufts: [number, number, number, number, number][] = [
    [-0.2, 0.68, 0.28, 0.5, 0.24],
    [0.0, 0.71, 0.3, 0.46, 0.22],
    [0.22, 0.67, 0.26, 0.55, 0.28],
  ];
  tufts.forEach(([x, y, z, sy, sz]) => {
    const tuft = new Mesh(gl, { geometry: sphere(gl, 0.17, 20), program: hairMat });
    tuft.scale.set(0.9, sy, sz);
    tuft.position.set(x, y, z);
    tuft.rotation.z = x * -0.5;
    tuft.setParent(headGroup);
  });

  for (const side of [-1, 1]) {
    const white = new Mesh(gl, { geometry: sphere(gl, 0.072, 22), program: eyeWhiteMat });
    white.position.set(side * 0.155, 0.472, 0.355);
    white.setParent(headGroup);

    const pupil = new Mesh(gl, { geometry: sphere(gl, 0.028, 16), program: eyeMat });
    pupil.position.set(side * 0.155, 0.472, 0.412);
    pupil.setParent(headGroup);

    const spark = new Mesh(gl, { geometry: sphere(gl, 0.011, 10), program: eyeWhiteMat });
    spark.position.set(side * 0.146, 0.484, 0.428);
    spark.setParent(headGroup);

    const lid = new Mesh(gl, { geometry: sphere(gl, 0.075, 18), program: skinDeep });
    lid.scale.set(1.1, 0.45, 1.0);
    lid.position.set(side * 0.155, 0.515, 0.355);
    lid.setParent(headGroup);

    const brow = new Mesh(gl, { geometry: slab(gl, 0.125, 0.028, 0.022, 0.01), program: hairMat });
    brow.position.set(side * 0.155, 0.585, 0.375);
    brow.rotation.z = side * -0.15;
    brow.setParent(headGroup);

    const lens = new Mesh(gl, { geometry: torus(gl, 0.125, 0.008, 44, 10), program: frameMat });
    lens.position.set(side * 0.16, 0.472, 0.405);
    lens.setParent(headGroup);

    const temple = new Mesh(gl, { geometry: sphere(gl, 0.05, 12), program: frameMat });
    temple.scale.set(0.18, 0.18, 3.0);
    temple.position.set(side * 0.29, 0.49, 0.2);
    temple.rotation.y = side * 0.2;
    temple.setParent(headGroup);
  }

  const bridge = new Mesh(gl, { geometry: slab(gl, 0.1, 0.018, 0.018, 0.008), program: frameMat });
  bridge.position.set(0, 0.478, 0.408);
  bridge.setParent(headGroup);

  for (let i = -2; i <= 2; i++) {
    const dot = new Mesh(gl, { geometry: sphere(gl, 0.018, 12), program: skinDeep });
    dot.position.set(i * 0.032, 0.3 - Math.abs(i) * 0.004 + (Math.abs(i) === 2 ? 0.014 : 0), 0.385);
    dot.setParent(headGroup);
  }

  // ---- arms reaching to the keyboard ----
  for (const side of [-1, 1]) {
    const upper = new Mesh(gl, { geometry: sphere(gl, 0.145, 24), program: hoodie });
    upper.scale.set(0.95, 1.8, 0.95);
    upper.position.set(side * 0.6, -0.72, 0.26);
    upper.rotation.z = side * 0.26;
    upper.rotation.x = -0.4;
    upper.setParent(prop);

    const fore = new Mesh(gl, { geometry: sphere(gl, 0.125, 24), program: hoodie });
    fore.scale.set(0.95, 1.6, 0.95);
    fore.position.set(side * 0.52, -1.0, 0.58);
    fore.rotation.z = side * 0.14;
    fore.rotation.x = -1.05;
    fore.setParent(prop);

    const cuff = new Mesh(gl, { geometry: torus(gl, 0.09, 0.032, 24, 8), program: hoodieDeep });
    cuff.rotation.x = Math.PI / 2 - 1.0;
    cuff.position.set(side * 0.48, -1.1, 0.68);
    cuff.setParent(prop);

    const hand = new Mesh(gl, { geometry: sphere(gl, 0.105, 22), program: skin });
    hand.scale.set(1.15, 0.78, 1.25);
    hand.position.set(side * 0.45, -1.16, 0.78);
    hand.setParent(prop);

    const thumb = new Mesh(gl, { geometry: sphere(gl, 0.045, 14), program: skin });
    thumb.scale.set(0.8, 0.8, 1.5);
    thumb.position.set(side * 0.36, -1.15, 0.82);
    thumb.setParent(prop);
  }

  const miniLaptop = laptopModel(gl);
  miniLaptop.group.scale.set(0.44, 0.44, 0.44);
  miniLaptop.group.position.set(0, -1.36, 0.9);
  miniLaptop.group.rotation.x = 0.1;
  miniLaptop.group.setParent(prop);

  const ringA = rings(gl, prop, 1.15, -1.32, [0.7, 0.4, 1.0], 0.75);
  ringA.rotation.z = 0.22;
  const ringB = rings(gl, prop, 1.45, -1.4, [0.35, 0.55, 1.0], 0.4);
  ringB.rotation.z = -0.16;

  const floaters = [
    { mesh: cube(gl, 0.13, [0.6, 0.4, 1.0], 0.6), r: 1.3, y: 0.8, speed: 0.3, phase: 0.2 },
    { mesh: cube(gl, 0.1, [0.4, 0.6, 1.0], 0.7), r: 1.5, y: 0.05, speed: -0.24, phase: 2.6 },
  ];
  floaters.forEach((f) => f.mesh.setParent(prop));

  let drag = 0;
  let dragTarget = 0;
  let pointerDown = false;
  let lastX = 0;
  if (!reduce) {
    stage.canvas.style.cursor = "grab";
    stage.canvas.addEventListener("pointerdown", (e) => {
      pointerDown = true;
      lastX = e.clientX;
      stage.canvas.style.cursor = "grabbing";
    });
    window.addEventListener("pointermove", (e) => {
      if (!pointerDown) return;
      dragTarget += (e.clientX - lastX) * 0.008;
      lastX = e.clientX;
    });
    window.addEventListener("pointerup", () => {
      pointerDown = false;
      stage.canvas.style.cursor = "grab";
    });
  }

  let raf = 0;
  let visible = true;
  const clock = { t: 0 };
  const draw = () => {
    raf = requestAnimationFrame(draw);
    if (!visible) return;
    if (!reduce) clock.t += 0.016;
    const t = clock.t;
    drag += (dragTarget - drag) * 0.08;
    prop.rotation.y = -0.2 + Math.sin(t * 0.3) * 0.26 + drag;
    prop.rotation.x = Math.sin(t * 0.24) * 0.02;
    prop.position.y = Math.sin(t * 0.85) * 0.03;
    ringA.rotation.y = t * 0.1;
    ringB.rotation.y = -t * 0.08;
    floaters.forEach((f) => {
      const a = t * f.speed + f.phase;
      f.mesh.position.set(Math.cos(a) * f.r, f.y + Math.sin(t * 0.8 + f.phase) * 0.1, Math.sin(a) * f.r * 0.5);
      f.mesh.rotation.y = a * 1.5;
    });
    renderer.render({ scene, camera });
    if (reduce) cancelAnimationFrame(raf);
  };
  draw();

  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => (visible = e.isIntersecting)),
    { rootMargin: "120px" },
  );
  io.observe(container);

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    stage.dispose();
  };
}

/* ---------- footer scene ---------- */

export function mountFooterArt(container: HTMLElement, reduce: boolean) {
  const stage = createStage(container, 36);
  const { gl, renderer, camera, scene } = stage;
  const fit = () => {
    const zoom = Math.max(1, Math.min(2.1, (container.clientHeight || 80) / 80));
    camera.position.set(0, 0.32, 5.2 / zoom);
  };
  fit();
  camera.lookAt([0, 0.08, 0]);
  const fitObserver = new ResizeObserver(fit);
  fitObserver.observe(container);

  const prop = new Transform();
  prop.setParent(scene);

  const ringA = rings(gl, prop, 1.12, -0.04, [0.72, 0.42, 1.0], 0.9);
  ringA.rotation.x = 0.5;
  const ringB = rings(gl, prop, 1.5, 0.02, [0.35, 0.55, 1.0], 0.55);
  ringB.rotation.x = -0.34;

  const core = cube(gl, 0.42, [0.55, 0.34, 1.0], 0.75);
  core.setParent(prop);

  const orbMat = material(gl, { color: [0.35, 0.6, 1.0], metal: 0.6, shine: 90, fresnel: [0.2, 0.4, 0.8], emissive: [0.04, 0.08, 0.2] });
  const orb = new Mesh(gl, { geometry: sphere(gl, 0.12, 22), program: orbMat });
  orb.position.set(1.12, 0.26, 0.1);
  orb.setParent(prop);

  let visible = true;
  let t = 0;
  let raf = 0;
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => (visible = e.isIntersecting)),
    { rootMargin: "80px" },
  );
  io.observe(container);

  const draw = () => {
    raf = requestAnimationFrame(draw);
    if (!visible) return;
    t += 0.016;
    prop.rotation.y = t * 0.35;
    prop.rotation.x = Math.sin(t * 0.5) * 0.08;
    core.rotation.y = t * 0.6;
    core.rotation.x = t * 0.35;
    orb.position.y = 0.26 + Math.sin(t * 1.2) * 0.06;
    renderer.render({ scene, camera });
    if (reduce) cancelAnimationFrame(raf);
  };
  draw();

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    fitObserver.disconnect();
    stage.dispose();
  };
}

/* ---------- entry ---------- */

export function mountProps3D() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const laptopEl = document.querySelector<HTMLElement>(".portfolio .heroart");
  const footerEl = document.querySelector<HTMLElement>(".portfolio-footer .footerart");
  const figureEl = document.querySelector<HTMLElement>(".portfolio .aboutart");
  const mounts: HTMLElement[] = [];
  if (laptopEl) {
    laptopEl.dataset.prop3d = "laptop";
    mounts.push(laptopEl);
  }
  if (footerEl) {
    footerEl.dataset.prop3d = "footer";
    mounts.push(footerEl);
  }
  if (figureEl) {
    figureEl.dataset.prop3d = "figure";
    mounts.push(figureEl);
  }
  if (!mounts.length) return;

  const webgl =
    typeof WebGLRenderingContext !== "undefined" &&
    !!document.createElement("canvas").getContext("webgl2");
  if (!webgl) return;

  mounts.forEach(async (el) => {
    const kind = el.dataset.prop3d;
    try {
      if (kind === "laptop") mountLaptop(el, reduce);
      if (kind === "footer") mountFooterArt(el, reduce);
      if (kind === "figure") mountFigure(el, reduce);
      el.classList.add("prop3d-ready");
    } catch {
      el.classList.remove("prop3d-ready");
    }
  });
}
