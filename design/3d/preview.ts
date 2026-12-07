import * as THREE from 'three';
import {
  createBronzeVSculptureModel, createBronzeVSculptureLookDevLights,
  createBronzeVSculptureEnvironment, frameBronzeVSculptureCamera, configureBronzeVSculptureRenderer,
} from './src/createObjectModel';
// Evidence-map paths in the spec are repo-relative (design/3d/...): serve them from the site root.
const load = THREE.TextureLoader.prototype.load;
THREE.TextureLoader.prototype.load = function (url: string, ...rest: any[]) {
  return load.call(this, url.startsWith('design/') ? '/' + url : url, ...rest);
};
const q = new URLSearchParams(location.search);
if (q.get('transparent')) { document.documentElement.style.background = 'transparent'; document.body.style.background = 'transparent'; }
const size = Number(q.get('size') ?? 1024);
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: !!q.get('transparent') });
renderer.setSize(size, size);
renderer.shadowMap.enabled = true;
configureBronzeVSculptureRenderer(renderer);
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
if (!q.get('transparent')) scene.background = new THREE.Color(q.get('bg') ?? '#5a5c55');
scene.environment = createBronzeVSculptureEnvironment(renderer);
scene.environmentIntensity = 0.6;
const model = createBronzeVSculptureModel();
scene.add(model);
if (q.get('nomaps')) model.traverse((o: any) => { if (o.material) { for (const k of ['map','roughnessMap','normalMap','aoMap','bumpMap','metalnessMap']) o.material[k] = null; o.material.needsUpdate = true; } });
scene.add(createBronzeVSculptureLookDevLights((q.get('light') as any) ?? 'reference'));
const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 100);
frameBronzeVSculptureCamera(camera, model, { azimuthDeg: Number(q.get('az') ?? 0), elevationDeg: Number(q.get('el') ?? 4), margin: 1.34 });
// Optional framing alignment to the reference photo: zoom (z) and pixel offsets (dx, dy).
const z = Number(q.get('zoom') ?? 1), dx = Number(q.get('dx') ?? 0), dy = Number(q.get('dy') ?? 0);
if (z !== 1 || dx || dy) { const w = size / z; camera.setViewOffset(size, size, (size - w) / 2 - dx / z, (size - w) / 2 - dy / z, w, w); }
THREE.DefaultLoadingManager.onLoad = () => { renderer.render(scene, camera); (window as any).__ready = true; };
renderer.render(scene, camera);
setTimeout(() => { renderer.render(scene, camera); (window as any).__ready = true; }, 1500);
