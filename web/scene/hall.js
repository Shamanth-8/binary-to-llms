/*
 * The great hall: a real-time 3D library drawn with three.js.
 *
 * It is scenery behind ordinary HTML. The entrance page walks the camera from
 * the street, through the front doors and down the hall as the reader scrolls;
 * a topic floor uses the same hall, lit in that floor's colour. Everything is
 * built from boxes and small textures painted here, so nothing is downloaded.
 *
 * window.LibraryHall.start(canvas, { mode, accent, progress, still, onReady })
 */
import {
  AdditiveBlending, BackSide, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CircleGeometry, Color,
  CylinderGeometry, DoubleSide, ExtrudeGeometry, FogExp2, Group, HemisphereLight, InstancedMesh, Matrix4, Mesh,
  MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, PointLight, Points,
  PointsMaterial, Quaternion, RepeatWrapping, Scene, Shape, SphereGeometry, Sprite, SpriteMaterial, SRGBColorSpace,
  TorusGeometry, Vector3, WebGLRenderer, ACESFilmicToneMapping,
} from "three";

const LENGTH = 70;          // the hall runs from z = 0 (doors) to z = -LENGTH
const BAY = 5;              // one bookcase bay
const HALF = 6;             // half the width of the hall
const BALCONY = 4.4;
const SPRING = 8.6;         // where the arched ceiling starts
const LEATHER = ["#6e2620", "#7d3326", "#27473a", "#1f3a52", "#8a6428", "#4d3222", "#2c5a5c", "#8c4a2a", "#593049", "#3c4a2a", "#a88a52", "#33303c"];

function random(seed) {
  return function () {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

// ------------------------------------------------------------ painted textures

function paint(w, h, draw, repeat) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}

const wood = (base, dark, seed) => (g, w, h) => {
  const r = random(seed);
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 150; i++) {
    g.strokeStyle = dark; g.globalAlpha = 0.05 + r() * 0.16; g.lineWidth = 0.5 + r() * 2;
    const x = r() * w;
    g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + r() * 14 - 7, h * 0.3, x + r() * 14 - 7, h * 0.7, x, h); g.stroke();
  }
  g.globalAlpha = 1;
};

const stone = (g, w, h) => {
  const r = random(4);
  g.fillStyle = "#5d5449"; g.fillRect(0, 0, w, h);
  const rows = 8, rh = h / rows;
  for (let y = 0; y < rows; y++) for (let x = -1; x < 5; x++) {
    const bw = w / 4, ox = y % 2 ? bw / 2 : 0, v = 118 + r() * 34;
    g.fillStyle = `rgb(${v | 0},${(v * 0.92) | 0},${(v * 0.8) | 0})`;
    g.fillRect(x * bw + ox + 2, y * rh + 2, bw - 4, rh - 4);
  }
  for (let i = 0; i < 2600; i++) { g.fillStyle = r() > 0.5 ? "rgba(255,245,220,.05)" : "rgba(0,0,0,.07)"; g.fillRect(r() * w, r() * h, 3, 3); }
};

const marble = (g, w, h) => {
  const r = random(9), n = 4, s = w / n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    g.fillStyle = (x + y) % 2 ? "#352a22" : "#a08c6e"; g.fillRect(x * s, y * s, s, s);
    g.strokeStyle = (x + y) % 2 ? "rgba(220,190,140,.14)" : "rgba(60,40,20,.2)";
    for (let i = 0; i < 5; i++) { g.lineWidth = r() * 1.6; g.beginPath(); g.moveTo(x * s + r() * s, y * s); g.lineTo(x * s + r() * s, y * s + s); g.stroke(); }
  }
  g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 2;
  for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); }
};

const coffers = (g, w, h) => {
  g.fillStyle = "#6a4424"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#38210f"; g.fillRect(w * 0.12, h * 0.12, w * 0.76, h * 0.76);
  g.strokeStyle = "#c69a4c"; g.lineWidth = 4; g.strokeRect(w * 0.15, h * 0.15, w * 0.7, h * 0.7);
  g.fillStyle = "#c69a4c"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.09, 0, 7); g.fill();
};

const bookSkin = (g, w, h) => {
  g.fillStyle = "#c4c4c4"; g.fillRect(0, 0, w, h);
  const shade = g.createLinearGradient(0, 0, w, 0);
  shade.addColorStop(0, "rgba(0,0,0,.6)"); shade.addColorStop(0.5, "rgba(255,255,255,.12)"); shade.addColorStop(1, "rgba(0,0,0,.6)");
  g.fillStyle = shade; g.fillRect(0, 0, w, h);
  g.fillStyle = "#ffe9ae";
  [0.1, 0.15, 0.82, 0.87].forEach((y) => g.fillRect(0, h * y, w, h * 0.018));
  g.fillRect(w * 0.25, h * 0.27, w * 0.5, h * 0.2);
};

const doorSkin = (g, w, h) => {
  wood("#6f3f1f", "#2a1408", 21)(g, w, h);
  for (const [y, k] of [[0.05, 0.27], [0.37, 0.27], [0.69, 0.26]]) {
    g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(w * 0.14, h * y, w * 0.72, h * k);
    g.fillStyle = "rgba(255,200,130,.13)"; g.fillRect(w * 0.18, h * (y + 0.02), w * 0.64, h * (k - 0.04));
    g.strokeStyle = "#c69a4c"; g.lineWidth = 3; g.strokeRect(w * 0.2, h * (y + 0.03), w * 0.6, h * (k - 0.06));
  }
};

const liftSkin = (g, w, h) => {
  const metal = g.createLinearGradient(0, 0, w, 0);
  metal.addColorStop(0, "#8d6726"); metal.addColorStop(0.5, "#e6c476"); metal.addColorStop(1, "#8d6726");
  g.fillStyle = metal; g.fillRect(0, 0, w, h);
  g.strokeStyle = "rgba(60,35,8,.7)"; g.lineWidth = 3;
  for (let i = 1; i < 9; i++) { g.beginPath(); g.moveTo(w, h * 0.5); g.lineTo(0, (h * i) / 9 + (i - 4.5) * 30); g.stroke(); }
  g.strokeRect(8, 8, w - 16, h - 16); g.strokeRect(18, 18, w - 36, h - 36);
};

