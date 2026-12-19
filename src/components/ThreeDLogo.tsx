import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeDLogoProps {
  /** Transparent PNG/SVG logo URL */
  logoUrl: string;
  /** Accessible label for screen readers */
  alt: string;
  /** Accent rim-light hex color (e.g. '#D4FF3F' or '#D4AF37') */
  rimColor?: string;
  /** Display preset */
  size?: 'hero' | 'pavilion';
  className?: string;
}

/**
 * Generates a procedural studio softbox environment map so PBR metallic
 * materials catch realistic specular reflections as the 3D logo rotates.
 */
function createStudioEnvironment(
  renderer: THREE.WebGLRenderer,
  accentHex: string,
): THREE.WebGLRenderTarget {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0c0e12);

  const panels: Array<{
    pos: [number, number, number];
    rot: [number, number, number];
    scale: [number, number, number];
    color: THREE.ColorRepresentation;
  }> = [
    // Overhead warm studio softbox
    { pos: [0, 7, 2], rot: [Math.PI / 2, 0, 0], scale: [12, 6, 1], color: 0xfff8eb },
    // Left bright silver key strip
    { pos: [-8, 2, 4], rot: [0, Math.PI / 2.4, 0], scale: [8, 10, 1], color: 0xffffff },
    // Right warm champagne-gold strip
    { pos: [8, 1, 3], rot: [0, -Math.PI / 2.4, 0], scale: [8, 9, 1], color: 0xffe0a3 },
    // Bottom subtle bounce
    { pos: [0, -7, 2], rot: [-Math.PI / 2, 0, 0], scale: [10, 6, 1], color: 0x3a3224 },
    // Accent rim strip behind/side
    { pos: [0, 2, -8], rot: [0, 0, 0], scale: [14, 5, 1], color: accentHex },
  ];

  const panelGeo = new THREE.PlaneGeometry(1, 1);
  const panelMats: THREE.Material[] = [];

  for (const p of panels) {
    const mat = new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide });
    panelMats.push(mat);
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(...p.pos);
    mesh.rotation.set(...p.rot);
    mesh.scale.set(...p.scale);
    envScene.add(mesh);
  }

  const envRT = pmrem.fromScene(envScene, 0.04);

  panelGeo.dispose();
  panelMats.forEach((m) => m.dispose());
  pmrem.dispose();

  return envRT;
}

/**
 * Generates a soft radial contact-shadow texture for the levitating 3D emblem.
 */
function createShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 6, 128, 128, 124);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.34)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * True WebGL Three.js 3D hovering metallic logo sculpture.
 * Builds a deep 36-layer chamfered PBR extruded 3D slab from any client's transparent
 * logo with studio softbox reflections, dynamic specular lighting, 3D orbital ring,
 * levitation-linked contact shadow, pointer-tracked rotation, and auto-fit framing
 * so no emblem or wordmark ever clips.
 */
