import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { click } from '../typingSound.js';

/* ---------------------------------------------------------------
   Smooth 3D version of the scene. Units ~ 1 cm-ish; he faces +x,
   the laptop screen faces -x (towards him).
   --------------------------------------------------------------- */
const COL = {
  skin: '#d9a47c', skinD: '#c08a64', hair: '#121214', white: '#f6f6f3', teal: '#2c9bc7',
  black: '#141417', sole: '#ececec', frame: '#0b0b0b',
  desk: '#e9e9e6', deskLeg: '#2b2b30', lap: '#2b2b30', lapLid: '#1c1c20',
  stool: '#26262b', mug: '#f4f4f1', coffee: '#4a2a17',
};

const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.02, ...o });

function makeScreen() {
  const W = 288, H = 176;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const EYES = '\u{1F440}';
  const chars = Array.from('What you trynna stalk' + EYES);
  const line1 = Array.from('What you trynna').length;
  let typed = 0, hold = 0;

  const render = (t) => {
    ctx.fillStyle = '#0a0a0c'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#1b1b1f'; ctx.fillRect(0, 0, W, 12);
    ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(6 + i * 10, 3.5, 6, 6); });
    ctx.textBaseline = 'alphabetic';
    ctx.font = '11px "Courier New", monospace';
    ctx.fillStyle = '#7d7d86';
    ctx.fillText('> dhairya.exe --run', 12, 34);
    ctx.font = '700 31px "Space Grotesk", Arial, sans-serif';
    const shown = chars.slice(0, typed);
    const l1 = shown.slice(0, line1).join('');
    const l2full = shown.slice(line1).join('');
    const l2 = l2full.replace(EYES, '');
    ctx.fillStyle = '#ffffff';
    ctx.fillText(l1, 12, 84);
    const w2 = ctx.measureText(l2).width;
    ctx.fillStyle = '#d6d6da';
    ctx.fillText(l2, 12, 124);
    if (l2full.includes(EYES)) {
      ctx.font = '30px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
      ctx.fillStyle = '#fff'; ctx.fillText(EYES, 16 + w2, 124);
    }
    if (Math.floor(t * 2.2) % 2 === 0) {
      ctx.fillStyle = '#ffffff';
      const cx = typed <= line1 ? 12 + ctx.measureText(l1).width + 3 : (l2full.includes(EYES) ? 16 + w2 + 40 : 14 + w2);
      ctx.fillRect(cx, typed <= line1 ? 58 : 98, 5, 30);
    }
    tex.needsUpdate = true;
  };
  render(0);
  return {
    tex,
    tick(t, n) {
      if (typed >= chars.length) { hold += 1; if (hold > 55) { typed = 0; hold = 0; } }
      else if (n && Math.random() < 0.55) typed += 1;
      render(t);
    },
  };
}