/** The round window over the lift: rings of bits, turning into words of light. */
const roseWindow = (g, w) => {
  const c = w / 2, r = random(31);
  g.fillStyle = "#0b1522"; g.fillRect(0, 0, w, w);
  const glass = ["#2f7fb5", "#e0a648", "#c8553d", "#4fb1a4", "#f2d28a", "#8a5fbf"];
  for (let ring = 0; ring < 5; ring++) {
    const n = 8 + ring * 8, a = (Math.PI * 2) / n, r0 = c * (0.14 + ring * 0.17), r1 = r0 + c * 0.15;
    for (let i = 0; i < n; i++) {
      g.beginPath(); g.arc(c, c, r1, i * a + 0.025, (i + 1) * a - 0.025); g.arc(c, c, r0, (i + 1) * a - 0.025, i * a + 0.025, true); g.closePath();
      g.globalAlpha = 0.6 + r() * 0.4; g.fillStyle = glass[(i + ring * 2) % glass.length]; g.fill();
    }
  }
  g.globalAlpha = 1; g.fillStyle = "#fff1c4"; g.beginPath(); g.arc(c, c, c * 0.12, 0, 7); g.fill();
};

const glowSkin = (g, w) => {
  const k = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  k.addColorStop(0, "rgba(255,255,255,1)"); k.addColorStop(0.18, "rgba(255,255,255,.45)"); k.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = k; g.fillRect(0, 0, w, w);
};

const glyph = (ch) => (g, w) => { g.fillStyle = "#fff"; g.font = `700 ${w * 0.8}px ui-monospace, monospace`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(ch, w / 2, w / 2); };

const lettering = (text, ink, size) => (g, w, h) => {
  g.clearRect(0, 0, w, h); g.fillStyle = ink; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `${size}px "Libre Caslon Display", Georgia, serif`;
  if ("letterSpacing" in g) g.letterSpacing = "10px";
  g.fillText(text, w / 2, h / 2);
};

/** Small helpers for putting things into a scene. */
function kit(scene, glow) {
  const m4 = new Matrix4(), q = new Quaternion(), pos = new Vector3(), size = new Vector3(), up = new Vector3(0, 1, 0);
  const add = (geo, mat, x, y, z, parent = scene) => { const o = new Mesh(geo, mat); o.position.set(x, y, z); parent.add(o); return o; };
  const box = (w, h, d, mat, x, y, z, parent) => add(new BoxGeometry(w, h, d), mat, x, y, z, parent);
  const halo = (x, y, z, s, color, opacity = 0.6, parent = scene) => {
    const o = new Sprite(new SpriteMaterial({ map: glow, color, blending: AdditiveBlending, depthWrite: false, transparent: true, opacity, fog: false }));
    o.position.set(x, y, z); o.scale.set(s, s, 1); parent.add(o); return o;
  };
  const pool = (x, z, s, color, opacity) => {
    const o = add(new PlaneGeometry(s, s), new MeshBasicMaterial({ map: glow, color, blending: AdditiveBlending, transparent: true, depthWrite: false, opacity }), x, 0.03, z);
    o.rotation.x = -Math.PI / 2;
  };
  /** Many copies of one shape in one draw call. */
  const copies = (geo, mat, list) => {
    const o = new InstancedMesh(geo, mat, list.length);
    const tint = new Color();
    list.forEach((it, i) => {
      q.setFromAxisAngle(it.axis || up, it.turn || 0);
      m4.compose(pos.set(it.p[0], it.p[1], it.p[2]), q, size.set(it.s[0], it.s[1], it.s[2]));
      o.setMatrixAt(i, m4);
      if (it.c) o.setColorAt(i, tint.set(it.c));
    });
    o.frustumCulled = false;
    scene.add(o);
    return o;
  };
  return { add, box, halo, pool, copies };
}

// ----------------------------------------------------------------- the building

