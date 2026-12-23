import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const HeroCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSmallScreen,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.5 : 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 8.2;

    const stoneColor = new THREE.Color('#DBDAD7');
    const mutedStone = new THREE.Color('#8E8D89');
    const darkCore = new THREE.Color('#2A2A29');

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Subtle directional & ambient lighting for faceted inner sculpture
    const ambient = new THREE.AmbientLight('#DBDAD7', 0.65);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.1);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight('#DBDAD7', 0.7);
    rimLight.position.set(-5, -4, -3);
    scene.add(rimLight);

    // Outer architectural wireframe icosahedron
    const outerGeo = new THREE.IcosahedronGeometry(2.65, 1);
    const outerWire = new THREE.WireframeGeometry(outerGeo);
    const outerLines = new THREE.LineSegments(
      outerWire,
      new THREE.LineBasicMaterial({ color: stoneColor, transparent: true, opacity: 0.22 })
    );
    rootGroup.add(outerLines);

    // Inner matte sculptural octahedron/icosahedron core
    const innerGeo = new THREE.IcosahedronGeometry(1.38, 0);
    const innerMesh = new THREE.Mesh(
      innerGeo,
      new THREE.MeshStandardMaterial({
        color: darkCore,
        roughness: 0.42,
        metalness: 0.55,
        flatShading: true,
        transparent: true,
        opacity: 0.58,
      })
    );
    rootGroup.add(innerMesh);

    const innerEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(innerGeo),
      new THREE.LineBasicMaterial({ color: stoneColor, transparent: true, opacity: 0.5 })
    );
    innerMesh.add(innerEdges);

    // Precision orbital rings
    const ringGeo1 = new THREE.TorusGeometry(3.25, 0.008, 8, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: stoneColor,
      transparent: true,
      opacity: 0.28,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.12;
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.1, 0.006, 8, 72);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: mutedStone,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.2;
    rootGroup.add(ring2);

    // Floating wireframe satellites
    const cubeGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.42, 0.42, 0.42));
    const cubeMat = new THREE.LineBasicMaterial({ color: stoneColor, transparent: true, opacity: 0.48 });
    const satellites: { mesh: THREE.LineSegments; radius: number; speed: number; offset: number; yAmp: number }[] = [];
    const satelliteCount = isSmallScreen ? 3 : 6;
    for (let i = 0; i < satelliteCount; i++) {
      const sat = new THREE.LineSegments(cubeGeo, cubeMat);
      const radius = 3.15 + (i % 2) * 0.7;
      const offset = (i / satelliteCount) * Math.PI * 2;
      satellites.push({
        mesh: sat,
        radius,
        speed: 0.18 + (i % 3) * 0.06,
        offset,
        yAmp: 0.55 + (i % 2) * 0.45,
      });
      rootGroup.add(sat);
    }

    // Dynamic ambient particle field
    const particleCount = isSmallScreen ? 80 : 180;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.8 + Math.random() * 4.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: stoneColor,
      size: 0.042,
      transparent: true,
      opacity: 0.46,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse parallax target
    const pointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop
    let animFrame = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.045;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.045;

      if (!prefersReduced) {
        outerLines.rotation.y = elapsed * 0.09;
        outerLines.rotation.x = Math.sin(elapsed * 0.14) * 0.18;

        innerMesh.rotation.y = -elapsed * 0.16;
        innerMesh.rotation.z = elapsed * 0.11;

        ring1.rotation.z = elapsed * 0.07;
        ring2.rotation.y = -elapsed * 0.1;

        particles.rotation.y = elapsed * 0.03;

        satellites.forEach((sat) => {
          const angle = elapsed * sat.speed + sat.offset;
          sat.mesh.position.x = Math.cos(angle) * sat.radius;
          sat.mesh.position.z = Math.sin(angle) * sat.radius * 0.72;
          sat.mesh.position.y = Math.sin(angle * 1.4) * sat.yAmp;
          sat.mesh.rotation.x = elapsed * 0.4 + sat.offset;
          sat.mesh.rotation.y = elapsed * 0.3;
        });
      }

      rootGroup.rotation.y = smoothPointer.x * 0.36;
      rootGroup.rotation.x = smoothPointer.y * 0.24;

      renderer?.render(scene, camera);

      if (!prefersReduced) {
        animFrame = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animFrame);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      outerGeo.dispose();
      outerWire.dispose();
      innerGeo.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      cubeGeo.dispose();
      particleGeo.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25">
        <div className="h-72 w-72 rounded-full border border-stone-brand/40" />
        <div className="absolute h-52 w-52 rotate-45 border border-stone-brand/30" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
};
