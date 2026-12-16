import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const TAU = Math.PI * 2;
const CAM_Z = 12;
const FOV = 30;
const RING_X = 0.95; // carousel: narrow and deep, so the neighbours sit behind the front can
const RING_Z = 2.4;
const FOG_NEAR = 0.35; // fade starts just behind the can in focus (per unit of carousel scale)
const FOG_DEPTH = 2.2; // per unit of carousel scale: neighbours fade well into the background colour, the two at the back almost fully
const LINE_GAP = 1.28;

const lerp = (a, b, t) => a + (b - a) * t;

/** Draws the can label (the whole wrap) to a canvas: flavour colour, vertical wordmark, product lines. */
function labelTexture(flavor, size, renderer) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const u = size / 2048;

  g.fillStyle = flavor.color;
  g.fillRect(0, 0, size, size);

  // Soft vertical sheen so the aluminium doesn't read as flat paint.
  const sheen = g.createLinearGradient(0, 0, size, 0);
  for (let i = 0; i <= 12; i++) sheen.addColorStop(i / 12, `rgba(255,255,255,${i % 2 ? 0.07 : 0})`);
  g.fillStyle = sheen;
  g.fillRect(0, 0, size, size);

  // Wordmark, reading bottom to top.
  g.save();
  g.translate(size / 2, size * 0.71);
  g.rotate(-Math.PI / 2);
  g.textBaseline = 'middle';
  g.font = `italic 900 ${560 * u}px Fraunces, Georgia, serif`;
  if ('letterSpacing' in g) g.letterSpacing = `${-26 * u}px`;
  g.fillStyle = flavor.ink;
  g.fillText('Pssst', 0, 0);
  const w = g.measureText('Pssst').width;
  g.fillStyle = flavor.dot;
  g.fillText('.', w - 6 * u, 0);
  g.restore();

  // Product lines.
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = flavor.ink;
  if ('letterSpacing' in g) g.letterSpacing = `${3 * u}px`;
  g.font = `600 ${44 * u}px Montserrat, Arial, sans-serif`;
  g.fillText('VITAMIN MIST', size / 2, size * 0.79);
  g.fillText(flavor.name.toUpperCase(), size / 2, size * 0.825);
  if ('letterSpacing' in g) g.letterSpacing = '0px';
  g.font = `500 ${44 * u}px Montserrat, Arial, sans-serif`;
  g.fillText('50 ml', size / 2, size * 0.872);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  t.wrapS = THREE.RepeatWrapping;
  return t;
}