function build(scene, { mode, accent, small }) {
  const moving = { books: [], digits: [], lamps: [] };
  const r = random(1936);

  const woodTex = paint(256, 256, wood("#7c4c28", "#2b1507", 3));
  const mWood = new MeshLambertMaterial({ map: woodTex });
  const mDark = new MeshLambertMaterial({ map: woodTex, color: "#6a5548" });
  const mBrass = new MeshStandardMaterial({ color: "#d6a950", roughness: 0.35, metalness: 0.35, emissive: "#3a2406" });
  const mStone = new MeshLambertMaterial({ map: paint(512, 512, stone, [3, 2]) });
  const mPillar = new MeshLambertMaterial({ color: "#b3a48a" });
  const glow = paint(128, 128, glowSkin);

  const { add, box, halo, pool, copies } = kit(scene, glow);

  // Floor, carpet, ceiling
  const mid = -LENGTH / 2;
  const floor = add(new PlaneGeometry(HALF * 2, LENGTH), new MeshStandardMaterial({ map: paint(512, 512, marble, [3, LENGTH / 4]), roughness: 0.38, metalness: 0.05 }), 0, 0, mid);
  floor.rotation.x = -Math.PI / 2;
  const rugColor = new Color(accent || "#7a2a22").lerp(new Color("#140705"), 0.6);
  const rug = add(new PlaneGeometry(2.5, LENGTH - 5), new MeshLambertMaterial({ color: rugColor }), 0, 0.015, mid);
  rug.rotation.x = -Math.PI / 2;
  for (const x of [-1.15, 1.15]) { const s = add(new PlaneGeometry(0.07, LENGTH - 5), mBrass, x, 0.02, mid); s.rotation.x = -Math.PI / 2; }
  const vault = add(new CylinderGeometry(HALF, HALF, LENGTH, 40, 1, true, -Math.PI / 2, Math.PI), new MeshLambertMaterial({ map: paint(128, 128, coffers, [11, LENGTH / 1.7]), side: BackSide }), 0, SPRING, mid);
  vault.rotation.x = -Math.PI / 2;
  vault.scale.set(1, 1, 0.62);

  // Bookcases on two storeys, both sides
  const books = [], boards = [], posts = [], rails = [], balusters = [];
  const bays = LENGTH / BAY;
  const thin = small ? 0.17 : 0.115;
  for (const side of [-1, 1]) {
    for (const [base, rows, gap] of [[0.35, 6, 0.64], [BALCONY + 0.35, 6, 0.62]]) {
      add(new PlaneGeometry(LENGTH, rows * gap + 0.7), mDark, side * (HALF - 0.02), base + (rows * gap) / 2, mid).rotation.y = -side * Math.PI / 2;
      for (let row = 0; row <= rows; row++) boards.push({ p: [side * (HALF - 0.25), base + row * gap - 0.03, mid], s: [0.5, 0.06, LENGTH] });
      for (let bay = 0; bay < bays; bay++) for (let row = 0; row < rows; row++) {
        let z = -bay * BAY - 0.32;
        const end = -(bay + 1) * BAY + 0.32;
        while (z > end + thin * 2) {
          if (r() < 0.035) { z -= 0.2 + r() * 0.3; continue; }        // a borrowed book leaves a gap
          const run = LEATHER[(r() * LEATHER.length) | 0], n = 1 + ((r() * 5) | 0), set = r() < 0.4;
          const h0 = 0.38 + r() * 0.15;
          for (let i = 0; i < n && z > end + thin * 2; i++) {
            const t = thin * (0.6 + r() * 0.95), h = set ? h0 : 0.34 + r() * 0.2, d = 0.27 + r() * 0.09;
            books.push({ p: [side * (HALF - 0.12 - d / 2), base + row * gap + h / 2, z - t / 2], s: [d, h, t * 0.95], c: set ? run : LEATHER[(r() * LEATHER.length) | 0] });
            z -= t;
          }
        }
      }
    }
    for (let b = 0; b <= bays; b++) {
      const z = clamp(-b * BAY, -LENGTH + 0.2, -0.2);
      posts.push({ p: [side * (HALF - 0.32), SPRING / 2, z], s: [0.66, SPRING, 0.36] });
    }
    box(1.35, 0.2, LENGTH, mWood, side * (HALF - 0.67), BALCONY - 0.1, mid);
    box(0.1, 0.34, LENGTH, mBrass, side * (HALF - 1.36), BALCONY - 0.1, mid);
    box(0.7, 0.4, LENGTH, mWood, side * (HALF - 0.35), SPRING, mid);
    rails.push({ p: [side * (HALF - 1.3), BALCONY + 0.95, mid], s: [0.09, 0.08, LENGTH] });
    for (let z = -0.3; z > -LENGTH; z -= small ? 0.6 : 0.36) balusters.push({ p: [side * (HALF - 1.3), BALCONY + 0.47, z], s: [0.045, 0.92, 0.045] });
  }
  const unit = new BoxGeometry(1, 1, 1);
  copies(unit, new MeshLambertMaterial({ map: paint(32, 128, bookSkin) }), books);
  copies(unit, mWood, boards);
  copies(unit, mWood, posts);
  copies(unit, mBrass, rails);
  copies(unit, mBrass, balusters);

  // Columns under the balcony, arches over the hall
  const columns = [];
  for (let b = 1; b < bays; b++) for (const s of [-1, 1]) columns.push({ p: [s * (HALF - 1.3), (BALCONY - 0.2) / 2, -b * BAY], s: [1, BALCONY - 0.2, 1] });
  copies(new CylinderGeometry(0.13, 0.17, 1, 14), mPillar, columns);
  const arch = new TorusGeometry(HALF - 0.05, 0.17, 8, 40, Math.PI);
  copies(arch, mWood, Array.from({ length: bays - 1 }, (_, i) => ({ p: [0, SPRING, -(i + 1) * BAY], s: [1, 0.62, 1.6] })));

  // Lamps down the middle
  const lampColor = mode === "floor" && accent ? new Color(accent).lerp(new Color("#ffd694"), 0.62) : new Color("#ffd08a");
  const mLamp = new MeshBasicMaterial({ color: new Color(lampColor).lerp(new Color("#fff"), 0.4), fog: false });
  for (let z = -7.5; z > -LENGTH + 4; z -= 10) {
    const lamp = new Group(); lamp.position.set(0, 11.6, z); scene.add(lamp);
    box(0.03, 4.3, 0.03, mBrass, 0, -2.1, 0, lamp);
    const ring = add(new TorusGeometry(0.85, 0.05, 8, 36), mBrass, 0, -4.4, 0, lamp); ring.rotation.x = Math.PI / 2;
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; add(new SphereGeometry(0.14, 12, 10), mLamp, Math.cos(a) * 0.85, -4.25, Math.sin(a) * 0.85, lamp); }
    halo(0, -4.2, 0, 5.4, lampColor, 0.5, lamp);
    moving.lamps.push(lamp);
    pool(0, z, 9, lampColor, 0.17);
  }

  // Reading desks with green lamps
  const mGreen = new MeshBasicMaterial({ color: "#3d9a68" }), mPage = new MeshLambertMaterial({ color: "#f0e4c8", side: DoubleSide });
  for (let z = -10; z > -LENGTH + 10; z -= 10) for (const s of [-1, 1]) {
    const desk = new Group(); desk.position.set(s * 2.75, 0, z); scene.add(desk);
    box(1.1, 0.08, 2.6, mWood, 0, 0.86, 0, desk); box(0.9, 0.8, 0.1, mDark, 0, 0.42, 1.1, desk); box(0.9, 0.8, 0.1, mDark, 0, 0.42, -1.1, desk);
    for (const dz of [-0.6, 0.7]) {
      box(0.04, 0.4, 0.04, mBrass, 0.2 * s, 1.1, dz, desk);
      const shade = add(new CylinderGeometry(0.1, 0.1, 0.42, 16, 1, false, Math.PI / 2, Math.PI), mGreen, 0.12 * s, 1.28, dz, desk); shade.rotation.x = Math.PI / 2;
      halo(0.05 * s, 1.18, dz, 1.1, "#ffe1a0", 0.5, desk);
      for (const k of [-1, 1]) { const pg = add(new PlaneGeometry(0.24, 0.32), mPage, -0.2 * s + k * 0.12, 0.935, dz, desk); pg.rotation.set(-Math.PI / 2, k * 0.16, 0); }
    }
  }

  // The far wall: the round window and the lift
  const far = -LENGTH;
  add(new PlaneGeometry(HALF * 2, 13), mStone, 0, 6.4, far + 0.01);
  const rose = add(new CircleGeometry(2.45, 64), new MeshBasicMaterial({ map: paint(512, 512, roseWindow), fog: false }), 0, 8.7, far + 0.08);
  add(new TorusGeometry(2.5, 0.15, 10, 64), mBrass, 0, 8.7, far + 0.12);
  halo(0, 8.7, far + 0.6, 12, "#f0bd6a", 0.28);
  moving.rose = rose;
  for (let i = -1; i <= 1; i++) {
    const beam = add(new PlaneGeometry(1.7, 19), new MeshBasicMaterial({ map: glow, color: "#ffdba0", blending: AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.12, side: DoubleSide, fog: false }), i * 1.5, 5.1, far + 7);
    beam.rotation.set(1.13, 0, i * 0.12);
  }
  box(7.1, 0.4, 0.8, mBrass, 0, 4.7, far + 0.4);
  for (const s of [-1, 1]) { box(1.9, 4.6, 0.7, mWood, s * 2.6, 2.3, far + 0.4); box(0.08, 4.6, 0.74, mBrass, s * 1.68, 2.3, far + 0.4); }
  add(new PlaneGeometry(3.3, 4.5), new MeshBasicMaterial({ color: "#c98f45", fog: false }), 0, 2.25, far + 0.15);
  const mLift = new MeshStandardMaterial({ map: paint(256, 512, liftSkin), roughness: 0.4, metalness: 0.25, emissive: "#2c1b05" });
  moving.lift = [-1, 1].map((s) => { const d = box(1.65, 4.5, 0.12, mLift, s * 0.825, 2.25, far + 0.45); if (s > 0) d.scale.x = -1; return d; });
  mLift.side = DoubleSide;
  const dial = add(new CircleGeometry(0.62, 40, 0, Math.PI), new MeshBasicMaterial({ color: "#fff0cc", fog: false }), 0, 5.03, far + 0.5);
  const hand = box(0.05, 0.5, 0.02, new MeshBasicMaterial({ color: "#5c1a12" }), 0, 0.25, 0.02);
  const pivot = new Group(); pivot.position.copy(dial.position); pivot.add(hand); scene.add(pivot); moving.dial = pivot;

  // Books that fly
  const mCover = new MeshLambertMaterial({ color: accent || "#a5452f", emissive: accent || "#a5452f", emissiveIntensity: 0.45, side: DoubleSide });
  for (let i = 0; i < (small ? 5 : 10); i++) {
    const b = new Group(), wings = [-1, 1].map((s) => {
      const w = new Group(); b.add(w);
      const cover = add(new PlaneGeometry(0.34, 0.46), mCover, s * 0.17, 0, 0, w); cover.rotation.x = -Math.PI / 2;
      const page = add(new PlaneGeometry(0.31, 0.42), mPage, s * 0.16, 0.02, 0, w); page.rotation.x = -Math.PI / 2;
      return w;
    });
    scene.add(b);
    moving.books.push({ b, wings, phase: r() * 7, speed: 0.35 + r() * 0.3, y: 3.6 + r() * 3.4, x: 1 + r() * 1.8, z: mode === "floor" ? -18 - i * 3 : -9 - i * 5.6 });
  }

  // Bits drifting like dust in the light
  for (const ch of ["0", "1"]) {
    const n = small ? 90 : 210, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = (r() - 0.5) * 9; a[i * 3 + 1] = r() * 9; a[i * 3 + 2] = -r() * LENGTH; }
    const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(a, 3));
    const p = new Points(g, new PointsMaterial({ map: paint(64, 64, glyph(ch)), color: "#ffd48a", size: 0.13, transparent: true, opacity: 0.55, depthWrite: false, blending: AdditiveBlending }));
    p.frustumCulled = false; scene.add(p); moving.digits.push(p);
  }

  if (mode === "walk") street();

  function street() {
    // The front of the library, seen from the square at night
    const W = 26, H = 10.5, dw = 3.4, dh = 5.2, z = 0.5;
    const wall = new Shape(); wall.moveTo(-W / 2, 0); wall.lineTo(-dw / 2, 0); wall.lineTo(-dw / 2, dh); wall.lineTo(dw / 2, dh); wall.lineTo(dw / 2, 0); wall.lineTo(W / 2, 0); wall.lineTo(W / 2, H); wall.lineTo(-W / 2, H);
    const front = paint(512, 512, stone, [0.22, 0.22]);
    add(new ExtrudeGeometry(wall, { depth: 0.5, bevelEnabled: false }), new MeshLambertMaterial({ map: front, side: DoubleSide }), 0, 0, 0);
    box(W + 0.8, 1.5, 2.6, mPillar, 0, 7.95, z + 1.1); box(W + 1.4, 0.3, 3, mPillar, 0, 8.8, z + 1.1);
    const roof = new Shape(); roof.moveTo(-7.8, 0); roof.lineTo(7.8, 0); roof.lineTo(0, 3); roof.closePath();
    add(new ExtrudeGeometry(roof, { depth: 2.4, bevelEnabled: false }), mPillar, 0, 8.95, z);
    const seal = add(new CircleGeometry(0.85, 40), new MeshBasicMaterial({ map: rose.material.map }), 0, 10.1, z + 2.45);
    halo(seal.position.x, seal.position.y, z + 2.7, 3.6, "#f0bd6a", 0.4);
    const sign = add(new PlaneGeometry(11, 1.1), new MeshBasicMaterial({ map: paint(1408, 140, lettering("BINARY TO LLMS", "#2e1a08", 108)), transparent: true }), 0, 7.95, z + 2.45);
    sign.renderOrder = 2;
    copies(new CylinderGeometry(0.44, 0.52, 1, 24), mPillar, [-10.4, -6.6, -3.1, 3.1, 6.6, 10.4].map((x) => ({ p: [x, 3.75, z + 1.7], s: [1, 6.9, 1] })));
    for (const x of [-10.4, -6.6, -3.1, 3.1, 6.6, 10.4]) { box(1.35, 0.35, 1.35, mPillar, x, 7.05, z + 1.7); box(1.35, 0.35, 1.35, mPillar, x, 0.2, z + 1.7); }
    for (const x of [-8.5, -4.85, 4.85, 8.5]) {
      const w = new Shape(); w.moveTo(-0.75, 0); w.lineTo(0.75, 0); w.lineTo(0.75, 2.7); w.absarc(0, 2.7, 0.75, 0, Math.PI, false); w.closePath();
      add(new ExtrudeGeometry(w, { depth: 0.04, bevelEnabled: false }), new MeshBasicMaterial({ color: "#e9a951" }), x, 1.7, z + 0.03);
      box(0.07, 3.4, 0.1, mDark, x, 3.4, z + 0.12); box(1.5, 0.07, 0.1, mDark, x, 3, z + 0.12); box(1.5, 0.07, 0.1, mDark, x, 4.3, z + 0.12);
      halo(x, 3.4, z + 0.5, 5, "#ffb35a", 0.32);
    }
    for (let i = 0; i < 4; i++) box(W + 1 + i * 0.7, 0.16, 3.2 + i * 0.75, mPillar, 0, -0.08 - i * 0.16, z + 1.6 + i * 0.35);
    const ground = add(new PlaneGeometry(90, 50), new MeshStandardMaterial({ color: "#25272d", roughness: 0.42 }), 0, -0.72, 26); ground.rotation.x = -Math.PI / 2;
    for (const x of [-2.55, 2.55]) { box(0.12, 0.5, 0.12, mBrass, x, 3.4, z + 0.3); add(new SphereGeometry(0.2, 14, 12), mLamp, x, 3.8, z + 0.4); halo(x, 3.8, z + 0.6, 3.4, "#ffc070", 0.7); }
    box(dw, 0.16, 1.2, mPillar, 0, -0.07, 0.2);
    const mDoor = new MeshLambertMaterial({ map: paint(256, 512, doorSkin) });
    moving.doors = [-1, 1].map((s) => {
      const hinge = new Group(); hinge.position.set((s * dw) / 2, 0, z - 0.1); scene.add(hinge);
      box(dw / 2 - 0.01, dh, 0.14, mDoor, (-s * dw) / 4, dh / 2, 0, hinge);
      add(new SphereGeometry(0.085, 12, 10), mBrass, -s * (dw / 2 - 0.2), 2.4, 0.14, hinge);
      return hinge;
    });
    moving.spill = halo(0, 2.4, z + 0.6, 8, "#ffc678", 0);
    const n = 420, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = (r() - 0.5) * 130; a[i * 3 + 1] = 5 + r() * 55; a[i * 3 + 2] = -30 - r() * 20; }
    const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(a, 3));
    moving.stars = new Points(g, new PointsMaterial({ color: "#dfe6ff", size: 1.6, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.75 }));
    scene.add(moving.stars);
  }
  return moving;
}

