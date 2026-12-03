import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function isSmall(){
  return window.innerWidth <= 820 || (window.innerWidth / window.innerHeight) < (4/5);
}

// ---------------------------------------------------------------
// Renderer / scene / camera
// ---------------------------------------------------------------
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:true, powerPreference:'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(28, window.innerWidth/window.innerHeight, 0.1, 100);
camera.position.set(0,0,10);

// Environment
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

// Lighting
const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
keyLight.position.set(2,3,4);
scene.add(keyLight);
const rimLight = new THREE.DirectionalLight(0x9EC0FF, 0.9);
rimLight.position.set(-3,1.5,-2);
scene.add(rimLight);

// ---------------------------------------------------------------
// Groups: place -> spin -> model
// ---------------------------------------------------------------
const place = new THREE.Group();
scene.add(place);
const spin = new THREE.Group();
place.add(spin);

let modelH = 1;
let model = null;
let modelReady = false;

// ---------------------------------------------------------------
// Poses
// ---------------------------------------------------------------
const posesDesktop = [
  { x:.50, y:.47, h:.50, roll:7,  pitch:16 },   // Hero
  { x:.73, y:.60, h:.74, roll:12, pitch:10 },   // S2
  { x:.27, y:.50, h:.56, roll:-5, pitch:-4 },   // S3
  { x:.70, y:.55, h:.66, roll:20, pitch:-14 },  // S4
];
const posesSmall = [
  { x:.60, y:.33, h:.27, roll:7,  pitch:16 },
  { x:.55, y:.74, h:.34, roll:12, pitch:10 },
  { x:.45, y:.72, h:.31, roll:-5, pitch:-4 },
  { x:.55, y:.75, h:.34, roll:20, pitch:-14 },
];

function getPoses(){ return isSmall() ? posesSmall : posesDesktop; }

function easeInOutCubic(t){
  return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2;
}
function clamp01(v){ return Math.max(0, Math.min(1, v)); }

// Current displayed (damped) pose
const current = { x:.5, y:.47, h:.5, roll:7, pitch:16 };
const target  = { x:.5, y:.47, h:.5, roll:7, pitch:16 };

// ---------------------------------------------------------------
// Section offsets
// ---------------------------------------------------------------
let sectionTops = [];
function measureSections(){
  const ids = ['hero','s2','s3','s4'];
  sectionTops = ids.map(id => document.getElementById(id).offsetTop);
}
window.addEventListener('load', measureSections);
window.addEventListener('resize', measureSections);
setTimeout(measureSections, 50);

function getScrollY(){
  if(window.__lenis && typeof window.__lenis.scroll === 'number') return window.__lenis.scroll;
  return window.scrollY || window.pageYOffset || 0;
}

function computeTargetPose(){
  const poses = getPoses();
  if(sectionTops.length < 4){
    Object.assign(target, poses[0]);
    return;
  }
  let y = getScrollY();
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  let i = 0;
  for(let s=0; s<3; s++){
    if(y >= sectionTops[s] && y < sectionTops[s+1]){ i = s; break; }
    if(s===2) i = 2;
  }
  if(y >= sectionTops[3]) i = 2; // handled below via extra subtract pass
  // find segment properly
  i = 0;
  for(let s=0; s<sectionTops.length-1; s++){
    if(y >= sectionTops[s]) i = s;
  }
  i = Math.min(i, 2);

  const top0 = sectionTops[i];
  const top1 = sectionTops[i+1];
  let u = top1 > top0 ? (y - top0) / (top1 - top0) : 0;
  u = clamp01(u);
  const k = easeInOutCubic(clamp01((u - 0.04) / 0.68));

  const a = poses[i];
  const b = poses[i+1];
  const x = a.x + (b.x - a.x) * k;
  let yy = a.y + (b.y - a.y) * k;
  const h = a.h + (b.h - a.h) * k;
  const roll = a.roll + (b.roll - a.roll) * k;
  const pitch = a.pitch + (b.pitch - a.pitch) * k;

  // Past section 4's top: tin scrolls away with page
  if(y >= sectionTops[3]){
    const extra = (y - sectionTops[3]) / window.innerHeight;
    yy = poses[3].y - extra;
  }

  target.x = x; target.y = yy; target.h = h; target.roll = roll; target.pitch = pitch;
}

