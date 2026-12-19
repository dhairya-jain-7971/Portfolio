import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// The portrait as a real 3D surface: a dense plane displaced by a depth map estimated from the
// portrait, textured with the portrait itself. Orbit, zoom and reset work like any 3D scene.
const W = 17.92, H = 24, DEPTH = 7;

const vert = /* glsl */`
  uniform sampler2D uDepth; uniform float uScale;
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    float d = texture2D(uDepth, uv).r;
    vD = d;
    vec3 p = position; p.z += (d - 0.06) * uScale;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`;
const frag = /* glsl */`
  uniform sampler2D uMap;
  varying vec2 vUv; varying float vD;
  void main() {
    // hide the stretched triangles that bridge depth discontinuities
    if (fwidth(vD) > 0.028) discard;
    vec3 c = texture2D(uMap, vUv).rgb;
    // sink the backdrop into the stage colour so the image edge disappears
    float subject = smoothstep(0.10, 0.28, vD);
    c = mix(c * 0.28, c, subject);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`;

export default function PortraitScene({ zoomRef }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const small = window.innerWidth < 700;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 1, 300);
    const HOME = new THREE.Vector3(0, 0.5, 52);
    const TARGET = new THREE.Vector3(0, 0, 2.5);
    camera.position.copy(HOME);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.setAttribute('aria-label', '3D portrait of Dhairya Jain at a laptop. Drag to rotate, use the buttons to zoom.');
    mount.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();
    const map = loader.load('portrait.jpg', () => { renderer.domElement.style.opacity = 1; });
    map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    const depth = loader.load('portrait-depth.jpg');
    const geo = new THREE.PlaneGeometry(W, H, small ? 110 : 190, small ? 148 : 254);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: map }, uDepth: { value: depth }, uScale: { value: DEPTH } },
      vertexShader: vert, fragmentShader: frag, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(TARGET);
    controls.enableDamping = true; controls.dampingFactor = 0.08;
    controls.enablePan = false; controls.enableZoom = false;
    controls.minDistance = 26; controls.maxDistance = 80;
    controls.minAzimuthAngle = -0.5; controls.maxAzimuthAngle = 0.5;
    controls.minPolarAngle = 1.2; controls.maxPolarAngle = 1.85;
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
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize); ro.observe(mount); resize();

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(mount);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let touched = false;
    controls.addEventListener('start', () => { touched = true; });

    const clock = new THREE.Clock();
    let raf;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) { clock.getDelta(); return; }
      clock.getDelta();
      // gentle idle sway until the visitor takes over
      if (!touched && !reduce) {
        const t = clock.elapsedTime;
        camera.position.x = Math.sin(t * 0.6) * 6;
      }
      controls.update();
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect(); controls.dispose();
      geo.dispose(); mat.dispose(); map.dispose(); depth.dispose();
      renderer.dispose(); renderer.domElement.remove();
    };
  }, [zoomRef]);

  return <div className="scene" ref={mountRef} />;
}