export async function createScene(canvas, flavors) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  // Fog in the page's background colour: whatever is not in focus sinks into it.
  scene.fog = new THREE.Fog(0xffffff, CAM_Z, 4000);
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60);
  camera.position.set(0, 0, CAM_Z);

  const key = new THREE.DirectionalLight(0xfff1dc, 1.1);
  key.position.set(-4, 6, 8);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 0.8);
  rim.position.set(6, 2, -4);
  scene.add(rim);

  // Wait for the brand fonts so the labels are drawn in them.
  try {
    await Promise.all([
      document.fonts.load('italic 900 200px Fraunces'),
      document.fonts.load('600 44px Montserrat'),
      document.fonts.load('500 44px Montserrat'),
    ]);
  } catch { /* fall back to system fonts on the label */ }

  // Shared geometry. Body 2.6 high, radius .42; the chrome cap is wider than the can.
  const BODY_H = 2.6, R = 0.42;
  const bodyGeo = new THREE.CylinderGeometry(R, R, BODY_H, 96, 1, true);
  const shoulderGeo = new THREE.CylinderGeometry(R - 0.045, R, 0.05, 96, 1, true);
  const discGeo = new THREE.CircleGeometry(R, 64);
  const neckGeo = new THREE.CylinderGeometry(0.3, 0.34, 0.07, 64);
  const capGeo = new THREE.SphereGeometry(1, 64, 48);
  const chrome = new THREE.MeshStandardMaterial({ color: 0xe9ebee, metalness: 1, roughness: 0.07, envMapIntensity: 1.6 });
  const chromeDark = new THREE.MeshStandardMaterial({ color: 0x9a9da3, metalness: 1, roughness: 0.25 });

  const texSize = Math.min(window.innerWidth, window.innerHeight) < 700 ? 1024 : 2048;
  const group = new THREE.Group();
  scene.add(group);

  const cans = flavors.map((f) => {
    const can = new THREE.Group();
    const inner = new THREE.Group(); // shifted so the can's visual centre sits at the origin
    inner.position.y = -0.36;
    const bodyMat = new THREE.MeshStandardMaterial({ map: labelTexture(f, texSize, renderer), metalness: 0.82, roughness: 0.3, envMapIntensity: 1.1 });
    const plainMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(f.color), metalness: 0.82, roughness: 0.3, envMapIntensity: 1.1 });

    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.rotation.y = Math.PI; // label centre faces +Z
    const shoulder = new THREE.Mesh(shoulderGeo, plainMat);
    shoulder.position.y = BODY_H / 2 + 0.025;
    const top = new THREE.Mesh(discGeo, plainMat);
    top.rotation.x = -Math.PI / 2;
    top.position.y = BODY_H / 2 + 0.05;
    const bottom = new THREE.Mesh(discGeo, plainMat);
    bottom.rotation.x = Math.PI / 2;
    bottom.position.y = -BODY_H / 2;
    const neck = new THREE.Mesh(neckGeo, chromeDark);
    neck.position.y = BODY_H / 2 + 0.085;
    const cap = new THREE.Mesh(capGeo, chrome);
    cap.scale.set(0.57, 0.37, 0.57);
    cap.position.y = BODY_H / 2 + 0.12 + 0.35;

    inner.add(body, shoulder, top, bottom, neck, cap);
    can.add(inner);
    group.add(can);
    return can;
  });

  // ---- State driven from outside ----
  const state = {
    enter: 0,          // 0 = hero line-up, 1 = story carousel
    pos: 0,            // which flavour is in front (0..4, fractional while turning)
    intro: flavors.map(() => 0), // per-can load-in, 0..1
    pointer: { x: 0, y: 0 },
    bg: new THREE.Color(0xffffff), // current story background, set from the page
  };
  const smooth = { px: 0, py: 0 };
  let W = 1, H = 1, visW = 1, visH = 1;

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    renderer.setSize(W, H, false);
    canvas.style.height = `${H}px`;
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    visH = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * CAM_Z;
    visW = visH * camera.aspect;
  }
  resize();
  window.addEventListener('resize', resize);

  const n = flavors.length;
  const mid = (n - 1) / 2;

  function render(time) {
    const t = time / 1000;
    const wide = W > 860 && W / H > 1.3; // same condition as the stacked layout in the CSS
    const m = state.enter * state.enter * (3 - 2 * state.enter); // smoothstep

    // Hero line-up: a row on wide screens, a tight overlapping cluster on narrow ones.
    const gap = wide ? Math.min(LINE_GAP, (visW * 0.66) / (n - 1 + 0.9)) : 0.92;
    const lineScale = wide ? Math.min(1.08, gap / 1.0) : Math.min(1, (visW * 0.94) / (gap * (n - 1) + 1.14));
    const lineY = wide ? -visH * 0.115 : -visH * 0.075;

    // Story carousel: right half on wide screens, lower half on narrow ones.
    // Wide: the photo keeps its 3:4 shape at full height, the cans get the rest. Stacked: photo card on top, cans below.
    const photoFrac = (0.75 * H) / W;
    const cardBottom = (14 + Math.min(0.56 * H, (W - 28) * 1.3333)) / H;
    const zoneH = (1 - cardBottom) * visH;
    const ringScale = wide
      ? Math.min(1.3, ((1 - photoFrac) * visW * 0.9) / 3.0, (visH * 0.8) / 3.5)
      : Math.min(0.8, (zoneH * 0.88) / 3.5);
    const cx = wide ? ((photoFrac + 1) / 2 - 0.5) * visW + 0.4 : visW * 0.2;
    const cy = wide ? visH * 0.045 : (0.5 - (cardBottom + 1) / 2) * visH - 0.05;
    const ringX = wide ? RING_X : 0.7;

    scene.fog.color.copy(state.bg);
    scene.fog.near = CAM_Z + FOG_NEAR * ringScale;
    scene.fog.far = scene.fog.near + (FOG_DEPTH * ringScale) / Math.max(m * m, 0.0008);

    smooth.px = lerp(smooth.px, state.pointer.x, 0.06);
    smooth.py = lerp(smooth.py, state.pointer.y, 0.06);

    cans.forEach((can, i) => {
      const k = i - mid;
      // line-up
      const lx = k * gap * lineScale;
      const lz = wide ? 0 : -Math.abs(k) * 0.55;
      const ly = lineY + Math.sin(t * 0.9 + i * 0.9) * 0.045 + (wide ? 0 : Math.abs(k) * 0.12);
      // carousel
      const a = (i - state.pos) * (TAU / n);
      const rx = cx + Math.sin(a) * ringX * ringScale;
      const rz = (Math.cos(a) - 1) * RING_Z * ringScale;
      const ry = cy + Math.sin(t * 0.8 + i) * 0.03;

      const intro = state.intro[i];
      const io = 1 - intro;
      can.position.set(lerp(lx, rx, m), lerp(ly, ry, m) - io * io * visH * 1.1, lerp(lz, rz, m));
      // The can in focus is full size; the others shrink a little as they turn away.
      const focus = Math.max(0, Math.cos(a));
      can.scale.setScalar(lerp(lineScale, ringScale * lerp(0.8, 1, focus), m));
      // Label faces the camera; one full turn per change of flavour, plus a little life.
      can.rotation.y = (state.pos - i) * TAU * m + io * Math.PI * 1.5 + smooth.px * 0.35 + Math.sin(t * 0.5 + i * 1.7) * 0.06;
      can.rotation.x = -smooth.py * 0.08;
      can.rotation.z = Math.sin(t * 0.7 + i * 1.3) * 0.012 * (1 - m);
    });

    renderer.render(scene, camera);
  }

  return { state, render, resize, renderer };
}
