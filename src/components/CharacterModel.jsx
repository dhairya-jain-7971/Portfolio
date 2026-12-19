import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { click } from '../typingSound.js';

// Real 3D character (public/models/character.glb): generated from the portrait with an image-to-3D model.
export default function CharacterModel({ zoomRef, onError }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    let disposed = false;
    const small = window.innerWidth < 700;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    const TARGET = new THREE.Vector3(0, 0.88, 0);
    const HOME = new THREE.Vector3(1.15, 1.55, 5.9);
    camera.position.copy(HOME);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.setAttribute('aria-label', '3D model of Dhairya Jain at a laptop. Drag to rotate, use the buttons to zoom.');
    mount.appendChild(renderer.domElement);

    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    scene.add(new THREE.HemisphereLight(0xfff8ef, 0x3a3833, 1.45));
    const key = new THREE.DirectionalLight(0xfff3e4, 1.9);
    key.position.set(2.6, 5, 4.2);
    key.castShadow = true;
    key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
    Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -2, near: 0.5, far: 14 });
    key.shadow.bias = -0.0006; key.shadow.normalBias = 0.02; key.shadow.radius = 6;
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xd8efe9, 1.1); rim.position.set(-4, 3.5, -4); scene.add(rim);
    // the laptop screen lights the face a little
    const screenGlow = new THREE.PointLight(0xcfeee6, 0.35, 1.6, 2); screenGlow.position.set(0, 0.72, 0.18); scene.add(screenGlow);

    // desk: dark walnut slab the character sits at
    const deskGeo = new THREE.BoxGeometry(12, 0.08, 4.5);
    const deskMat = new THREE.MeshStandardMaterial({ color: 0x2b2621, roughness: 0.62, metalness: 0 });
    const desk = new THREE.Mesh(deskGeo, deskMat);
    desk.position.set(0, -0.045, 1.2); desk.receiveShadow = true; scene.add(desk);

    const group = new THREE.Group(); scene.add(group);
    let mat, geo;
    const portrait = new THREE.TextureLoader().load('portrait.jpg');
    portrait.colorSpace = THREE.SRGBColorSpace; portrait.anisotropy = 8;
    new GLTFLoader().load('models/character.glb', (gltf) => {
      if (disposed) return;
      gltf.scene.traverse((o) => {
        if (o.isMesh) {
          geo = o.geometry;
          mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0 });
          // Paint the portrait onto the front of the model per pixel. Vertex alpha says how much
          // each point is seen by the portrait's camera; elsewhere the model's own colour shows.
          mat.onBeforeCompile = (sh) => {
            sh.uniforms.uPortrait = { value: portrait };
            sh.vertexShader = sh.vertexShader
              .replace('#include <common>', '#include <common>\nvarying vec2 vProjUv;')
              .replace('#include <begin_vertex>', '#include <begin_vertex>\nvProjUv = vec2((451.0594 + 516.6257 * position.x) / 896.0, 1.0 - (1117.5964 - 508.7864 * position.y) / 1200.0);');
            sh.fragmentShader = sh.fragmentShader
              .replace('#include <common>', '#include <common>\nuniform sampler2D uPortrait;\nvarying vec2 vProjUv;')
              .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = pow(diffuseColor.rgb, vec3(2.2));\ndiffuseColor.rgb = mix(diffuseColor.rgb, texture2D(uPortrait, vProjUv).rgb, smoothstep(0.15, 0.6, vColor.a));');
          };
          o.material = mat;
          o.castShadow = true; o.receiveShadow = true;
        }
      });
      group.add(gltf.scene);
      renderer.domElement.style.opacity = 1;
    }, undefined, () => { if (!disposed) onError?.(); });

    // steam above the mug
    const sc = document.createElement('canvas'); sc.width = sc.height = 64;
    const g = sc.getContext('2d'); const grd = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    grd.addColorStop(0, 'rgba(255,255,255,.9)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    const steamTex = new THREE.CanvasTexture(sc);
    const steam = Array.from({ length: 7 }, (_, i) => {
      const m = new THREE.SpriteMaterial({ map: steamTex, transparent: true, depthWrite: false, opacity: 0 });
      const sp = new THREE.Sprite(m); sp.userData = { t: i / 7, drift: i * 1.7 };
      scene.add(sp); return sp;
    });

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(TARGET);
    controls.enableDamping = true; controls.dampingFactor = 0.08;
    controls.enablePan = false; controls.enableZoom = false;
    controls.minDistance = 2.4; controls.maxDistance = 9;
    controls.minPolarAngle = 0.8; controls.maxPolarAngle = 1.75;
    const el = renderer.domElement;
    el.style.opacity = 0; el.style.transition = 'opacity .4s';
    el.addEventListener('pointerdown', () => { controls.enableZoom = true; });
    el.addEventListener('pointerleave', () => { controls.enableZoom = false; });
    el.addEventListener('dblclick', () => { camera.position.copy(HOME); controls.target.copy(TARGET); });
    zoomRef.current = (f) => {
      const dir = camera.position.clone().sub(controls.target);
      dir.setLength(THREE.MathUtils.clamp(dir.length() * f, controls.minDistance, controls.maxDistance));
      camera.position.copy(controls.target).add(dir);
    };

    const resize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize); ro.observe(mount); resize();
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(mount);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dragging = false, follow = 0;
    const onMove = (e) => {
      const r = mount.getBoundingClientRect();
      follow = THREE.MathUtils.clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    controls.addEventListener('end', () => { dragging = false; });
    controls.addEventListener('start', () => { dragging = true; });

    const clock = new THREE.Clock();
    let raf, acc = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) { clock.getDelta(); return; }
      const dt = Math.min(clock.getDelta(), 0.1);
      const t = clock.elapsedTime;
      if (!reduce) {
        group.scale.y = 1 + Math.sin(t * 1.7) * 0.004;
        group.rotation.z = Math.sin(t * 0.9) * 0.008;
        if (!dragging) group.rotation.y += (follow * 0.28 - group.rotation.y) * Math.min(1, dt * 2.5);
      }
      steam.forEach(sp => {
        const u = sp.userData;
        if (!reduce) u.t = (u.t + dt * 0.18) % 1;
        sp.position.set(0.6 + Math.sin(u.t * 8 + u.drift) * 0.03, 0.22 + u.t * 0.5, 0.25);
        sp.scale.setScalar(0.1 + u.t * 0.22);
        sp.material.opacity = Math.sin(u.t * Math.PI) * 0.25;
      });
      acc += dt;
      if (acc > 0.075 && !reduce) { acc = 0; if (Math.random() < 0.85) click(); }
      controls.update();
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect(); controls.dispose();
      steam.forEach(sp => sp.material.dispose()); steamTex.dispose();
      geo?.dispose(); mat?.dispose(); portrait.dispose(); deskGeo.dispose(); deskMat.dispose();
      window.removeEventListener('pointermove', onMove);
      renderer.dispose(); renderer.domElement.remove();
    };
  }, [zoomRef, onError]);

  return <div className="scene" ref={mountRef} />;
}
