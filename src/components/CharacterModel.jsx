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
    const TARGET = new THREE.Vector3(0, 0.95, 0);
    const HOME = new THREE.Vector3(1.2, 1.25, 4.9);
    camera.position.copy(HOME);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.setAttribute('aria-label', '3D model of Dhairya Jain at a laptop. Drag to rotate, use the buttons to zoom.');
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x55555c, 1.7));
    const key = new THREE.DirectionalLight(0xfff6ea, 1.6); key.position.set(3, 5, 6); scene.add(key);
    const rim = new THREE.DirectionalLight(0xdfe9f0, 0.9); rim.position.set(-5, 3, -4); scene.add(rim);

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
    let touched = false;
    controls.addEventListener('start', () => { touched = true; });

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
        if (!touched) {
          const r = Math.hypot(HOME.x, HOME.z), a = Math.atan2(HOME.x, HOME.z) + Math.sin(t * 0.5) * 0.45;
          camera.position.x = Math.sin(a) * r; camera.position.z = Math.cos(a) * r;
        }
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
      geo?.dispose(); mat?.dispose(); portrait.dispose();
      renderer.dispose(); renderer.domElement.remove();
    };
  }, [zoomRef, onError]);

  return <div className="scene" ref={mountRef} />;
}