function makeJerseyBack() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 288;
  const x = c.getContext('2d');
  x.clearRect(0, 0, 256, 288);
  x.fillStyle = COL.teal; x.textAlign = 'center';
  x.font = '700 40px Arial, Helvetica, sans-serif';
  x.fillText('RONALDO', 128, 62);
  x.font = '700 210px Arial, Helvetica, sans-serif';
  x.fillText('7', 128, 255);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeKeys() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 320;
  const x = c.getContext('2d');
  x.fillStyle = '#0d0d10'; x.fillRect(0, 0, 256, 320);
  x.fillStyle = '#34343a';
  for (let r = 0; r < 6; r++) for (let k = 0; k < 10; k++) {
    x.beginPath(); x.roundRect(8 + k * 24, 10 + r * 28, 20, 22, 4); x.fill();
  }
  x.beginPath(); x.roundRect(8 + 48, 10 + 6 * 28 - 4 + 0, 130, 22, 4); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export default function CharacterScene() {
  const mountRef = useRef(null);
  const zoomRef = useRef(() => {});

  useEffect(() => {
    const mount = mountRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 1, 500);
    const HOME = new THREE.Vector3(40, 24, 22);
    const TARGET = new THREE.Vector3(-4, 13.5, 0);
    camera.position.copy(HOME);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.setAttribute('aria-label', '3D model of Dhairya coding at a laptop. Drag to rotate, use the buttons to zoom.');
    mount.appendChild(renderer.domElement);

    // lights
    scene.add(new THREE.HemisphereLight(0xffffff, 0x303038, 1.0));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-30, 60, 40);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.0004;
    Object.assign(key.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 200 });
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xffffff, 1.1); fill.position.set(50, 25, 25); scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 1.4); rim.position.set(20, 30, -50); scene.add(rim);
    
    const disposables = [];
    const track = (o) => { disposables.push(o); return o; };
    const M = (c, o) => track(mat(c, o));
    const world = new THREE.Group();
    world.position.set(-6, -7, 0);
    scene.add(world);

    const add = (geo, material, x, y, z, parent = world, cast = true) => {
      track(geo);
      const m = new THREE.Mesh(geo, material);
      m.position.set(x, y, z);
      m.castShadow = cast; m.receiveShadow = true;
      parent.add(m);
      return m;
    };
    const rbox = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 4, r);
    // capsule between two points
    const limb = (a, b, r, material, parent = world) => {
      const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
      const len = va.distanceTo(vb);
      const m = new THREE.Mesh(track(new THREE.CapsuleGeometry(r, Math.max(len - 2 * r, 0.01), 8, 16)), material);
      m.position.copy(va).add(vb).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
      m.castShadow = true; m.receiveShadow = true;
      parent.add(m); return m;
    };

    const skin = M(COL.skin), skinD = M(COL.skinD), white = M(COL.white, { roughness: 0.7 }), teal = M(COL.teal, { roughness: 0.6 });
    const black = M(COL.black), hairM = M(COL.hair, { roughness: 0.8 });

    // floor + ring
    add(new THREE.CylinderGeometry(32, 32, 1, 64), M('#16161a', { roughness: 0.9 }), 8, -2, 0).castShadow = false;
    const ring = add(new THREE.TorusGeometry(32, 0.18, 8, 96), M('#8a8a90', { roughness: 0.6 }), 8, -1.4, 0, world, false);
    ring.rotation.x = Math.PI / 2;

    // desk
    add(rbox(13, 1, 21, 0.35), M(COL.desk, { roughness: 0.4 }), 13, 10, 0);
    for (const [x, z] of [[7.6, -9.6], [7.6, 9.6], [18.4, -9.6], [18.4, 9.6]])
      add(new THREE.CylinderGeometry(0.55, 0.55, 9.5, 16), M(COL.deskLeg), x, 5, z);

    // stool
    add(new THREE.CylinderGeometry(5.6, 5.6, 1.1, 40), M(COL.stool, { roughness: 0.7 }), -0.5, 6, 0);
    add(new THREE.CylinderGeometry(0.6, 0.6, 5, 16), M('#9a9aa0', { metalness: 0.6, roughness: 0.3 }), 0, 3, 0);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spoke = add(rbox(6.4, 0.6, 0.9, 0.25), M(COL.stool), Math.cos(a) * 3.2, 0.6, Math.sin(a) * 3.2);
      spoke.rotation.y = -a;
      add(new THREE.SphereGeometry(0.75, 16, 12), M('#101012'), Math.cos(a) * 6.2, 0.3, Math.sin(a) * 6.2);
    }

    // legs
    for (const s of [-1, 1]) {
      const z = 3 * s;
      add(rbox(9, 2.8, 3.3, 1.1), white, 1, 7.7, z);                         // thigh in shorts
      add(rbox(9.05, 2.1, 0.35, 0.15), teal, 1, 7.7, 4.75 * s);              // side stripe
      add(new THREE.SphereGeometry(1.45, 20, 16), skin, 5.6, 7.7, z);        // knee
      add(new THREE.CylinderGeometry(1.25, 1.1, 5.6, 20), white, 5.8, 4.2, z); // sock
      add(new THREE.CylinderGeometry(1.27, 1.27, 0.6, 20), teal, 5.8, 6.5, z);
      add(rbox(5.2, 1.7, 3.1, 0.7), black, 7.3, 0.35, z);                    // shoe
      add(rbox(5.3, 0.7, 3.2, 0.3), M(COL.sole), 7.3, -0.9, z);              // sole
    }
    add(rbox(6.2, 2.6, 7.6, 1), white, -0.5, 7.7, 0);                         // hips

    // torso
    add(rbox(6.4, 8.4, 7.4, 1.4), white, -0.5, 12.6, 0);
    // shoulder stripes + collar
    for (const s of [-1, 1]) add(rbox(6.5, 0.35, 1.2, 0.15), teal, -0.5, 16.75, 2.6 * s);
    const collar = add(new THREE.TorusGeometry(1.7, 0.28, 10, 24), teal, 0.3, 16.9, 0, world, false);
    collar.rotation.x = Math.PI / 2;
    add(new THREE.CylinderGeometry(1.25, 1.35, 1.8, 20), skinD, 0, 17.6, 0);
    // jersey back
    const jerseyTex = track(makeJerseyBack());
    const jersey = new THREE.Mesh(track(new THREE.PlaneGeometry(6.2, 7), new THREE.MeshStandardMaterial({ map: jerseyTex, transparent: true, roughness: 0.7 })));
    jersey.material = track(new THREE.MeshStandardMaterial({ map: jerseyTex, transparent: true, roughness: 0.7 }));
    jersey.rotation.y = -Math.PI / 2;
    jersey.position.set(-3.72, 12.5, 0);
    world.add(jersey);

    // arms
    const fingers = [];
    const fingerGeo = track(new THREE.CapsuleGeometry(0.38, 1.3, 6, 10));
    for (const s of [-1, 1]) {
      const z = 4.7 * s;
      add(new THREE.SphereGeometry(1.55, 20, 16), white, 0.5, 15.6, z);
      limb([0.5, 15.4, z], [0.7, 12.9, z], 1.35, white);
      add(new THREE.CylinderGeometry(1.4, 1.4, 0.55, 20), teal, 0.6, 13.3, z);
      limb([0.7, 12.9, z], [0.8, 11.6, z], 1.12, skin);
      add(new THREE.SphereGeometry(1.15, 16, 12), skin, 0.8, 11.5, z);
      limb([0.8, 11.5, z], [9.5, 12.5, 3.5 * s], 0.95, skin);                // forearm
      add(rbox(3, 0.95, 3.4, 0.4), skin, 11.2, 12.45, 3.5 * s);              // hand
      for (let i = 0; i < 4; i++) {
        const f = new THREE.Mesh(fingerGeo, skin);
        f.rotation.z = Math.PI / 2;
        f.castShadow = true;
        const zz = 3.5 * s + (i - 1.5) * 0.82;
        f.position.set(13.2, 12.45, zz);
        f.userData = { baseY: 12.45, phase: (s < 0 ? 0 : 1.3) + i * 1.7, speed: 11 + i * 1.3 };
        world.add(f); fingers.push(f);
      }
    }

    // head
    const head = new THREE.Group();
    head.position.set(0, 18.4, 0);
    world.add(head);
    add(rbox(7.2, 8.2, 7.2, 2.8), skin, 0, 3.7, 0, head);
    for (const s of [-1, 1]) {
      add(new THREE.SphereGeometry(0.85, 12, 10), skinD, 0.2, 3.2, 3.7 * s, head).scale.set(0.7, 1, 0.55);
    }
    // hair: back/top cap + a swept fringe
    const cap = add(new THREE.SphereGeometry(4.15, 40, 28, 0, Math.PI * 2, 0, Math.PI * 0.64), hairM, -0.25, 4.1, 0, head);
    cap.scale.set(0.9, 0.98, 0.99);
    const fringe = add(new THREE.SphereGeometry(1, 28, 18), hairM, 2.3, 7.0, 0, head);
    fringe.scale.set(1.5, 0.85, 3.5); fringe.rotation.z = -0.12;
    const quiff = add(new THREE.SphereGeometry(1, 24, 16), hairM, 2.9, 7.7, 0.3, head);
    quiff.scale.set(1.3, 0.8, 2.2); quiff.rotation.z = 0.25;
    for (const [x, y, z, sx, sy, sz, rz] of [[1.4, 8.3, -2.4, 1.5, 0.9, 1.1, 0.3], [0.2, 8.6, 0, 1.8, 1.0, 1.4, 0.1], [1.2, 8.3, 2.4, 1.5, 0.9, 1.1, -0.3], [-1.6, 8.1, -1.6, 1.4, 0.9, 1.1, 0.4], [-1.6, 8.1, 1.6, 1.4, 0.9, 1.1, -0.4]]) {
      const t = add(new THREE.SphereGeometry(1, 20, 14), hairM, x, y, z, head);
      t.scale.set(sx, sy, sz); t.rotation.z = rz;
    }
    // face: big expressive eyes, arched brows
    const irisM = M('#5a3a22', { roughness: 0.35 });
    for (const s2 of [-1, 1]) {
      const z = 1.8 * s2;
      add(new THREE.SphereGeometry(0.78, 24, 18), M('#fbfbfb', { roughness: 0.25 }), 3.45, 4.0, z, head).scale.set(0.45, 1, 1);
      const iris = new THREE.Mesh(track(new THREE.CircleGeometry(0.5, 24)), irisM);
      iris.position.set(3.83, 4.0, z + 0.04 * s2); iris.rotation.y = Math.PI / 2; head.add(iris);
      const pupil = new THREE.Mesh(track(new THREE.CircleGeometry(0.24, 20)), black);
      pupil.position.set(3.85, 4.0, z + 0.04 * s2); pupil.rotation.y = Math.PI / 2; head.add(pupil);
      const glint = new THREE.Mesh(track(new THREE.CircleGeometry(0.11, 12)), track(new THREE.MeshBasicMaterial({ color: '#ffffff' })));
      glint.position.set(3.87, 4.22, z - 0.18 * s2); glint.rotation.y = Math.PI / 2; head.add(glint);
      const lid = add(new THREE.SphereGeometry(0.82, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.26), skin, 3.46, 4.1, z, head, false);
      lid.scale.set(0.5, 1, 1.02); lid.rotation.z = 0.0;
      const brow = add(rbox(0.34, 0.36, 1.9, 0.15), hairM, 3.5, 5.55, 1.85 * s2, head);
      brow.rotation.x = 0.14 * s2; brow.rotation.z = -0.08;
    }
    add(new THREE.SphereGeometry(0.55, 12, 10), skinD, 3.8, 2.7, 0, head);  // nose
    const smile = new THREE.Group(); smile.position.set(3.55, 1.5, 0); smile.rotation.y = Math.PI / 2; head.add(smile);
    const smileM = new THREE.Mesh(track(new THREE.TorusGeometry(1.0, 0.14, 8, 20, Math.PI)), M('#6b2a2a'));
    smileM.rotation.z = Math.PI; smile.add(smileM);
    // normal thin glasses
    const frameM = M(COL.frame, { roughness: 0.35, metalness: 0.3 });
    const lensM = track(new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.12, roughness: 0.05 }));
    for (const s of [-1, 1]) {
      const r = new THREE.Mesh(track(new THREE.TorusGeometry(1.22, 0.1, 10, 36)), frameM);
      r.position.set(3.75, 4.0, 1.85 * s); r.rotation.y = Math.PI / 2; head.add(r);
      const lens = new THREE.Mesh(track(new THREE.CircleGeometry(1.2, 28)), lensM);
      lens.position.set(3.72, 4.0, 1.85 * s); lens.rotation.y = Math.PI / 2; head.add(lens);
      limb([3.7, 4.0, 3.05 * s], [0.6, 4.1, 3.62 * s], 0.07, frameM, head);
    }
    limb([3.75, 4.1, -0.65], [3.75, 4.1, 0.65], 0.07, frameM, head);

    // laptop
    add(rbox(8.4, 0.9, 11.6, 0.3), M(COL.lap, { metalness: 0.4, roughness: 0.35 }), 13.8, 11.0, 0);
    const keysTex = track(makeKeys());
    const keys = new THREE.Mesh(track(new THREE.PlaneGeometry(6, 8.2)), track(new THREE.MeshStandardMaterial({ map: keysTex, roughness: 0.6 })));
    keys.rotation.x = -Math.PI / 2; keys.rotation.z = Math.PI / 2; keys.position.set(12.9, 11.47, 0);
    world.add(keys);
    const lid = new THREE.Group(); lid.position.set(17.6, 11.4, 0); lid.rotation.z = -0.16; world.add(lid);
    add(rbox(0.7, 8.8, 11.6, 0.3), M(COL.lapLid, { metalness: 0.5, roughness: 0.3 }), 0.35, 4.4, 0, lid);
    const logo = new THREE.Mesh(track(new THREE.CircleGeometry(0.9, 24)), track(new THREE.MeshBasicMaterial({ color: '#ffffff' })));
    logo.rotation.y = Math.PI / 2; logo.position.set(0.72, 4.6, 0); lid.add(logo);
    const screen = makeScreen();
    const screenMesh = new THREE.Mesh(track(new THREE.PlaneGeometry(10.2, 7.4)), track(new THREE.MeshBasicMaterial({ map: screen.tex })));
    screenMesh.rotation.y = -Math.PI / 2; screenMesh.position.set(-0.02, 4.55, 0);
    lid.add(screenMesh);

    // mug + steam
    add(new THREE.CylinderGeometry(1.6, 1.45, 2.8, 28), M(COL.mug, { roughness: 0.3 }), 12, 12.4, -8);
    add(new THREE.CylinderGeometry(1.64, 1.64, 0.6, 28), black, 12, 12.4, -8);
    add(new THREE.CylinderGeometry(1.35, 1.35, 0.1, 24), M(COL.coffee, { roughness: 0.2 }), 12, 13.72, -8, world, false);
    const handle = add(new THREE.TorusGeometry(0.9, 0.26, 10, 20), M(COL.mug, { roughness: 0.3 }), 13.8, 12.4, -8);
    handle.scale.set(1, 1.1, 1);
    const steamMats = [];
    const steam = [];
    const steamGeo = track(new THREE.SphereGeometry(0.6, 12, 10));
    for (let i = 0; i < 14; i++) {
      const m = track(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4, depthWrite: false }));
      steamMats.push(m);
      const s = new THREE.Mesh(steamGeo, m);
      s.userData = { t: i / 14, drift: Math.random() * 6.28 };
      world.add(s); steam.push(s);
    }

    // controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(TARGET);
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.minDistance = 22; controls.maxDistance = 130; controls.zoomSpeed = 1.2;
    controls.enableZoom = false;
    controls.minPolarAngle = 0.5; controls.maxPolarAngle = 1.5;
    controls.autoRotate = false;
    controls.addEventListener('start', () => { controls.autoRotate = false; });
    const el = renderer.domElement;
    el.addEventListener('pointerdown', () => { controls.enableZoom = true; });
    el.addEventListener('pointerleave', () => { controls.enableZoom = false; });
    el.addEventListener('dblclick', () => { camera.position.copy(HOME); controls.target.copy(TARGET); });
    zoomRef.current = (f) => {
      const dir = camera.position.clone().sub(controls.target);
      const len = THREE.MathUtils.clamp(dir.length() * f, controls.minDistance, controls.maxDistance);
      camera.position.copy(controls.target).add(dir.setLength(len));
      controls.autoRotate = false;
    };

    const resize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize); ro.observe(mount); resize();

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(mount);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) controls.autoRotate = false;

    const clock = new THREE.Clock();
    let raf, acc = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) { clock.getDelta(); return; }
      const dt = Math.min(clock.getDelta(), 0.1);
      const t = clock.elapsedTime;
      if (!reduce) {
        fingers.forEach(f => {
          const { baseY, phase, speed } = f.userData;
          f.position.y = baseY + Math.max(0, Math.sin(t * speed + phase)) * 0.55;
        });
        const rel = camera.position.clone().sub(world.localToWorld(new THREE.Vector3(0, 0, 0)));
        const want = THREE.MathUtils.clamp(Math.atan2(-(rel.z), rel.x), -0.95, 0.95);
        head.rotation.y += (want - head.rotation.y) * Math.min(1, dt * 4);
        head.rotation.z = Math.sin(t * 1.3) * 0.03;
      }
      steam.forEach((m, i) => {
        const u = m.userData;
        if (!reduce) u.t = (u.t + dt * 0.12) % 1;
        m.position.set(12 + Math.sin(u.t * 9 + u.drift) * 0.9, 14 + u.t * 10, -8 + Math.cos(u.t * 7 + u.drift) * 0.9);
        m.scale.setScalar(0.6 + u.t * 1.3);
        steamMats[i].opacity = Math.sin(u.t * Math.PI) * 0.45;
      });
      acc += dt;
      if (acc > 0.07 && !reduce) {
        acc = 0;
        screen.tick(t, 1 + (Math.random() < 0.3 ? 1 : 0));
        if (Math.random() < 0.85) click();
      } else if (reduce && acc > 0.5) { acc = 0; screen.tick(t, 3); }
      controls.update();
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect(); controls.dispose();
      screen.tex.dispose();
      disposables.forEach(d => d.dispose?.());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <>
      <div className="scene" ref={mountRef} />
      <div className="zoom-ctl">
        <button aria-label="Zoom in" onClick={() => zoomRef.current(0.8)}>+</button>
        <button aria-label="Zoom out" onClick={() => zoomRef.current(1.25)}>−</button>
      </div>
    </>
  );
}
