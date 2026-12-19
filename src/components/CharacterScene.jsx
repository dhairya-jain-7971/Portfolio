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
  skin: '#d29769', skinD: '#b87a50', blush: '#d9704f',
  hair: '#121114', hair2: '#1d1b22', hair3: '#33303b', brow: '#0c0b0e',
  white: '#f5f3ef', whiteD: '#e4e0da', teal: '#13838f', cream: '#F3EFE7',
  pants: '#26242c', sneaker: '#f1eee8', sole: '#d6d1c8',
  deskTop: '#1b1a1f', deskLeg: '#111014', lap: '#34323a', lapLid: '#26242c',
  stool: '#1b1a1f', mug: '#f6f4f0', coffee: '#4a2a17', frame: '#0a090c',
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
    ctx.fillStyle = '#211C29'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#2d2737'; ctx.fillRect(0, 0, W, 12);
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
    ctx.fillStyle = '#F3EFE7';
    ctx.fillText(l1, 12, 84);
    const w2 = ctx.measureText(l2).width;
    ctx.fillStyle = '#E47770';
    ctx.fillText(l2, 12, 124);
    if (l2full.includes(EYES)) {
      ctx.font = '30px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
      ctx.fillStyle = '#fff'; ctx.fillText(EYES, 16 + w2, 124);
    }
    if (Math.floor(t * 2.2) % 2 === 0) {
      ctx.fillStyle = '#B9A0D0';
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
  x.font = '700 42px Arial, Helvetica, sans-serif';
  x.fillText('RONALDO', 128, 64);
  x.font = 'italic 700 200px Arial, Helvetica, sans-serif';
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
  x.fillStyle = '#16121c'; x.fillRect(0, 0, 256, 320);
  x.fillStyle = '#3a3345';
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
    const HOME = new THREE.Vector3(36, 22, 26);
    const TARGET = new THREE.Vector3(-4, 13, 0);
    camera.position.copy(HOME);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    const small = window.innerWidth < 700;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.setAttribute('aria-label', '3D model of Dhairya coding at a laptop. Drag to rotate, use the buttons to zoom.');
    mount.appendChild(renderer.domElement);

    // lights: warm key, lavender rim, soft coral kick
    scene.add(new THREE.HemisphereLight(0xfff3ea, 0x2a1f3a, 0.9));
    const key = new THREE.DirectionalLight(0xfff0e2, 2.4);
    key.position.set(-20, 55, 45);
    key.castShadow = true;
    key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
    key.shadow.bias = -0.0004;
    key.shadow.radius = 4;
    Object.assign(key.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 200 });
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xB9A0D0, 2.6); rim.position.set(-30, 30, -45); scene.add(rim);
    const kick = new THREE.PointLight(0xE47770, 90, 70); kick.position.set(34, 6, 20); scene.add(kick);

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

    const skin = M(COL.skin, { roughness: 0.62 }), skinD = M(COL.skinD, { roughness: 0.65 });
    const jersey = M(COL.white, { roughness: 0.75 }), jerseyD = M(COL.whiteD, { roughness: 0.85 }), teal = M(COL.teal, { roughness: 0.55 });
    const black = M('#111015', { roughness: 0.4 });
    const hairA = M(COL.hair, { roughness: 0.42 }), hairB = M(COL.hair2, { roughness: 0.4 }), hairC = M(COL.hair3, { roughness: 0.38 });

    // soft contact shadow only (transparent stage)
    const shadow = new THREE.Mesh(track(new THREE.PlaneGeometry(120, 120)), track(new THREE.ShadowMaterial({ opacity: 0.35 })));
    shadow.rotation.x = -Math.PI / 2; shadow.position.set(8, -1.45, 0); shadow.receiveShadow = true; world.add(shadow);

    // desk
    add(rbox(13, 1, 21, 0.35), M(COL.deskTop, { roughness: 0.5 }), 13, 10, 0);
    for (const [x, z] of [[7.6, -9.6], [7.6, 9.6], [18.4, -9.6], [18.4, 9.6]])
      add(new THREE.CylinderGeometry(0.55, 0.55, 9.5, 16), M(COL.deskLeg), x, 5, z);

    // stool
    add(new THREE.CylinderGeometry(5.6, 5.6, 1.1, 40), M(COL.stool, { roughness: 0.7 }), -0.5, 6, 0);
    add(new THREE.CylinderGeometry(0.6, 0.6, 5, 16), M('#8a8296', { metalness: 0.6, roughness: 0.3 }), 0, 3, 0);
    for (let i = 0; i < 5; i++) {
      const a2 = (i / 5) * Math.PI * 2;
      const spoke = add(rbox(6.4, 0.6, 0.9, 0.25), M(COL.stool), Math.cos(a2) * 3.2, 0.6, Math.sin(a2) * 3.2);
      spoke.rotation.y = -a2;
      add(new THREE.SphereGeometry(0.75, 16, 12), M('#0c0b0f'), Math.cos(a2) * 6.2, 0.3, Math.sin(a2) * 6.2);
    }

    // legs: dark jeans, white sneakers
    for (const sg of [-1, 1]) {
      const z = 3 * sg;
      add(rbox(9, 2.8, 3.3, 1.1), M(COL.pants, { roughness: 0.9 }), 1, 7.7, z);
      add(new THREE.SphereGeometry(1.5, 20, 16), M(COL.pants, { roughness: 0.9 }), 5.6, 7.7, z);
      add(new THREE.CylinderGeometry(1.3, 1.15, 5.6, 20), M(COL.pants, { roughness: 0.9 }), 5.8, 4.2, z);
      add(rbox(5.2, 1.7, 3.1, 0.7), M(COL.sneaker, { roughness: 0.5 }), 7.3, 0.35, z);
      add(rbox(5.3, 0.7, 3.2, 0.3), M(COL.sole), 7.3, -0.9, z);
    }
    add(rbox(6.2, 2.6, 7.6, 1), M(COL.pants, { roughness: 0.9 }), -0.5, 7.7, 0);

    // jersey torso: white, teal shoulder stripes and side piping, V-neck
    add(rbox(6.6, 8.6, 7.6, 1.6), jersey, -0.5, 12.6, 0);
    add(rbox(6.7, 0.9, 7.7, 0.4), jerseyD, -0.5, 8.6, 0);                         // hem
    for (const sg of [-1, 1]) {
      for (const dx of [-0.9, 0, 0.9]) {                                           // three shoulder stripes
        const st = add(rbox(0.36, 0.22, 2.7, 0.08), teal, 0.5 + dx, 16.93, 3.55 * sg);
        st.rotation.x = 0.0; st.rotation.z = 0;
      }
      add(rbox(0.3, 6.6, 0.3, 0.1), teal, -0.5, 13.0, 3.82 * sg);                  // side seam piping
    }
    add(new THREE.CylinderGeometry(1.2, 1.3, 1.8, 20), skinD, 0.6, 17.7, 0);
    const collar = add(new THREE.TorusGeometry(1.55, 0.17, 10, 28), teal, 0.65, 16.95, 0, world, false);
    collar.rotation.x = Math.PI / 2;
    // V opening
    const vg = track(new THREE.BufferGeometry());
    vg.setAttribute('position', new THREE.Float32BufferAttribute([2.86, 17.0, -1.75, 2.86, 17.0, 1.75, 2.9, 14.9, 0], 3));
    vg.computeVertexNormals();
    const vTri = new THREE.Mesh(vg, track(new THREE.MeshStandardMaterial({ color: COL.skin, roughness: 0.65, side: THREE.DoubleSide })));
    world.add(vTri);
    limb([2.9, 17.0, -1.78], [2.98, 14.85, 0], 0.15, teal);
    limb([2.9, 17.0, 1.78], [2.98, 14.85, 0], 0.15, teal);
    // jersey back: RONALDO 7
    const jerseyTex = track(makeJerseyBack());
    const jerseyBack = new THREE.Mesh(track(new THREE.PlaneGeometry(6.2, 7)), track(new THREE.MeshStandardMaterial({ map: jerseyTex, transparent: true, roughness: 0.75 })));
    jerseyBack.rotation.y = -Math.PI / 2; jerseyBack.position.set(-3.82, 12.7, 0);
    world.add(jerseyBack);

    // arms: short white sleeves, bare forearms and hands
    const fingers = [];
    const fingerGeo = track(new THREE.CapsuleGeometry(0.38, 1.3, 6, 10));
    for (const sg of [-1, 1]) {
      const z = 4.8 * sg;
      add(new THREE.SphereGeometry(1.5, 20, 16), jersey, 0.5, 15.6, z);
      limb([0.5, 15.4, z], [0.65, 13.9, z], 1.35, jersey);
      add(new THREE.TorusGeometry(1.36, 0.14, 8, 26), jerseyD, 0.65, 13.7, z, world, false).rotation.x = Math.PI / 2;
      limb([0.65, 13.8, z], [0.8, 12.4, z], 1.12, skin);
      add(new THREE.SphereGeometry(1.14, 16, 12), skin, 0.8, 12.3, z);
      limb([0.8, 12.3, z], [9.4, 12.5, 3.6 * sg], 0.98, skin);                  // forearm
      add(rbox(3, 0.95, 3.4, 0.4), skin, 10.9, 12.4, 3.5 * sg);
      for (let i = 0; i < 4; i++) {
        const f = new THREE.Mesh(fingerGeo, skin);
        f.rotation.z = Math.PI / 2; f.castShadow = true;
        f.position.set(12.9, 12.4, 3.5 * sg + (i - 1.5) * 0.82);
        f.userData = { baseY: 12.4, phase: (sg < 0 ? 0 : 1.3) + i * 1.7, speed: 11 + i * 1.3 };
        world.add(f); fingers.push(f);
      }
    }

    // head
    const head = new THREE.Group();
    head.position.set(0.4, 18.4, 0);
    world.add(head);
    add(rbox(7.3, 8.1, 7.1, 3.0), skin, 0, 3.7, 0, head);
    for (const sg of [-1, 1]) {
      add(new THREE.SphereGeometry(1.25, 18, 14), skin, 2.5, 2.2, 2.45 * sg, head).scale.set(0.8, 0.9, 0.9);   // cheeks
      add(new THREE.SphereGeometry(0.85, 12, 10), skinD, 0.2, 3.2, 3.75 * sg, head).scale.set(0.7, 1, 0.55);   // ears
      const blush = new THREE.Mesh(track(new THREE.CircleGeometry(0.75, 20)), track(new THREE.MeshBasicMaterial({ color: COL.blush, transparent: true, opacity: 0.22, depthWrite: false })));
      blush.position.set(3.45, 2.2, 2.35 * sg); blush.rotation.y = Math.PI / 2; head.add(blush);
    }
    // sculpted, voluminous hair: base cap + layered tapered locks
    const cap = add(new THREE.SphereGeometry(4.15, 40, 28, 0, Math.PI * 2, 0, Math.PI * 0.6), hairA, -0.3, 4.2, 0, head);
    cap.scale.set(0.92, 0.98, 1.0);
    const blob = (x, y, z, sx, sy, sz, rz, rx, material) => {
      const m = add(new THREE.SphereGeometry(1, 36, 24), material, x, y, z, head);
      m.scale.set(sx, sy, sz); m.rotation.z = rz; m.rotation.x = rx; return m;
    };
    // back / nape volume
    blob(-1.9, 5.2, 0, 2.3, 3.0, 3.7, 0.05, 0, hairA);
    blob(-1.4, 2.7, 0, 1.6, 1.7, 3.0, 0, 0, hairA);
    // top mass swept up and back
    blob(0.6, 8.0, 0, 3.0, 1.7, 3.3, 0.18, 0, hairA);
    blob(-0.9, 8.4, -1.5, 2.1, 1.2, 1.7, 0.3, -0.2, hairB);
    blob(-0.9, 8.4, 1.5, 2.1, 1.2, 1.7, 0.3, 0.2, hairA);
    // quiff + side-swept fringe
    blob(2.1, 8.4, -0.6, 2.1, 1.2, 2.0, -0.28, 0.1, hairB);
    blob(2.9, 7.3, -1.6, 1.4, 0.95, 1.5, -0.55, -0.2, hairA);
    blob(3.0, 7.2, 0.5, 1.5, 0.95, 1.7, -0.5, 0.1, hairA);
    blob(2.7, 7.1, 2.3, 1.3, 0.9, 1.3, -0.4, 0.3, hairA);
    blob(1.0, 9.0, -0.4, 1.5, 0.7, 1.3, 0.1, 0.05, hairC);   // soft highlight
    // short, neat sides
    for (const sg of [-1, 1]) blob(0.2, 4.7, 3.35 * sg, 2.5, 2.1, 0.85, 0, 0, hairA);
    // eyes: big, glossy, with highlights
    const irisM = M('#4a2e1c', { roughness: 0.25 });
    for (const sg of [-1, 1]) {
      const z = 1.9 * sg;
      add(new THREE.SphereGeometry(0.86, 28, 20), M('#fbf9f7', { roughness: 0.2 }), 3.4, 4.0, z, head).scale.set(0.45, 1.0, 1.0);
      const iris = new THREE.Mesh(track(new THREE.CircleGeometry(0.62, 28)), irisM);
      iris.position.set(3.84, 4.0, z + 0.05 * sg); iris.rotation.y = Math.PI / 2; head.add(iris);
      const pupil = new THREE.Mesh(track(new THREE.CircleGeometry(0.3, 20)), black);
      pupil.position.set(3.86, 4.0, z + 0.05 * sg); pupil.rotation.y = Math.PI / 2; head.add(pupil);
      const hl = track(new THREE.MeshBasicMaterial({ color: '#ffffff' }));
      const g1 = new THREE.Mesh(track(new THREE.CircleGeometry(0.17, 14)), hl); g1.position.set(3.88, 4.28, z - 0.2 * sg); g1.rotation.y = Math.PI / 2; head.add(g1);
      const g2 = new THREE.Mesh(track(new THREE.CircleGeometry(0.08, 10)), hl); g2.position.set(3.88, 3.7, z + 0.22 * sg); g2.rotation.y = Math.PI / 2; head.add(g2);
      const lid = new THREE.Mesh(track(new THREE.TorusGeometry(0.88, 0.07, 8, 24, Math.PI)), M(COL.brow, { roughness: 0.5 }));
      lid.position.set(3.7, 4.2, z); lid.rotation.y = Math.PI / 2; head.add(lid);
      const brow = add(rbox(0.4, 0.5, 2.3, 0.2), M(COL.brow, { roughness: 0.6 }), 3.45, 5.75, 1.95 * sg, head);
      brow.rotation.x = 0.17 * sg; brow.rotation.z = -0.06;
    }
    add(new THREE.SphereGeometry(0.6, 14, 12), skinD, 3.85, 2.75, 0, head);          // nose
    const smile = new THREE.Group(); smile.position.set(3.55, 1.35, 0); smile.rotation.y = Math.PI / 2; head.add(smile);
    const smileM = new THREE.Mesh(track(new THREE.TorusGeometry(1.0, 0.15, 8, 22, Math.PI)), M('#7a3434'));
    smileM.rotation.z = Math.PI; smile.add(smileM);
    // round black spectacles with a visible bridge
    const frameM = M(COL.frame, { roughness: 0.25, metalness: 0.25 });
    const lensM = track(new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.1, roughness: 0.05 }));
    for (const sg of [-1, 1]) {
      const r = new THREE.Mesh(track(new THREE.TorusGeometry(1.5, 0.17, 12, 44)), frameM);
      r.position.set(3.95, 4.0, 1.95 * sg); r.rotation.y = Math.PI / 2; head.add(r);
      const lens = new THREE.Mesh(track(new THREE.CircleGeometry(1.48, 32)), lensM);
      lens.position.set(3.92, 4.0, 1.95 * sg); lens.rotation.y = Math.PI / 2; head.add(lens);
      limb([3.9, 4.15, 3.4 * sg], [0.8, 4.2, 3.7 * sg], 0.09, frameM, head);
    }
    const bridge = new THREE.Mesh(track(new THREE.TorusGeometry(0.42, 0.1, 8, 16, Math.PI)), frameM);
    bridge.position.set(3.97, 4.3, 0); bridge.rotation.y = Math.PI / 2; head.add(bridge);

    // laptop
    add(rbox(8.4, 0.9, 11.6, 0.3), M(COL.lap, { metalness: 0.4, roughness: 0.35 }), 13.8, 11.0, 0);
    const keysTex = track(makeKeys());
    const keys = new THREE.Mesh(track(new THREE.PlaneGeometry(6, 8.2)), track(new THREE.MeshStandardMaterial({ map: keysTex, roughness: 0.6 })));
    keys.rotation.x = -Math.PI / 2; keys.rotation.z = Math.PI / 2; keys.position.set(12.9, 11.47, 0);
    world.add(keys);
    const lid = new THREE.Group(); lid.position.set(17.6, 11.4, 0); lid.rotation.z = -0.16; world.add(lid);
    add(rbox(0.7, 8.8, 11.6, 0.3), M(COL.lapLid, { metalness: 0.5, roughness: 0.3 }), 0.35, 4.4, 0, lid);
    const logo = new THREE.Mesh(track(new THREE.CircleGeometry(0.9, 24)), track(new THREE.MeshBasicMaterial({ color: '#B9A0D0' })));
    logo.rotation.y = Math.PI / 2; logo.position.set(0.72, 4.6, 0); lid.add(logo);
    const screen = makeScreen();
    const screenMesh = new THREE.Mesh(track(new THREE.PlaneGeometry(10.2, 7.4)), track(new THREE.MeshBasicMaterial({ map: screen.tex })));
    screenMesh.rotation.y = -Math.PI / 2; screenMesh.position.set(-0.02, 4.55, 0);
    lid.add(screenMesh);

    // mug + steam
    add(new THREE.CylinderGeometry(1.6, 1.45, 2.8, 28), M(COL.mug, { roughness: 0.3 }), 12, 12.4, -8);
    add(new THREE.CylinderGeometry(1.64, 1.64, 0.6, 28), M('#F3EFE7', { roughness: 0.4 }), 12, 12.4, -8);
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