// ----------------------------------------------------------------------- running it

function start(canvas, opts) {
  const mode = opts.mode || "walk", small = Math.min(innerWidth, innerHeight) < 600;
  const renderer = new WebGLRenderer({ canvas, antialias: !small, powerPreference: "high-performance" });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  const scene = new Scene();
  const night = new Color("#0b1224"), indoors = new Color(opts.accent || "#6b3d1c").lerp(new Color("#1c0f07"), 0.82);
  scene.background = new Color(indoors);
  scene.fog = new FogExp2(indoors.getHex(), 0.022);
  const camera = new PerspectiveCamera(58, 1, 0.1, 160);
  const moving = build(scene, { mode, accent: opts.accent, small });

  const sky = new HemisphereLight("#ffe2b8", "#3a2415", 0.95);
  scene.add(sky);
  // A few warm lights travel with the visitor, so the hall is lit everywhere at a small cost.
  const warm = opts.accent ? new Color(opts.accent).lerp(new Color("#ffc983"), 0.6) : new Color("#ffc27a");
  const lights = [2, -8, -20, -34].map((dz) => { const l = new PointLight(warm, 85, 26, 1.7); l.userData.dz = dz; scene.add(l); return l; });
  const end = new PointLight("#ffcf8a", 22, 24, 1.7); end.position.set(0, 6.5, -LENGTH + 4); scene.add(end);

  let width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
  function resize() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    if (w === width && h === height) return;
    width = w; height = h;
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.fov = w < h ? 74 : 58; camera.updateProjectionMatrix();
  }

  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const onMove = (e) => { pointer.x = (e.clientX / innerWidth - 0.5) * 2; pointer.y = (e.clientY / innerHeight - 0.5) * 2; };
  if (!opts.still) addEventListener("pointermove", onMove, { passive: true });

  let p = opts.progress ? opts.progress() : 0, began = 0;
  function pose(t, dt) {
    const want = opts.progress ? opts.progress() : 0;
    p = opts.still ? want : p + (want - p) * (1 - Math.exp(-dt * 5));
    pointer.sx += (pointer.x - pointer.sx) * Math.min(1, dt * 3); pointer.sy += (pointer.y - pointer.sy) * Math.min(1, dt * 3);
    let x = 0, y = 1.75, z, look = 2.3;
    if (mode === "walk") {
      const out = ease(0, 0.2, p);
      z = p < 0.2 ? mix(24, 2.6, out) : mix(2.6, -LENGTH + 7.5, clamp((p - 0.2) / 0.74) ** 1.04);
      y = mix(1.5, 1.8, out) + Math.sin(z * 1.9) * 0.025 * ease(0.2, 0.25, p);
      look = mix(0.6, 2.1, out) + Math.sin(ease(0.25, 0.6, p) * Math.PI) * 0.9;
      x = Math.sin(ease(0.22, 0.95, p) * Math.PI * 2) * 0.35;
      const open = ease(0.05, 0.17, p);
      moving.doors[0].rotation.y = open * 1.75; moving.doors[1].rotation.y = -open * 1.75;
      moving.spill.material.opacity = 0.75 * ease(0.04, 0.12, p) * (1 - ease(0.13, 0.2, p));
      const inside = ease(0.14, 0.24, p);
      scene.background.copy(night).lerp(indoors, inside); scene.fog.color.copy(scene.background); scene.fog.density = mix(0.009, 0.022, inside);
      moving.stars.visible = inside < 0.9;
      sky.intensity = mix(0.75, 0.95, inside);
    } else {
      const k = opts.still ? 1 : 1 - Math.pow(1 - clamp((t - began) / 2.6), 4);
      z = mix(-3, -13, k); y = mix(1.5, 2.6, k); look = 3.1; x = opts.still ? 0 : Math.sin(t * 0.14) * 0.35;
    }
    camera.position.set(x + pointer.sx * 0.3, y - pointer.sy * 0.12, z);
    camera.lookAt(x * 0.5 + pointer.sx * 1.4, look - pointer.sy * 0.5, z - 12);
    for (const l of lights) {
      const lz = z + l.userData.dz;
      l.position.set(0, 6.6, Math.max(-LENGTH + 3, lz));
      l.intensity = 85 * ease(-LENGTH - 10, -LENGTH + 10, lz);   // fade out instead of piling up at the far wall
    }
    const arrive = mode === "walk" ? ease(0.9, 0.99, p) : 0;
    moving.lift[0].position.x = -0.825 - arrive * 1.5; moving.lift[1].position.x = 0.825 + arrive * 1.5;
    moving.dial.rotation.z = mix(1.35, -1.35, mode === "walk" ? ease(0.2, 0.92, p) : 0.5 + Math.sin(t * 0.3) * 0.4);
    moving.rose.rotation.z = t * 0.025;
    for (const [i, l] of moving.lamps.entries()) l.rotation.z = Math.sin(t * 0.55 + i) * 0.012;
    for (const [i, d] of moving.digits.entries()) { d.position.y = Math.sin(t * 0.16 + i * 2) * 0.7; d.position.x = Math.sin(t * 0.11 + i) * 0.5; }
    for (const f of moving.books) {
      const a = t * f.speed + f.phase, flap = Math.sin(t * 5.2 + f.phase * 3) * 0.55 + 0.25;
      f.b.position.set(Math.cos(a) * f.x, f.y + Math.sin(a * 1.7) * 0.35, f.z + Math.sin(a) * 2.6);
      f.b.rotation.set(0.12, -a + Math.PI, Math.sin(a) * 0.2);
      f.wings[0].rotation.z = -flap; f.wings[1].rotation.z = flap;
    }
  }

  let raf = 0, last = 0, seen = true, alive = true, slow = 0, frames = 0;
  function frame(now) {
    raf = 0;
    if (!alive) return;
    const t = now / 1000, dt = Math.min(0.1, last ? t - last : 0.016); last = t;
    if (!began) began = t;
    resize(); pose(t, dt); renderer.render(scene, camera);
    // On a slow machine, draw fewer pixels instead of fewer frames.
    if (++frames > 20 && frames < 400 && dt > 0.034) { if (++slow > 24 && dpr > 0.8) { dpr = Math.max(0.75, dpr * 0.75); slow = 0; width = 0; } }
    if (opts.onReady) { opts.onReady(); opts.onReady = null; }
    if (!opts.still && seen && !document.hidden) raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!raf && alive && seen && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
  new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; wake(); }).observe(canvas);
  document.addEventListener("visibilitychange", wake);
  addEventListener("resize", wake);
  canvas.addEventListener("webglcontextlost", () => { alive = false; if (opts.onLost) opts.onLost(); });
  (document.fonts && document.fonts.load ? document.fonts.load('40px "Libre Caslon Display"').catch(() => {}) : Promise.resolve()).then(wake);
}