// ---------------------------------------------------------------
// Turntable
// ---------------------------------------------------------------
let spinSpeed = (2*Math.PI)/4; // target rad/s
let currentSpeed = reduced ? 0 : 0;
let nudgeVelocity = 0;

let dragging = false;
let lastPointerX = 0;
let pointerSpeed = 0;

function onPointerDown(e){
  dragging = true;
  lastPointerX = e.clientX;
  handle.setPointerCapture(e.pointerId);
}
function onPointerMove(e){
  if(!dragging) return;
  const dx = e.clientX - lastPointerX;
  lastPointerX = e.clientX;
  spin.rotation.y += dx * 0.012;
  pointerSpeed = dx * 0.012 * 60;
}
function onPointerUp(e){
  dragging = false;
  currentSpeed = pointerSpeed;
}

const handle = document.getElementById('handle');
handle.addEventListener('pointerdown', onPointerDown);
handle.addEventListener('pointermove', onPointerMove);
handle.addEventListener('pointerup', onPointerUp);
handle.addEventListener('pointercancel', onPointerUp);

document.getElementById('arrowPrev').addEventListener('click', ()=>{ nudgeVelocity -= Math.PI/2; });
document.getElementById('arrowNext').addEventListener('click', ()=>{ nudgeVelocity += Math.PI/2; });

