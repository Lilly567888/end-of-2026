import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildGlassTransitionSculpture } from './glassTextGeometry';

interface UniverseSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  burstSignalRef: React.MutableRefObject<number>;
}

const _tempVec = new THREE.Vector3();

function createSoftGlowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.28, 'rgba(255, 198, 222, 0.88)');
    grad.addColorStop(0.6, 'rgba(225, 91, 140, 0.28)');
    grad.addColorStop(1, 'rgba(255, 245, 248, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function UniverseScene({ scrollProgressRef, burstSignalRef }: UniverseSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor('#FFF4F8', 1);
    renderer.shadowMap.enabled = false;

    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    const handleContextRestored = () => {
      // Scene continues rendering cleanly once restored
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#FFF4F8');
    scene.fog = new THREE.FogExp2('#FFF4F8', 0.02);

    // Procedural studio environment for crisp white glass & rose-pink reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(0, 0.25, 19.5);

    // Bright pearl-white & soft rose 3-point studio lighting rig
    const hemiLight = new THREE.HemisphereLight('#ffffff', '#f7c6d9', 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff0f6', 2.0);
    keyLight.position.set(10, 12, 14);
    scene.add(keyLight);

    const pinkFillLight = new THREE.DirectionalLight('#f4a7c2', 1.5);
    pinkFillLight.position.set(-14, 5, 10);
    scene.add(pinkFillLight);

    const roseRimLight = new THREE.DirectionalLight('#e15b8c', 1.25);
    roseRimLight.position.set(0, -8, -12);
    scene.add(roseRimLight);

    // Dynamic rose-glow accent point light gently orbiting the glass sculpture
    const orbitingLight = new THREE.PointLight('#ff8fb8', 16, 28, 1.5);
    orbitingLight.position.set(0, 2, 6);
    scene.add(orbitingLight);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];
    const texturesToDispose: THREE.Texture[] = [];

    // 1. Massive 3D liquid glass "2026 → 2027" hero sculpture
    const sculptureBundle = buildGlassTransitionSculpture(isSoftwareGl);
    const sculptureRoot = new THREE.Group();
    sculptureRoot.add(sculptureBundle.group);
    sculptureRoot.position.set(0, 0.2, 0);
    scene.add(sculptureRoot);

    const updateSculptureResponsiveScale = () => {
      const w = window.innerWidth;
      if (w < 480) sculptureRoot.scale.setScalar(0.36);
      else if (w < 768) sculptureRoot.scale.setScalar(0.5);
      else if (w < 1024) sculptureRoot.scale.setScalar(0.7);
      else if (w < 1280) sculptureRoot.scale.setScalar(0.86);
      else sculptureRoot.scale.setScalar(1.0);
    };
    updateSculptureResponsiveScale();

    // 2. Flowing blush & sakura silk wave ribbons
    const auroraGeo = new THREE.PlaneGeometry(58, 22, 64, 24);
    geometriesToDispose.push(auroraGeo);
    const auroraMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color('#ffd6e5') },
        uColorB: { value: new THREE.Color('#f4a7c2') },
        uColorC: { value: new THREE.Color('#e15b8c') },
        uColorD: { value: new THREE.Color('#ffffff') },
      },
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying float vWave;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float wave = sin(pos.x * 0.16 + uTime * 0.35) * 1.4
                     + cos(pos.x * 0.08 - uTime * 0.22 + pos.y * 0.2) * 1.1;
          pos.z += wave;
          pos.y += sin(pos.x * 0.1 + uTime * 0.28) * 0.7;
          vWave = wave;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform vec3 uColorC;
        uniform vec3 uColorD;
        varying vec2 vUv;
        varying float vWave;
        void main() {
          float band1 = smoothstep(0.08, 0.52, sin(vUv.x * 5.0 + uTime * 0.18 + vUv.y * 3.0) * 0.5 + 0.5);
          float band2 = smoothstep(0.25, 0.9, sin(vUv.x * 3.4 - uTime * 0.14 + vUv.y * 4.5) * 0.5 + 0.5);
          vec3 col = mix(uColorA, uColorB, band1);
          col = mix(col, uColorC, band2 * 0.24);
          col = mix(col, uColorD, 0.32 * (1.0 - band1));
          float vFade = sin(vUv.y * 3.14159265);
          float hFade = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
          float glow = pow(vFade, 2.0) * hFade * (0.24 + 0.12 * band2);
          gl_FragColor = vec4(col, glow);
        }
      `,
    });
    materialsToDispose.push(auroraMat);

    const auroraMesh1 = new THREE.Mesh(auroraGeo, auroraMat);
    auroraMesh1.position.set(0, -1.5, -18);
    auroraMesh1.rotation.z = -0.14;
    scene.add(auroraMesh1);

    const auroraMesh2 = new THREE.Mesh(auroraGeo, auroraMat);
    auroraMesh2.position.set(4, 3.2, -24);
    auroraMesh2.rotation.z = 0.2;
    auroraMesh2.scale.setScalar(1.18);
    scene.add(auroraMesh2);

    // 3. Soft shimmering rose & pearl floating sparkles
    const glowTexture = createSoftGlowTexture();
    texturesToDispose.push(glowTexture);

    const starCount = 1150;
    const starPos = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color('#e15b8c'),
      new THREE.Color('#f4a7c2'),
      new THREE.Color('#d94b83'),
      new THREE.Color('#ffb8d2'),
    ];

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      const radius = 12 + Math.random() * 48;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 44;
      starPos[i3] = Math.cos(theta) * radius;
      starPos[i3 + 1] = y;
      starPos[i3 + 2] = Math.sin(theta) * radius - 8;

      const c = palette[i % 4];
      const brightness = 0.72 + Math.random() * 0.28;
      starColors[i3] = c.r * brightness;
      starColors[i3 + 1] = c.g * brightness;
      starColors[i3 + 2] = c.b * brightness;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    geometriesToDispose.push(starGeo);

    const starMat = new THREE.PointsMaterial({
      size: 0.36,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.NormalBlending,
      sizeAttenuation: true,
    });
    materialsToDispose.push(starMat);

    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // 4. Composite floating crystal octahedrons (white glass shell + rose pink core + blush ring)
    const crystalGroups: THREE.Group[] = [];
    const crystalShellGeo = new THREE.OctahedronGeometry(0.75, 0);
    const crystalCoreGeo = new THREE.OctahedronGeometry(0.32, 0);
    const crystalRingGeo = new THREE.TorusGeometry(1.08, 0.025, 10, 48);
    geometriesToDispose.push(crystalShellGeo, crystalCoreGeo, crystalRingGeo);

    const crystalShellMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#fff5f9'),
      metalness: 0.05,
      roughness: 0.06,
      transmission: isSoftwareGl ? 0 : 0.85,
      transparent: true,
      opacity: isSoftwareGl ? 0.56 : 0.92,
      thickness: 0.8,
      ior: 1.62,
      clearcoat: 1.0,
      iridescence: 0.65,
      envMapIntensity: 1.4,
    });
    const crystalCoreGoldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#e15b8c'),
      metalness: 0.78,
      roughness: 0.2,
      emissive: new THREE.Color('#e15b8c'),
      emissiveIntensity: 0.25,
    });
    const crystalRingBlueMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#d64f85'),
      metalness: 0.68,
      roughness: 0.22,
      emissive: new THREE.Color('#f4a7c2'),
      emissiveIntensity: 0.2,
      transparent: true,
      opacity: 0.72,
    });
    materialsToDispose.push(crystalShellMat, crystalCoreGoldMat, crystalRingBlueMat);

    const crystalConfigs = [
      { pos: [-10.5, 4.4, -5.5], scale: 0.95, speed: 0.34, phase: 0.4 },
      { pos: [10.8, 3.8, -6.5], scale: 1.08, speed: 0.28, phase: 1.8 },
      { pos: [-9.2, -4.6, -4.2], scale: 0.72, speed: 0.42, phase: 2.9 },
      { pos: [9.4, -4.2, -5.0], scale: 0.86, speed: 0.31, phase: 4.1 },
      { pos: [-3.8, 6.2, -9.8], scale: 0.68, speed: 0.38, phase: 5.2 },
      { pos: [4.6, -5.8, -8.5], scale: 0.82, speed: 0.25, phase: 3.4 },
    ];

    crystalConfigs.forEach((cfg) => {
      const grp = new THREE.Group();
      const shell = new THREE.Mesh(crystalShellGeo, crystalShellMat);
      const core = new THREE.Mesh(crystalCoreGeo, crystalCoreGoldMat);
      const ring = new THREE.Mesh(crystalRingGeo, crystalRingBlueMat);
      ring.rotation.x = Math.PI * 0.35;
      grp.add(shell, core, ring);
      grp.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      grp.scale.setScalar(cfg.scale);
      grp.userData = {
        baseY: cfg.pos[1],
        speed: cfg.speed,
        phase: cfg.phase,
        ring,
      };
      scene.add(grp);
      crystalGroups.push(grp);
    });

    // 5. Floating translucent blush-pearl spheres
    const sphereGeo = new THREE.SphereGeometry(1, 32, 32);
    geometriesToDispose.push(sphereGeo);

    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffdbe9'),
      metalness: 0.04,
      roughness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.84,
      transparent: true,
      opacity: isSoftwareGl ? 0.46 : 0.88,
      thickness: 0.7,
      ior: 1.48,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      iridescence: 0.75,
      iridescenceIOR: 1.3,
      envMapIntensity: 1.35,
    });
    materialsToDispose.push(sphereMat);

    const sphereConfigs = [
      { pos: [-7.5, 2.2, -3.5], r: 0.48, phase: 0.8 },
      { pos: [7.8, 1.5, -2.8], r: 0.38, phase: 2.1 },
      { pos: [-5.8, -2.9, -2.6], r: 0.32, phase: 3.7 },
      { pos: [6.4, -2.8, -3.8], r: 0.54, phase: 5.0 },
      { pos: [0.6, 5.2, -6.2], r: 0.62, phase: 1.3 },
      { pos: [-2.4, -5.0, -7.2], r: 0.44, phase: 4.4 },
    ];
    const floatingSpheres: THREE.Mesh[] = [];
    sphereConfigs.forEach((sc) => {
      const m = new THREE.Mesh(sphereGeo, sphereMat);
      m.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
      m.scale.setScalar(sc.r);
      m.userData = { baseY: sc.pos[1], phase: sc.phase };
      scene.add(m);
      floatingSpheres.push(m);
    });

    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      updateSculptureResponsiveScale();
    };
    window.addEventListener('resize', onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let smoothScroll = 0;
    let energyPulse = 0;
    let lastBurstSeen = burstSignalRef.current;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    };

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += prefersReducedMotion ? dt * 0.2 : dt;

      if (burstSignalRef.current !== lastBurstSeen) {
        lastBurstSeen = burstSignalRef.current;
        energyPulse = 1.0;
      }
      energyPulse = THREE.MathUtils.damp(energyPulse, 0, 2.2, dt);

      const targetScroll = scrollProgressRef.current;
      smoothScroll = THREE.MathUtils.damp(smoothScroll, targetScroll, 4.5, dt);
      smoothPointerX = THREE.MathUtils.damp(smoothPointerX, pointerX, 3.8, dt);
      smoothPointerY = THREE.MathUtils.damp(smoothPointerY, pointerY, 3.8, dt);

      auroraMat.uniforms.uTime.value = elapsed;

      orbitingLight.position.x = Math.sin(elapsed * 0.45) * 8.5;
      orbitingLight.position.y = Math.cos(elapsed * 0.32) * 2.8 + 1.2;
      orbitingLight.intensity = 16 + energyPulse * 20;

      camera.position.x = smoothPointerX * 1.15;
      camera.position.y = 0.25 + smoothPointerY * 0.65 - smoothScroll * 2.6;
      camera.position.z = 19.5 + smoothScroll * 7.5 - energyPulse * 1.6;
      _tempVec.set(smoothPointerX * 0.25, -smoothScroll * 2.0, 0);
      camera.lookAt(_tempVec);

      sculptureRoot.position.y = 0.25 + Math.sin(elapsed * 0.7) * 0.22 + smoothScroll * 4.5;
      sculptureRoot.rotation.y = smoothPointerX * 0.22 + Math.sin(elapsed * 0.35) * 0.08;
      sculptureRoot.rotation.x = -smoothPointerY * 0.1 + smoothScroll * 0.18;

      const innerGlyphs = sculptureBundle.group.children;
      for (let i = 0; i < innerGlyphs.length; i++) {
        const obj = innerGlyphs[i];
        if (obj.userData && typeof obj.userData.phase === 'number') {
          const ph = obj.userData.phase as number;
          obj.position.y = Math.sin(elapsed * 1.15 + ph) * 0.11;
          obj.position.z = (obj.userData.accent === 'arrow' ? 0.28 : 0) + energyPulse * Math.sin(ph) * 0.4;
        }
      }

      if (innerGlyphs.length >= 2) {
        const ringOuter = innerGlyphs[innerGlyphs.length - 2];
        const ringInner = innerGlyphs[innerGlyphs.length - 1];
        ringOuter.rotation.z = elapsed * 0.12;
        ringInner.rotation.z = -elapsed * 0.16;
      }

      starField.rotation.y = elapsed * 0.018 + smoothPointerX * 0.04;
      starField.rotation.x = smoothScroll * 0.14;

      for (let i = 0; i < crystalGroups.length; i++) {
        const grp = crystalGroups[i];
        const { baseY, speed, phase, ring } = grp.userData;
        grp.position.y = baseY + Math.sin(elapsed * speed * 1.8 + phase) * 0.55;
        grp.rotation.y = elapsed * speed + phase;
        grp.rotation.x = Math.sin(elapsed * speed * 0.8 + phase) * 0.35;
        if (ring) {
          ring.rotation.z = elapsed * speed * 1.4;
        }
      }

      for (let i = 0; i < floatingSpheres.length; i++) {
        const sp = floatingSpheres[i];
        const { baseY, phase } = sp.userData;
        sp.position.y = baseY + Math.sin(elapsed * 0.65 + phase) * 0.45;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      sculptureBundle.dispose();
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      texturesToDispose.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef, burstSignalRef]);

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 25%, rgba(244,167,194,0.42), transparent 65%), radial-gradient(ellipse 60% 45% at 75% 70%, rgba(225,91,140,0.22), transparent 65%), linear-gradient(180deg, #fff5f8 0%, #ffe6ef 52%, #fff5f8 100%)',
        }}
      />
    );
  }

  return (
    <>
      <div ref={mountRef} className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />
      {/* Subtle atmospheric rose & pearl light streaks */}
      <div className="fixed inset-0 z-[1] pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="light-streak absolute -top-24 -left-1/4 w-[90vw] h-[1px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(225,91,140,0.48) 45%, rgba(255,255,255,0.95) 55%, transparent 100%)',
          }}
        />
        <div
          className="light-streak absolute top-1/3 -right-1/4 w-[80vw] h-[1px]"
          style={{
            animationDelay: '-6s',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(244,167,194,0.6) 40%, rgba(201,70,123,0.45) 65%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, transparent 38%, rgba(255, 214, 229, 0.42) 100%)',
          }}
        />
      </div>
    </>
  );
}