// ------------------------------------------------- the building, cut open, with its lift

const STOREY = 3.7, SHAFT = -4.5;

/** Something on each floor that shows what the floor is about. Returns a group that turns slowly. */
function emblem(name, color) {
  const g = new Group(), m = new MeshStandardMaterial({ color, roughness: 0.35, emissive: color, emissiveIntensity: 0.35 }), pale = new MeshStandardMaterial({ color: "#ffe2a6", roughness: 0.4, emissive: "#6b4a18" });
  const put = (geo, mat, x = 0, y = 0, z = 0) => { const o = new Mesh(geo, mat); o.position.set(x, y, z); g.add(o); return o; };
  const text = (t) => {
    for (const turn of [0, Math.PI]) { const o = put(new PlaneGeometry(1.7, 0.85), new MeshBasicMaterial({ transparent: true, map: paint(512, 256, (c, w, h) => { c.fillStyle = "#ffe7b5"; c.font = "700 190px ui-monospace, monospace"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, w / 2, h / 2); }) })); o.rotation.y = turn; }
  };
  const S = SphereGeometry, B = BoxGeometry, C = CylinderGeometry, T = TorusGeometry;
  if (name === "foundations") { put(new B(0.5, 0.5, 0.5), m, -0.35, -0.15); put(new B(0.5, 0.5, 0.5), pale, 0.3, -0.15); put(new B(0.5, 0.5, 0.5), m, 0, 0.38); }
  else if (name === "languages") text("{ }");
  else if (name === "web-and-apps") text("</>");
  else if (name === "games-and-graphics") { const a = put(new B(0.75, 0.75, 0.75), m); a.rotation.set(0.6, 0.6, 0); put(new T(0.75, 0.03, 8, 40), pale).rotation.x = 1.2; }
  else if (name === "systems") { put(new B(0.9, 0.14, 0.9), m); put(new B(0.45, 0.2, 0.45), pale); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { put(new B(0.07, 0.05, 1.25), pale, -0.36 + i * 0.18, 0, 0); put(new B(0.03, 0.05, 0.03), pale, s * 0.5, 0, 0); } g.rotation.x = 0.5; }
  else if (name === "data") for (let i = 0; i < 3; i++) put(new C(0.5, 0.5, 0.26, 32), i % 2 ? pale : m, 0, -0.35 + i * 0.33);
  else if (name === "ai") { const at = [[-0.55, 0.35], [-0.55, -0.35], [0, 0.55], [0, 0], [0, -0.55], [0.55, 0]]; at.forEach(([x, y], i) => put(new S(0.13, 16, 12), i % 2 ? pale : m, x, y)); for (const a of at.slice(0, 2)) for (const b of at.slice(2, 5)) link(a, b); for (const b of at.slice(2, 5)) link(b, at[5]); }
  else if (name === "cloud") for (const [x, y, k] of [[-0.45, -0.1, 0.32], [0, 0.12, 0.44], [0.46, -0.08, 0.34], [0.05, -0.18, 0.36]]) put(new S(k, 20, 16), k > 0.4 ? pale : m, x, y);
  else if (name === "security") { put(new B(0.85, 0.65, 0.32), m, 0, -0.2); put(new T(0.27, 0.07, 10, 24, Math.PI), pale, 0, 0.13); put(new C(0.07, 0.07, 0.36, 14), pale, 0, -0.18).rotation.x = Math.PI / 2; }
  else if (name === "craft") for (const [x, y, k, mat] of [[-0.25, -0.12, 0.42, m], [0.42, 0.36, 0.28, pale]]) { put(new T(k, 0.1, 8, 28), mat, x, y); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, o = put(new B(0.13, 0.13, 0.18), mat, x + Math.cos(a) * (k + 0.12), y + Math.sin(a) * (k + 0.12)); o.rotation.z = a; } }
  else { put(new S(0.36, 24, 18), m); for (const a of [0.4, 1.5, 2.6]) { const o = put(new T(0.75, 0.025, 8, 48), pale); o.rotation.set(1.2, a, 0); } }
  function link(a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], o = put(new C(0.018, 0.018, Math.hypot(dx, dy), 6), pale, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); o.rotation.z = Math.atan2(dy, dx) - Math.PI / 2; }
  return g;
}