// ---------------------------------------------------------------
// Label (clean wordmark decal / fallback plane)
// ---------------------------------------------------------------
function buildLabelTexture(){
  const canvasEl = document.createElement('canvas');
  canvasEl.width = 1024; canvasEl.height = 400;
  const ctx = canvasEl.getContext('2d');

  const grad = ctx.createLinearGradient(0,0,0,400);
  grad.addColorStop(0, '#F3EDE0');
  grad.addColorStop(1, '#E9E1D0');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,1024,400);

  // swash
  ctx.save();
  ctx.fillStyle = '#1A3FA8';
  ctx.globalAlpha = 0.9;
  ctx.beginPath();
  ctx.moveTo(250,300);
  ctx.bezierCurveTo(420,262,640,256,800,262);
  ctx.bezierCurveTo(640,266,430,276,262,316);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(512,186);
  ctx.rotate(-0.06);
  ctx.font = "170px 'Kaushan Script', cursive";
  ctx.fillStyle = '#1A3FA8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Butterly', 0, 0);
  ctx.restore();

  // feather alpha edges
  const imgData = ctx.getImageData(0,0,1024,400);
  const data = imgData.data;
  const fx = 50, fy = 34;
  for(let py=0; py<400; py++){
    for(let px=0; px<1024; px++){
      const idx = (py*1024+px)*4;
      let a = 1;
      if(px < fx) a = Math.min(a, px/fx);
      if(px > 1024-fx) a = Math.min(a, (1024-px)/fx);
      if(py < fy) a = Math.min(a, py/fy);
      if(py > 400-fy) a = Math.min(a, (400-py)/fy);
      data[idx+3] = data[idx+3] * a;
    }
  }
  ctx.putImageData(imgData, 0, 0);

  const tex = new THREE.CanvasTexture(canvasEl);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function addLabel(mesh){
  const tex = buildLabelTexture();
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    transparent: true,
    roughness: 0.42,
    metalness: 0,
    envMapIntensity: 1.1,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    depthWrite: false,
  });

  const centerLocal = new THREE.Vector3(0.8797, 0.6389, 0.1653);
  const normalLocal = new THREE.Vector3(0.975, 0.12, 0.16).normalize();
  const upLocal = new THREE.Vector3(-0.19, 0.98, 0).normalize();

  scene.updateMatrixWorld(true);
  const toSpinLocal = new THREE.Matrix4().copy(spin.matrixWorld).invert();

  let decalMesh = null;
  try {
    const worldMatrix = mesh.matrixWorld;
    const worldPos = centerLocal.clone().applyMatrix4(worldMatrix);

    const normalMatrix = new THREE.Matrix3().getNormalMatrix(worldMatrix);
    const zAxis = normalLocal.clone().applyMatrix3(normalMatrix).normalize();
    const xAxis = new THREE.Vector3().crossVectors(upLocal, zAxis).normalize();
    const yAxis = new THREE.Vector3().crossVectors(zAxis, xAxis).normalize();

    const basisMat = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis);
    const euler = new THREE.Euler().setFromRotationMatrix(basisMat);

    const worldScale = new THREE.Vector3();
    mesh.getWorldScale(worldScale);
    const size = new THREE.Vector3(1.0, 0.42, 0.24).multiply(worldScale);

    const geo = new DecalGeometry(mesh, worldPos, euler, size);

    // Keep only triangles whose summed vertex normals dot zAxis > 0.9
    const posAttr = geo.attributes.position;
    const normAttr = geo.attributes.normal;
    const keepIndices = [];
    for(let i=0; i<posAttr.count; i+=3){
      const n0 = new THREE.Vector3().fromBufferAttribute(normAttr, i);
      const n1 = new THREE.Vector3().fromBufferAttribute(normAttr, i+1);
      const n2 = new THREE.Vector3().fromBufferAttribute(normAttr, i+2);
      const sum = n0.add(n1).add(n2);
      if(sum.dot(zAxis) > 0.9*3){
        keepIndices.push(i, i+1, i+2);
      }
    }
    let finalGeo = geo;
    if(keepIndices.length > 0 && keepIndices.length < posAttr.count){
      finalGeo = new THREE.BufferGeometry();
      const newPos = new Float32Array(keepIndices.length*3);
      const newUv = new Float32Array(keepIndices.length*2);
      const newNorm = new Float32Array(keepIndices.length*3);
      const uvAttr = geo.attributes.uv;
      keepIndices.forEach((srcIdx, i) => {
        newPos.set([posAttr.getX(srcIdx), posAttr.getY(srcIdx), posAttr.getZ(srcIdx)], i*3);
        newUv.set([uvAttr.getX(srcIdx), uvAttr.getY(srcIdx)], i*2);
        newNorm.set([normAttr.getX(srcIdx), normAttr.getY(srcIdx), normAttr.getZ(srcIdx)], i*3);
      });
      finalGeo.setAttribute('position', new THREE.BufferAttribute(newPos,3));
      finalGeo.setAttribute('uv', new THREE.BufferAttribute(newUv,2));
      finalGeo.setAttribute('normal', new THREE.BufferAttribute(newNorm,3));
    } else if (keepIndices.length === 0) {
      throw new Error('no triangles passed normal filter');
    }

    // Flatten normals: normalize(z + x * lateral * 1.6)
    const fp = finalGeo.attributes.position;
    const fn = finalGeo.attributes.normal;
    const localCenter = new THREE.Vector3(); // approx center in decal-local space = 0,0,0 since geometry built around orientation at worldPos
    for(let i=0; i<fp.count; i++){
      const v = new THREE.Vector3(fp.getX(i), fp.getY(i), fp.getZ(i));
      // project v - center onto xAxis in world space is complex; approximate using local decal space:
      // DecalGeometry builds verts already in a space oriented by `orientation` around position; use dot with xAxis direction transformed back.
      // DecalGeometry output is in world space: lateral = offset from label centre along the projector x axis
      const lateral = v.clone().sub(worldPos).dot(xAxis) / Math.max(size.x, 1e-6);
      const newNormal = zAxis.clone().add(xAxis.clone().multiplyScalar(lateral * 1.6)).normalize();
      fn.setXYZ(i, newNormal.x, newNormal.y, newNormal.z);
    }
    fn.needsUpdate = true;
    // world space -> spin-local so the decal turns with the tin
    finalGeo.applyMatrix4(toSpinLocal);

    decalMesh = new THREE.Mesh(finalGeo, mat);
  } catch(err){
    console.warn('Decal placement failed, using fallback plane label:', err);
    decalMesh = null;
  }

  if(!decalMesh){
    // Fallback: simple flat plane positioned/oriented by eye at the same local spot.
    const worldMatrix = mesh.matrixWorld;
    const worldPos = centerLocal.clone().applyMatrix4(worldMatrix);
    const normalMatrix = new THREE.Matrix3().getNormalMatrix(worldMatrix);
    const zAxis = normalLocal.clone().applyMatrix3(normalMatrix).normalize();
    const xAxis = new THREE.Vector3().crossVectors(upLocal, zAxis).normalize();
    const yAxis = new THREE.Vector3().crossVectors(zAxis, xAxis).normalize();
    const worldScale = new THREE.Vector3();
    mesh.getWorldScale(worldScale);
    const w = 1.0 * worldScale.x;
    const h = 0.42 * worldScale.y;

    const planeGeo = new THREE.PlaneGeometry(w, h);
    const placeMat = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis);
    placeMat.setPosition(worldPos.clone().addScaledVector(zAxis, 0.004));
    planeGeo.applyMatrix4(placeMat);
    planeGeo.applyMatrix4(toSpinLocal);
    decalMesh = new THREE.Mesh(planeGeo, mat);
  }

  spin.add(decalMesh);
  return decalMesh;
}

