// Hero sculpture: the vertex mark as a bronze desk piece, built in code with three.js.
// Geometry and materials come from design/3d/object-sculpt-spec.json (img2threejs reconstruction of
// design/imagens-originais/vertice-frente.jpg); units are the height of the V (1 = top of the bars).
// script.js loads this module only with WebGL and without reduced motion; the SVG mark stays as fallback.
import {
  ACESFilmicToneMapping,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  RepeatWrapping,
  Scene,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const ENTRANCE_MS = 2600;
const SWAY_PERIOD_MS = 16000;

// Small generated textures: brushing along the bars, speckle on the stone, a soft contact shadow.
function canvasTexture(size, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  draw(canvas.getContext('2d'), size);
  const texture = new CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  return texture;
}

// Deterministic noise so every visit renders the same surface.
function seeded(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

function brushedRoughness() {
  const random = seeded(7);
  return canvasTexture(128, (ctx, size) => {
    ctx.fillStyle = 'rgb(92,92,92)';
    ctx.fillRect(0, 0, size, size);
    for (let x = 0; x < size; x += 1) {
      const value = 84 + random() * 22;
      ctx.fillStyle = `rgb(${value},${value},${value})`;
      ctx.fillRect(x, 0, 1, size);
    }
  });
}

function stoneSpeckle() {
  const random = seeded(31);
  const texture = canvasTexture(256, (ctx, size) => {
    ctx.fillStyle = '#262823';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 2600; i += 1) {
      const light = random() > 0.82;
      ctx.fillStyle = light ? 'rgba(150,146,134,0.5)' : 'rgba(12,13,11,0.6)';
      ctx.fillRect(random() * size, random() * size, 1 + random(), 1 + random());
    }
  });
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function contactShadow() {
  return canvasTexture(128, (ctx, size) => {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(0,0,0,0.75)');
    gradient.addColorStop(0.55, 'rgba(0,0,0,0.35)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  });
}

// Left bar profile measured from the reference cutout (origin at the outer-edge apex).
const LEFT_BAR = [
  [-0.36, 1],
  [-0.259, 1],
  [0.019, 0.053],
  [0, 0],
];

function barGeometry(points) {
  const shape = new Shape();
  shape.moveTo(points[0][0], points[0][1]);
  points.slice(1).forEach(([x, y]) => shape.lineTo(x, y));
  shape.closePath();
  // A thin bevel gives the edge highlight seen in the reference without rounding the tip away.
  const geometry = new ExtrudeGeometry(shape, {
    depth: 0.034,
    bevelEnabled: true,
    bevelThickness: 0.003,
    bevelSize: 0.003,
    bevelSegments: 1,
    steps: 1,
  });
  return geometry;
}

function buildSculpture() {
  const bronze = new MeshStandardMaterial({
    color: 0xa47e4a,
    metalness: 1,
    roughness: 0.42,
    roughnessMap: brushedRoughness(),
  });
  bronze.roughnessMap.repeat.set(14, 1);
  const polished = new MeshStandardMaterial({ color: 0xc99d5c, metalness: 1, roughness: 0.16 });
  const stone = new MeshStandardMaterial({
    color: 0xffffff,
    map: stoneSpeckle(),
    metalness: 0,
    roughness: 0.62,
  });

  const sculpture = new Group();
  sculpture.name = 'Escultura vértice';

  const left = new Mesh(barGeometry(LEFT_BAR), bronze);
  left.name = 'bar-left';
  left.position.z = -0.03;
  const right = new Mesh(barGeometry(LEFT_BAR.map(([x, y]) => [-x, y]).reverse()), bronze);
  right.name = 'bar-right';
  right.position.z = -0.01;

  const sphere = new Mesh(new SphereGeometry(0.023, 48, 32), polished);
  sphere.name = 'vertex-sphere';
  sphere.position.y = 0.016;

  const disc = new Mesh(new CylinderGeometry(0.2265, 0.2265, 0.045, 96, 1), stone);
  disc.name = 'base-disc';
  disc.position.y = -0.0305;

  const shadow = new Mesh(
    new PlaneGeometry(0.7, 0.7),
    new MeshBasicMaterial({ map: contactShadow(), transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.0535;

  sculpture.add(left, right, sphere, disc, shadow);
  // Rotate around the middle of the piece, not around the apex.
  sculpture.children.forEach((child) => (child.position.y -= 0.47));
  return sculpture;
}

export function mountHeroSculpture(container) {
  const canvas = document.createElement('canvas');
  canvas.className = 'hero-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.32;
  pmrem.dispose();

  // Lamplight from the upper left, a warm rim from behind on the right, a dim stone-coloured fill.
  scene.add(new HemisphereLight(0xf3e3c2, 0x111310, 0.5));
  const key = new DirectionalLight(0xffd59a, 2.6);
  key.position.set(-2.4, 3.2, 3);
  const rim = new DirectionalLight(0xffe7bf, 1.8);
  rim.position.set(2.6, 1.4, -2.6);
  scene.add(key, rim);

  const sculpture = buildSculpture();
  const pivot = new Group();
  pivot.add(sculpture);
  scene.add(pivot);

  const camera = new PerspectiveCamera(26, 1, 0.1, 20);
  camera.position.set(0, 0.12, 3.1);
  camera.lookAt(0, -0.02, 0);

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Keep the whole piece in frame on narrow (portrait) boxes.
    camera.position.z = camera.aspect < 0.78 ? 3.1 * (0.78 / camera.aspect) : 3.1;
    camera.updateProjectionMatrix();
  };

  const ease = (t) => 1 - Math.pow(1 - t, 3);
  let start = 0;
  let tiltX = 0;
  let tiltY = 0;
  const frame = (now) => {
    if (!start) start = now;
    const elapsed = now - start;
    const entrance = ease(Math.min(1, elapsed / ENTRANCE_MS));
    // Entrance: the piece turns to face the visitor while it settles into place.
    const sway = Math.sin((elapsed / SWAY_PERIOD_MS) * Math.PI * 2) * 0.17 * entrance;
    // script.js writes the pointer position to --px/--py (fine pointers only).
    const px = Number(container.style.getPropertyValue('--px')) || 0;
    const py = Number(container.style.getPropertyValue('--py')) || 0;
    tiltY += (px * 0.32 - tiltY) * 0.05;
    tiltX += (py * 0.1 - tiltX) * 0.05;
    pivot.rotation.y = (1 - entrance) * -0.95 + sway + tiltY;
    pivot.rotation.x = tiltX;
    pivot.position.y = (1 - entrance) * -0.09;
    key.intensity = 0.6 + 2 * entrance;
    renderer.render(scene, camera);
  };

  container.prepend(canvas);
  resize();
  new ResizeObserver(resize).observe(canvas);

  // Render only while the hero is on screen and the tab is visible.
  let onScreen = true;
  const update = () => renderer.setAnimationLoop(onScreen && !document.hidden ? frame : null);
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  }).observe(container);
  document.addEventListener('visibilitychange', update);
  update();

  requestAnimationFrame(() => container.classList.add('is-3d-ready'));
  return renderer;
}