/**
 * The whole library as a doll's house: one lit room per floor and a glass lift.
 * opts.floors: [{ slug, title, accent }], ground floor first.
 * Returns { goTo(number), onArrive } so the page's buttons can call the lift.
 */
function building(canvas, opts) {
  const small = canvas.clientWidth < 520, n = opts.floors.length;
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.2;
  const scene = new Scene(); scene.background = new Color("#0b1224");
  const camera = new PerspectiveCamera(36, 1, 0.1, 120);
  const r = random(1991), glow = paint(128, 128, glowSkin), { add, box, halo, copies } = kit(scene, glow);
  const woodTex = paint(256, 256, wood("#7c4c28", "#2b1507", 3));
  const mWood = new MeshLambertMaterial({ map: woodTex }), mDark = new MeshLambertMaterial({ map: woodTex, color: "#7a6555" });
  const mBrass = new MeshStandardMaterial({ color: "#d6a950", roughness: 0.35, metalness: 0.35, emissive: "#3a2406" });
  const mStone = new MeshLambertMaterial({ map: paint(512, 512, stone, [0.5, n * 0.9]) }), mSlab = new MeshLambertMaterial({ color: "#c2b190" });
  const L = -3.25, R = 5.1, W = R - L, MID = (L + R) / 2, D = 3.2, top = n * STOREY;
  scene.add(new HemisphereLight("#ffe6c4", "#3a2718", 1.25));

  const books = [], boards = [], posts = [], turning = [];
  opts.floors.forEach((f, i) => {
    const y = i * STOREY, accent = new Color(f.accent);
    box(W + 3.2, 0.2, D + 0.5, mSlab, MID - 1.35, y - 0.1, -D / 2 + 0.1);
    add(new PlaneGeometry(W, STOREY), new MeshLambertMaterial({ color: accent.clone().lerp(new Color("#2a1a10"), 0.62) }), MID, y + STOREY / 2, -D + 0.02);
    const rug = add(new PlaneGeometry(W * 0.62, 1.5), new MeshLambertMaterial({ color: accent.clone().lerp(new Color("#1a0c06"), 0.35) }), MID, y + 0.02, -1.15); rug.rotation.x = -Math.PI / 2;
    // Two bookcases with the floor's emblem between them
    for (const [x0, x1] of [[L + 0.12, L + 2.95], [R - 2.95, R - 0.12]]) {
      for (let row = 0; row < 5; row++) {
        const by = y + 0.18 + row * 0.6;
        boards.push({ p: [(x0 + x1) / 2, by - 0.03, -D + 0.26], s: [x1 - x0, 0.05, 0.46] });
        let x = x0 + 0.08;
        while (x < x1 - 0.2 && row < 5) {
          if (r() < 0.05) { x += 0.16; continue; }
          const t = 0.07 + r() * 0.09, h = 0.32 + r() * 0.18;
          books.push({ p: [x + t / 2, by + h / 2, -D + 0.28], s: [0.3, h, t * 0.94], turn: Math.PI / 2, c: r() < 0.35 ? `#${accent.clone().lerp(new Color("#20120a"), 0.25).getHexString()}` : LEATHER[(r() * LEATHER.length) | 0] });
          x += t;
        }
      }
      for (const x of [x0, x1]) posts.push({ p: [x, y + 1.62, -D + 0.28], s: [0.09, 3.2, 0.5] });
    }
    const e = emblem(f.slug, f.accent); e.position.set(MID, y + 1.95, -D + 1.15); scene.add(e); turning.push(e);
    halo(MID, y + 1.95, -D + 0.7, 3.6, f.accent, 0.5);
    add(new CylinderGeometry(0.42, 0.5, 0.62, 24), mWood, MID, y + 0.31, -D + 1.15);
    // A reader's table and two lamps
    const s = i % 2 ? 1 : -1, tx = MID + s * 2.3;
    box(1.5, 0.07, 0.7, mWood, tx, y + 0.8, -0.95); for (const k of [-0.62, 0.62]) box(0.08, 0.78, 0.55, mDark, tx + k, y + 0.4, -0.95);
    box(0.36, 0.05, 0.26, mSlab, tx - 0.2, y + 0.86, -0.95); box(0.04, 0.32, 0.04, mBrass, tx + 0.45, y + 0.98, -0.95);
    halo(tx + 0.45, y + 1.2, -0.9, 1.3, "#ffdf9a", 0.6);
    for (const lx of [L + 1.6, R - 1.6]) { box(0.02, 0.5, 0.02, mBrass, lx, y + STOREY - 0.45, -1.5); add(new SphereGeometry(0.12, 14, 10), new MeshBasicMaterial({ color: "#fff0c8" }), lx, y + STOREY - 0.75, -1.5); halo(lx, y + STOREY - 0.75, -1.45, 3, "#ffcf86", 0.5); }
    // The number over the lift door, and a brass rail along the open edge
    const plate = add(new PlaneGeometry(0.8, 0.5), new MeshBasicMaterial({ map: paint(256, 160, (g, w, h) => { g.fillStyle = "#1b1209"; g.fillRect(0, 0, w, h); g.strokeStyle = "#e0bb6d"; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = "#ffdf9c"; g.font = '116px "Libre Caslon Display", Georgia, serif'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(i + 1), w / 2, h / 2 + 8); }) }), SHAFT, y + STOREY - 0.42, 0.42);
    plate.renderOrder = 2;
    box(W, 0.05, 0.05, mBrass, MID, y + 0.75, 0.3);
    for (let x = L + 0.1; x <= R; x += 0.55) posts.push({ p: [x, y + 0.37, 0.3], s: [0.035, 0.74, 0.035], brass: true });
  });
  const unit = new BoxGeometry(1, 1, 1);
  copies(unit, new MeshLambertMaterial({ map: paint(32, 128, bookSkin) }), books);
  copies(unit, mWood, boards); copies(unit, mWood, posts.filter((p) => !p.brass)); copies(unit, mBrass, posts.filter((p) => p.brass));

  // Outer walls, roof and the lift shaft
  box(0.5, top + 0.6, D + 0.7, mStone, R + 0.25, top / 2 - 0.2, -D / 2 + 0.1); box(0.5, top + 0.6, D + 0.7, mStone, SHAFT - 1.35, top / 2 - 0.2, -D / 2 + 0.1);
  box(W + 4.2, 0.45, D + 1.2, mSlab, MID - 1.2, top + 0.1, -D / 2 + 0.1);
  const roof = new Shape(); roof.moveTo(-6, 0); roof.lineTo(6, 0); roof.lineTo(0, 2); roof.closePath();
  add(new ExtrudeGeometry(roof, { depth: D, bevelEnabled: false }), mSlab, MID - 1.2, top + 0.32, -D + 0.1);
  box(60, 0.4, 30, new MeshLambertMaterial({ color: "#23262c" }), 0, -0.42, 0);
  add(new PlaneGeometry(2.1, top), new MeshLambertMaterial({ color: "#1c130c" }), SHAFT, top / 2, -1.7);
  for (const x of [SHAFT - 0.98, SHAFT + 0.98]) box(0.07, top, 0.07, mBrass, x, top / 2, 0.36);

  const cabin = new Group(); scene.add(cabin);
  box(1.72, 0.12, 1.6, mBrass, 0, 0.06, -0.55, cabin); box(1.72, 0.12, 1.6, mBrass, 0, 2.62, -0.55, cabin);
  for (const x of [-0.82, 0.82]) for (const z of [0.2, -1.3]) box(0.07, 2.5, 0.07, mBrass, x, 1.34, z, cabin);
  add(new PlaneGeometry(1.6, 2.5), new MeshBasicMaterial({ color: "#f0c880" }), 0, 1.34, -1.3, cabin);
  halo(0, 2.1, -0.4, 3.4, "#ffd58c", 0.55, cabin);
  const inner = new PointLight("#ffd08a", 22, 9, 1.6); inner.position.set(0, 1.9, 0.9); cabin.add(inner);
  // A visitor, holding a book
  const coat = new MeshLambertMaterial({ color: "#27473a" }), skin = new MeshLambertMaterial({ color: "#b98058" });
  add(new CylinderGeometry(0.15, 0.27, 0.95, 18), coat, 0.1, 0.62, -0.5, cabin); add(new SphereGeometry(0.17, 18, 14), skin, 0.1, 1.27, -0.5, cabin);
  add(new SphereGeometry(0.18, 18, 14, 0, Math.PI * 2, 0, Math.PI / 2), new MeshLambertMaterial({ color: "#2a1a10" }), 0.1, 1.3, -0.52, cabin); box(0.24, 0.3, 0.07, new MeshLambertMaterial({ color: "#a5452f" }), 0.06, 0.82, -0.25, cabin);
  const glass = new MeshStandardMaterial({ color: "#cfe6e4", transparent: true, opacity: 0.2, roughness: 0.1 });
  const doors = [-1, 1].map((s) => { const d = new Group(); cabin.add(d); box(0.78, 2.4, 0.04, glass, 0, 1.34, 0.24, d); box(0.04, 2.4, 0.06, mBrass, -s * 0.38, 1.34, 0.24, d); return d; });
  const cable = box(0.035, 1, 0.035, mBrass, SHAFT, 0, -0.55);

  const lamp = new PointLight("#ffcf92", 46, 16, 1.6); scene.add(lamp);
  const wash = new PointLight("#ffffff", 40, 13, 1.6); scene.add(wash);
  const stars = new Float32Array(260 * 3);
  for (let i = 0; i < 260; i++) { stars[i * 3] = (r() - 0.5) * 70; stars[i * 3 + 1] = r() * (top + 30) - 5; stars[i * 3 + 2] = -26; }
  const sg = new BufferGeometry(); sg.setAttribute("position", new BufferAttribute(stars, 3)); scene.add(new Points(sg, new PointsMaterial({ color: "#dfe6ff", size: 1.6, sizeAttenuation: false })));

  let y = 0, v = 0, goal = 0, arrived = true, open = 1, swing = 0, sx = 0;
  const api = { onArrive: null, goTo(number) { goal = clamp(number - 1, 0, n - 1) * STOREY; if (Math.abs(goal - y) > 0.01) arrived = false; else if (api.onArrive) api.onArrive(number); wake(); } };
  let width = 0, height = 0;
  function frameUp(t, dt) {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    if (w !== width || h !== height) { width = w; height = h; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75)); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
    if (opts.still) { y = goal; open = 1; if (!arrived) { arrived = true; if (api.onArrive) api.onArrive(Math.round(y / STOREY) + 1); } }
    else {
      const gap = goal - y;
      open += ((arrived ? 1 : 0) - open) * Math.min(1, dt * 9);
      if (!arrived && open < 0.25) {
        // Speed up, cruise, then slow down in time to stop exactly at the floor.
        const best = Math.sign(gap) * Math.min(24, Math.sqrt(2 * 34 * Math.abs(gap)));
        v += clamp(best - v, -60 * dt, 60 * dt);
        const step = v * dt;
        if (Math.abs(gap) < 0.03 || Math.abs(step) >= Math.abs(gap)) { y = goal; v = 0; arrived = true; if (api.onArrive) api.onArrive(Math.round(y / STOREY) + 1); } else y += step;
      }
    }
    cabin.position.set(SHAFT, y + 0.02, 0);
    doors[0].position.x = -0.39 - open * 0.36; doors[1].position.x = 0.39 + open * 0.36;
    const cl = Math.max(0.1, top - y - 2.6); cable.scale.y = cl; cable.position.y = y + 2.6 + cl / 2;
    lamp.position.set(MID, y + 2.6, 2.2); wash.position.set(MID, y + 1.9, -0.6);
    const near = opts.floors[clamp(Math.round(y / STOREY), 0, n - 1)]; wash.color.lerp(tint.set(near.accent), Math.min(1, dt * 5));
    sx += (swing - sx) * Math.min(1, dt * 3);
    // Far enough back to see the full width of the building, whatever the shape of the picture.
    const dist = Math.max(10.6, 6.2 / (Math.tan((camera.fov * Math.PI) / 360) * camera.aspect));
    camera.position.set(0.05 + sx * 1.6, y + 2.5, dist); camera.lookAt(0.05, y + 1.75, 0);
    turning.forEach((e, i) => { e.rotation.y = Math.sin(t * 0.5 + i) * 0.7; e.position.y = i * STOREY + 1.95 + Math.sin(t * 1.1 + i) * 0.05; });
    renderer.render(scene, camera);
  }
  const tint = new Color();
  if (!opts.still) addEventListener("pointermove", (e) => { swing = (e.clientX / innerWidth - 0.5) * 2; }, { passive: true });
  let raf = 0, last = 0, seen = true, alive = true;
  function frame(now) {
    raf = 0; if (!alive) return;
    const t = now / 1000, dt = Math.min(0.05, last ? t - last : 0.016); last = t;
    frameUp(t, dt);
    if (opts.onReady) { opts.onReady(); opts.onReady = null; }
    if (!opts.still && seen && !document.hidden) raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf && alive && (seen || opts.still) && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } }
  new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; wake(); }).observe(canvas);
  document.addEventListener("visibilitychange", wake); addEventListener("resize", wake);
  canvas.addEventListener("webglcontextlost", () => { alive = false; if (opts.onLost) opts.onLost(); });
  (document.fonts && document.fonts.load ? document.fonts.load('40px "Libre Caslon Display"').catch(() => {}) : Promise.resolve()).then(wake);
  if (opts.at) { goal = y = clamp(opts.at - 1, 0, n - 1) * STOREY; }
  return api;
}

window.LibraryHall = { start, building };