// ---------------------------------------------------------------
// Load GLB
// ---------------------------------------------------------------
const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);

function waitForFont(){
  if(document.fonts && document.fonts.load){
    return document.fonts.load("170px 'Kaushan Script'").then(()=> document.fonts.ready).catch(()=>Promise.resolve());
  }
  return Promise.resolve();
}

loader.load('assets/butterly-tin.glb', (gltf) => {
  model = gltf.scene;

  // Center on bounding box center; record height
  const box = new THREE.Box3().setFromObject(model);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  modelH = size.y;
  model.position.sub(center);

  model.traverse((child) => {
    if(child.isMesh && child.material){
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((m) => {
        m.envMapIntensity = 1.25;
        if('metalness' in m) m.metalness = m.metalness !== undefined ? m.metalness : 1;
        if('roughness' in m) m.roughness = m.roughness !== undefined ? m.roughness : 1;
      });
    }
  });

  spin.add(model);
  spin.rotation.y = -1.5;

  modelReady = true;

  // Opening rise animation setup
  const poses = getPoses();
  Object.assign(current, poses[0]);
  Object.assign(target, poses[0]);

  waitForFont().then(() => {
    let labelMesh = null;
    model.traverse((child) => {
      if(child.isMesh && !labelMesh) labelMesh = child;
    });
    if(labelMesh){
      addLabel(labelMesh);
    }
    startOpeningAnimation();
    window.dispatchEvent(new Event('butterly:ready'));
  });

}, undefined, (err) => {
  console.error('Failed to load butterly-tin.glb', err);
  window.dispatchEvent(new Event('butterly:ready'));
});

// ---------------------------------------------------------------
// Opening rise animation
// ---------------------------------------------------------------
let openingProgress = reduced ? 1 : 0;
let openingStart = null;
const OPEN_DURATION = 0.75; // 0.30 -> 1.05

function startOpeningAnimation(){
  if(reduced){ openingProgress = 1; return; }
  openingStart = performance.now() + 300; // begins at t=0.30s after ready call chain (approx)
}

function easeOutCubic(t){ return 1 - Math.pow(1-t,3); }

// ---------------------------------------------------------------
// Screen-space -> world-space conversion
// ---------------------------------------------------------------
function applyPoseToWorld(pose){
  const fovRad = camera.fov * Math.PI/180;
  const vh = 2 * Math.tan(fovRad/2) * 10;
  const aspect = window.innerWidth / window.innerHeight;
  const vw = vh * aspect;

  let riseOffset = 0;
  if(!reduced && openingStart !== null){
    const now = performance.now();
    const t = clamp01((now - openingStart) / (OPEN_DURATION*1000));
    if(t < 1 || now - openingStart < OPEN_DURATION*1000 + 16){
      const k = easeOutCubic(t);
      riseOffset = (1-k) * 0.95 * vh;
    } else {
      openingStart = null; // finished, stop computing
      riseOffset = 0;
    }
  }

  place.position.set((pose.x - 0.5) * vw, -(pose.y - 0.5) * vh + riseOffset, 0);
  const scale = (pose.h * vh) / (modelH || 1);
  place.scale.setScalar(scale);
  place.rotation.set(
    THREE.MathUtils.degToRad(pose.pitch),
    0,
    THREE.MathUtils.degToRad(pose.roll)
  );
}