export function ThreeDLogo({
  logoUrl,
  alt,
  rimColor = '#D4AF37',
  size = 'pavilion',
  className = '',
}: ThreeDLogoProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isVisible = true;
    let disposed = false;

    const scene = new THREE.Scene();

    const getSize = () => ({
      w: Math.max(host.clientWidth || 300, 1),
      h: Math.max(host.clientHeight || 220, 1),
    });

    const { w, h } = getSize();
    const camera = new THREE.PerspectiveCamera(32, w / h, 0.1, 100);
    camera.position.set(0, 0, 6.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    // Procedural studio softbox environment for authentic metallic PBR reflections
    const envRT = createStudioEnvironment(renderer, rimColor);
    scene.environment = envRT.texture;

    // Studio three-point + sweeping specular rim lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff5e0, 2.6);
    keyLight.position.set(3.6, 4.5, 5.4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(new THREE.Color(rimColor), 7.5, 18);
    rimLight.position.set(-3.6, 2.4, 2.8);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(0xffb454, 4.5, 18);
    warmFill.position.set(3.8, -2.2, 2.6);
    scene.add(warmFill);

    // Root 3D group that levitates and rotates in space
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];
    const texturesToDispose: THREE.Texture[] = [];

    // Dynamic bounds for auto-fit camera so wide/tall logos never clip during 3D rotation
    const bounds = { width: 2.6, height: 2.1, depth: 0.62 };

    const fitCamera = () => {
      const next = getSize();
      camera.aspect = next.w / next.h;
      camera.updateProjectionMatrix();
      renderer.setSize(next.w, next.h, false);

      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const tanHalfV = Math.tan(vFovRad / 2);
      const tanHalfH = tanHalfV * camera.aspect;

      // Include rotation diagonal + levitation + orbital ring/shadow breathing room
      const paddingFactor = size === 'hero' ? 1.38 : 1.44;
      const effectiveW = Math.hypot(bounds.width, bounds.depth) * paddingFactor;
      const effectiveH = (bounds.height + 0.42) * paddingFactor;

      const distV = effectiveH / (2 * tanHalfV);
      const distH = effectiveW / (2 * tanHalfH);
      const targetZ = Math.max(distV, distH, 4.6) + bounds.depth * 0.5;

      camera.position.set(0, 0, targetZ);
      camera.lookAt(0, 0, 0);
    };

    // Tilted 3D metallic orbital ring passing around the emblem for depth parallax
    let haloRing: THREE.Mesh | null = null;
    const ringRadius = size === 'hero' ? 1.65 : 1.92;
    const ringGeo = new THREE.TorusGeometry(ringRadius, size === 'hero' ? 0.014 : 0.017, 16, 120);
    const ringMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(rimColor),
      metalness: 0.96,
      roughness: 0.16,
      clearcoat: 1.0,
      transparent: true,
      opacity: size === 'hero' ? 0.42 : 0.55,
      envMapIntensity: 1.6,
    });
    haloRing = new THREE.Mesh(ringGeo, ringMat);
    haloRing.rotation.x = 1.18;
    haloRing.rotation.y = -0.22;
    haloRing.position.z = -0.1;
    scene.add(haloRing);
    geometriesToDispose.push(ringGeo);
    materialsToDispose.push(ringMat);

    // Floating physical contact shadow beneath the levitating logo
    const shadowTex = createShadowTexture();
    texturesToDispose.push(shadowTex);
    const shadowGeo = new THREE.PlaneGeometry(2.6, 0.9);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.position.set(0, -1.35, -0.25);
    scene.add(shadowMesh);
    geometriesToDispose.push(shadowGeo);
    materialsToDispose.push(shadowMat);

    // Load client transparent logo texture and build a deep 36-layer chamfered 3D sculpture
    const loader = new THREE.TextureLoader();
    loader.load(logoUrl, (texture) => {
      if (disposed) {
        texture.dispose();
        return;
      }

      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      texturesToDispose.push(texture);

      const img = texture.image as HTMLImageElement;
      const aspect = img && img.width && img.height ? img.width / img.height : 1.25;
      const baseHeight = 2.15;
      const baseWidth = baseHeight * aspect;
      const totalDepth = 0.58;

      bounds.width = baseWidth;
      bounds.height = baseHeight;
      bounds.depth = totalDepth;

      // Resize orbital ring and contact shadow proportionally to the loaded logo
      if (haloRing) {
        const ringScale = Math.max(baseWidth, baseHeight) * 0.34;
        haloRing.scale.setScalar(ringScale);
      }
      shadowMesh.position.y = -baseHeight * 0.62;
      shadowMesh.scale.set(baseWidth * 0.44, 0.68, 1);

      const planeGeo = new THREE.PlaneGeometry(baseWidth, baseHeight);
      geometriesToDispose.push(planeGeo);

      // 36 tightly stacked slices over 0.58 world units = unmistakable solid cast-metal thickness
      const depthLayers = 36;

      // Front face: luminous artwork with glossy clearcoat + metallic studio sheen
      const frontFaceMaterial = new THREE.MeshPhysicalMaterial({
        map: texture,
        alphaTest: 0.18,
        transparent: true,
        metalness: 0.48,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.12,
        envMapIntensity: 1.45,
        side: THREE.FrontSide,
      });

      // Outer chamfer bevels (bright polished champagne-gold rim)
      const brightBevelMaterial = new THREE.MeshPhysicalMaterial({
        map: texture,
        alphaTest: 0.28,
        transparent: true,
        color: new THREE.Color(0xf2d28b),
        metalness: 0.96,
        roughness: 0.14,
        clearcoat: 0.9,
        envMapIntensity: 1.75,
        side: THREE.DoubleSide,
      });

      // Mid-front brushed gold side-wall
      const midGoldEdgeMaterial = new THREE.MeshStandardMaterial({
        map: texture,
        alphaTest: 0.3,
        transparent: true,
        color: new THREE.Color(0xb8924a),
        metalness: 0.94,
        roughness: 0.24,
        envMapIntensity: 1.4,
        side: THREE.DoubleSide,
      });

      // Deep core bronze-titanium side-wall (creates strong 3D depth contrast when turning)
      const deepCoreEdgeMaterial = new THREE.MeshStandardMaterial({
        map: texture,
        alphaTest: 0.3,
        transparent: true,
        color: new THREE.Color(0x6b5530),
        metalness: 0.92,
        roughness: 0.32,
        envMapIntensity: 1.15,
        side: THREE.DoubleSide,
      });

      // Back face: brushed dark champagne-metal finish
      const backFaceMaterial = new THREE.MeshStandardMaterial({
        map: texture,
        alphaTest: 0.22,
        transparent: true,
        color: new THREE.Color(0x8c774e),
        metalness: 0.9,
        roughness: 0.28,
        envMapIntensity: 1.2,
        side: THREE.BackSide,
      });

      materialsToDispose.push(
        frontFaceMaterial,
        brightBevelMaterial,
        midGoldEdgeMaterial,
        deepCoreEdgeMaterial,
        backFaceMaterial,
      );

      for (let i = 0; i < depthLayers; i++) {
        const t = i / (depthLayers - 1); // 0 = back, 1 = front
        const z = (t - 0.5) * totalDepth;

        let mat: THREE.Material = deepCoreEdgeMaterial;
        if (i === depthLayers - 1) mat = frontFaceMaterial;
        else if (i === 0) mat = backFaceMaterial;
        else if (i >= depthLayers - 4 || i <= 2) mat = brightBevelMaterial;
        else if (i >= depthLayers - 11) mat = midGoldEdgeMaterial;

        const mesh = new THREE.Mesh(planeGeo, mat);
        mesh.position.z = z;

        // Progressive chamfer taper at front and back edges for sculpted 3D bevel catchlights
        let bevelScale = 1.0;
        if (i === 0 || i === depthLayers - 1) bevelScale = 0.986;
        else if (i === 1 || i === depthLayers - 2) bevelScale = 0.993;
        else if (i === 2 || i === depthLayers - 3) bevelScale = 0.997;

        mesh.scale.set(bevelScale, bevelScale, 1);
        rootGroup.add(mesh);
      }

      fitCamera();
    });

    // Pointer-tracked 3D inspection rotation
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    host.addEventListener('pointermove', handlePointerMove, { passive: true });
    host.addEventListener('pointerleave', handlePointerLeave);

    const resizeObserver = new ResizeObserver(fitCamera);
    resizeObserver.observe(host);
    fitCamera();

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(host);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      if (reducedMotion) {
        rootGroup.position.y = 0;
        rootGroup.rotation.y = 0.24 + pointer.x * 0.35;
        rootGroup.rotation.x = -0.05 + pointer.y * 0.18;
      } else {
        // Confident 3D levitation + sculptural ±31° turn that showcases the thick metallic extrusion
        const hover = Math.sin(elapsed * 1.45);
        rootGroup.position.y = hover * 0.11;
        rootGroup.rotation.y = Math.sin(elapsed * 0.78) * 0.54 + pointer.x * 0.55;
        rootGroup.rotation.x = Math.cos(elapsed * 0.58) * 0.12 + pointer.y * 0.3;
        rootGroup.rotation.z = Math.sin(elapsed * 0.45) * 0.035;

        // Sweep specular rim light across the metallic bevels
        rimLight.position.x = Math.cos(elapsed * 0.95) * 4.2;
        rimLight.position.y = Math.sin(elapsed * 0.72) * 2.6;

        // Breathe contact shadow inversely with levitation height
        const shadowBreath = 1 - hover * 0.1;
        shadowMesh.scale.x = bounds.width * 0.44 * shadowBreath;
        shadowMat.opacity = 0.52 - hover * 0.12;

        if (haloRing) {
          haloRing.rotation.z = elapsed * 0.26;
          haloRing.rotation.x = 1.18 + Math.sin(elapsed * 0.5) * 0.12 + pointer.y * 0.15;
          haloRing.rotation.y = -0.22 + pointer.x * 0.22;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      host.removeEventListener('pointermove', handlePointerMove);
      host.removeEventListener('pointerleave', handlePointerLeave);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      texturesToDispose.forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [logoUrl, rimColor, size]);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={alt}
      className={`relative select-none ${
        size === 'hero'
          ? 'h-44 w-72 sm:h-52 sm:w-96'
          : 'h-full w-full min-h-[220px] sm:min-h-[340px]'
      } ${className}`}
    />
  );
}