// ---------------------------------------------------------------
// Render loop
// ---------------------------------------------------------------
let lastTime = performance.now();

function animate(now){
  requestAnimationFrame(animate);
  let dt = (now - lastTime) / 1000;
  dt = Math.min(dt, 0.05);
  lastTime = now;

  if(modelReady){
    computeTargetPose();

    const damp = 1 - Math.exp(-dt * 7.5);
    current.x += (target.x - current.x) * damp;
    current.y += (target.y - current.y) * damp;
    current.h += (target.h - current.h) * damp;
    current.roll += (target.roll - current.roll) * damp;
    current.pitch += (target.pitch - current.pitch) * damp;

    applyPoseToWorld(current);

    // Turntable
    if(!reduced){
      if(!dragging){
        const speedDamp = 1 - Math.exp(-dt * 2.2);
        currentSpeed += (spinSpeed - currentSpeed) * speedDamp;
        spin.rotation.y += currentSpeed * dt;
      }
      if(nudgeVelocity !== 0){
        const nudgeDamp = 1 - Math.exp(-dt * 6);
        const applied = nudgeVelocity * nudgeDamp;
        spin.rotation.y += applied;
        nudgeVelocity -= applied;
        if(Math.abs(nudgeVelocity) < 0.0005) nudgeVelocity = 0;
      }
    }
  }

  renderer.render(scene, camera);
}
requestAnimationFrame(animate);

// ---------------------------------------------------------------
// Thumbnail 1: offline render
// ---------------------------------------------------------------
function renderThumbnail(){
  if(!model) { setTimeout(renderThumbnail, 200); return; }
  const size = 160;
  const rt = new THREE.WebGLRenderTarget(size, size);
  const thumbRenderer = renderer;
  const thumbScene = new THREE.Scene();
  thumbScene.background = new THREE.Color('#EDE6D6');

  const tKey = new THREE.DirectionalLight(0xffffff, 1.2);
  tKey.position.set(2,3,4);
  thumbScene.add(tKey);
  const tRim = new THREE.DirectionalLight(0x9EC0FF, 0.9);
  tRim.position.set(-3,1.5,-2);
  thumbScene.add(tRim);
  thumbScene.environment = scene.environment;

  const thumbModel = model.clone(true);
  const wrap = new THREE.Group();
  wrap.add(thumbModel);
  thumbScene.add(wrap);

  const box = new THREE.Box3().setFromObject(thumbModel);
  const h = box.max.y - box.min.y;
  const targetH = 1.55;
  const s = h > 0 ? targetH/h : 1;
  wrap.scale.setScalar(s);
  wrap.rotation.set(0.1, -1.5, 0);

  const tCam = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  tCam.position.set(0, 1.1, 4.2);
  tCam.lookAt(0,0,0);

  const prevTarget = thumbRenderer.getRenderTarget();
  thumbRenderer.setRenderTarget(rt);
  thumbRenderer.render(thumbScene, tCam);
  thumbRenderer.setRenderTarget(prevTarget);

  const pixels = new Uint8Array(size*size*4);
  thumbRenderer.readRenderTargetPixels(rt, 0, 0, size, size, pixels);

  const outCanvas = document.createElement('canvas');
  outCanvas.width = size; outCanvas.height = size;
  const ctx = outCanvas.getContext('2d');
  const imgData = ctx.createImageData(size, size);
  // flip vertically
  for(let y=0; y<size; y++){
    const srcRow = size-1-y;
    imgData.data.set(pixels.subarray(srcRow*size*4, srcRow*size*4+size*4), y*size*4);
  }
  ctx.putImageData(imgData, 0, 0);
  const dataUrl = outCanvas.toDataURL('image/png');

  const thumb1 = document.getElementById('thumb1');
  if(thumb1){
    thumb1.style.backgroundImage = `url(${dataUrl})`;
    thumb1.style.backgroundSize = 'cover';
  }

  rt.dispose();
}
window.addEventListener('butterly:ready', renderThumbnail, { once:true });

// ---------------------------------------------------------------
// Resize
// ---------------------------------------------------------------
window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  measureSections();
});
