import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroLiquidChromeCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function createStudioEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#161616');
  const panelGeo = new THREE.PlaneGeometry(1, 1);

  const strips: {
    pos: [number, number, number];
    rot: [number, number, number];
    scale: [number, number, number];
    color: string;
  }[] = [
    { pos: [0, 9, 0], rot: [Math.PI / 2, 0, 0], scale: [18, 4, 1], color: '#F2F1EE' },
    { pos: [-11, 2, 3], rot: [0, Math.PI / 2.2, 0], scale: [12, 16, 1], color: '#DBDAD7' },
    { pos: [11, 3, 2], rot: [0, -Math.PI / 2.2, 0], scale: [10, 14, 1], color: '#C9C8C4' },
    { pos: [-3, 1, -12], rot: [0, 0.2, 0], scale: [16, 6, 1], color: '#A3A29E' },
    { pos: [6, 7, 8], rot: [0.4, -0.7, 0], scale: [10, 1.4, 1], color: '#FFFFFF' },
    { pos: [2, -9, 2], rot: [-Math.PI / 2, 0, 0], scale: [14, 6, 1], color: '#575652' },
  ];

  strips.forEach((s) => {
    const mat = new THREE.MeshBasicMaterial({ color: s.color, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(...s.pos);
    mesh.rotation.set(...s.rot);
    mesh.scale.set(...s.scale);
    envScene.add(mesh);
  });

  const envRT = pmrem.fromScene(envScene, 0.035);
  panelGeo.dispose();
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh && obj.material instanceof THREE.Material) {
      obj.material.dispose();
    }
  });
  pmrem.dispose();
  return envRT.texture;
}

function buildSculptedRibbon(
  points: THREE.Vector3[],
  segments: number,
  baseWidth: number,
  twistTurns: number,
  thickness: number
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.5);
  const frames = curve.computeFrenetFrames(segments, false);
  const profilePts = 12;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];

    const envelope = Math.sin(t * Math.PI);
    const width = baseWidth * (0.28 + 0.85 * Math.pow(envelope, 0.65));
    const thick = thickness * (0.35 + 0.75 * envelope);
    const twist = t * Math.PI * 2 * twistTurns;
    const cosTw = Math.cos(twist);
    const sinTw = Math.sin(twist);

    const rotN = new THREE.Vector3().addScaledVector(N, cosTw).addScaledVector(B, sinTw);
    const rotB = new THREE.Vector3().addScaledVector(N, -sinTw).addScaledVector(B, cosTw);

    for (let j = 0; j <= profilePts; j++) {
      const v = j / profilePts;
      const angle = v * Math.PI * 2;
      const vertex = new THREE.Vector3()
        .copy(p)
        .addScaledVector(rotN, Math.cos(angle) * width)
        .addScaledVector(rotB, Math.sin(angle) * thick);

      positions.push(vertex.x, vertex.y, vertex.z);
      uvs.push(t, v);
    }
  }

  const row = profilePts + 1;
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < profilePts; j++) {
      const a = i * row + j;
      const b = (i + 1) * row + j;
      const c = (i + 1) * row + (j + 1);
      const d = i * row + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export const HeroLiquidChromeCanvas: React.FC<HeroLiquidChromeCanvasProps> = ({
  scrollProgressRef,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1100;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const envMap = createStudioEnvMap(renderer);
    const scene = new THREE.Scene();
    scene.environment = envMap;
    scene.fog = new THREE.FogExp2('#222222', 0.05);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    const baseCamZ = isMobile ? 10.6 : isTablet ? 9.4 : 8.4;
    camera.position.set(0, 0.15, baseCamZ);

    // Monochrome studio lighting
    scene.add(new THREE.AmbientLight('#DBDAD7', 0.35));

    const keyLight = new THREE.PointLight('#F2F1EE', 74, 34);
    keyLight.position.set(5.5, 3.8, 5);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight('#DBDAD7', 66, 34);
    fillLight.position.set(-5.8, -2.5, 4.5);
    scene.add(fillLight);

    const violetKicker = new THREE.PointLight('#A3A29E', 40, 28);
    violetKicker.position.set(0, 5, -4);
    scene.add(violetKicker);

    const rimLight = new THREE.DirectionalLight('#FFFFFF', 1.25);
    rimLight.position.set(1, 6, -6);
    scene.add(rimLight);

    // === BACKGROUND LAYER ===
    const bgGroup = new THREE.Group();
    scene.add(bgGroup);

    const grid = new THREE.GridHelper(34, 34, '#DBDAD7', '#333331');
    grid.position.y = -4.2;
    (Array.isArray(grid.material) ? grid.material : [grid.material]).forEach((m) => {
      m.transparent = true;
      m.opacity = 0.2;
    });
    bgGroup.add(grid);

    const distantGeo = new THREE.BoxGeometry(1, 1, 1);
    const distantMat = new THREE.MeshStandardMaterial({
      color: '#181817',
      metalness: 0.72,
      roughness: 0.38,
    });
    const distantCount = isMobile ? 3 : 6;
    for (let i = 0; i < distantCount; i++) {
      const m = new THREE.Mesh(distantGeo, distantMat);
      const side = i % 2 === 0 ? -1 : 1;
      m.position.set(side * (6.2 + i * 1.1), (Math.random() - 0.5) * 4, -8 - i * 1.8);
      m.scale.set(0.6 + Math.random() * 0.9, 4 + Math.random() * 5, 0.35);
      m.rotation.y = side * 0.4;
      bgGroup.add(m);
    }

    const bgPCount = isMobile ? 110 : 260;
    const bgPos = new Float32Array(bgPCount * 3);
    for (let i = 0; i < bgPCount; i++) {
      bgPos[i * 3] = (Math.random() - 0.5) * 26;
      bgPos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      bgPos[i * 3 + 2] = -2 - Math.random() * 16;
    }
    const bgPGeo = new THREE.BufferGeometry();
    bgPGeo.setAttribute('position', new THREE.BufferAttribute(bgPos, 3));
    const bgPMat = new THREE.PointsMaterial({
      color: '#DBDAD7',
      size: 0.042,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    bgGroup.add(new THREE.Points(bgPGeo, bgPMat));

    // === MIDDLE LAYER — LIQUID CHROME ARCHITECTURE ===
    const midGroup = new THREE.Group();
    scene.add(midGroup);

    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: '#DBDAD7',
      metalness: 1.0,
      roughness: 0.09,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 1.0,
      envMapIntensity: 1.75,
    });

    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: '#2D2D2B',
      metalness: 0.94,
      roughness: 0.24,
      clearcoat: 0.65,
      envMapIntensity: 1.35,
    });

    const segs = isMobile ? 68 : 118;

    const ribbon1Geo = buildSculptedRibbon(
      [
        new THREE.Vector3(-4.4, -2.0, -1.2),
        new THREE.Vector3(-2.1, 1.35, 0.8),
        new THREE.Vector3(0.4, -0.55, 1.45),
        new THREE.Vector3(2.45, 1.85, 0.2),
        new THREE.Vector3(4.6, 0.1, -1.4),
      ],
      segs,
      0.72,
      1.15,
      0.16
    );
    const ribbon1 = new THREE.Mesh(ribbon1Geo, chromeMat);
    midGroup.add(ribbon1);

    const ribbon2Geo = buildSculptedRibbon(
      [
        new THREE.Vector3(-3.8, 1.9, -1.8),
        new THREE.Vector3(-1.3, -1.2, 0.35),
        new THREE.Vector3(1.15, 0.9, -0.65),
        new THREE.Vector3(3.1, -1.6, 0.95),
        new THREE.Vector3(5.0, 0.95, -0.9),
      ],
      segs,
      0.56,
      -0.95,
      0.14
    );
    const ribbon2 = new THREE.Mesh(ribbon2Geo, titaniumMat);
    midGroup.add(ribbon2);

    const ribbon3Geo = buildSculptedRibbon(
      [
        new THREE.Vector3(-1.6, -2.7, -0.6),
        new THREE.Vector3(-0.3, 0.2, 2.0),
        new THREE.Vector3(1.6, 2.45, -0.4),
        new THREE.Vector3(3.6, -0.4, -1.6),
      ],
      Math.floor(segs * 0.75),
      0.26,
      1.6,
      0.08
    );
    const ribbon3 = new THREE.Mesh(ribbon3Geo, chromeMat);
    midGroup.add(ribbon3);

    // Translucent smoked glass architectural fins
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#DBDAD7',
      metalness: 0.15,
      roughness: 0.1,
      transparent: true,
      opacity: 0.08,
      clearcoat: 1.0,
      side: THREE.DoubleSide,
    });
    const edgeCyanMat = new THREE.LineBasicMaterial({
      color: '#DBDAD7',
      transparent: true,
      opacity: 0.5,
    });
    const edgeIndigoMat = new THREE.LineBasicMaterial({
      color: '#A3A29E',
      transparent: true,
      opacity: 0.36,
    });

    const panelSpecs: {
      size: [number, number, number];
      pos: [number, number, number];
      rot: [number, number, number];
      cyan: boolean;
    }[] = [
      { size: [1.9, 3.6, 0.06], pos: [-2.85, 0.4, -1.2], rot: [0.1, 0.42, -0.14], cyan: true },
      { size: [2.2, 2.9, 0.06], pos: [2.95, -0.35, -0.9], rot: [-0.08, -0.5, 0.12], cyan: false },
      { size: [1.3, 2.8, 0.05], pos: [0.95, 1.55, -2.1], rot: [0.18, 0.25, 0.22], cyan: true },
      { size: [1.6, 2.2, 0.05], pos: [-0.85, -1.7, -1.6], rot: [-0.2, -0.3, -0.1], cyan: false },
    ];

    const glassPanels: {
      group: THREE.Group;
      basePos: THREE.Vector3;
      baseRot: THREE.Euler;
      pushDir: THREE.Vector3;
    }[] = [];

    panelSpecs.forEach((spec, idx) => {
      if (isMobile && idx > 1) return;
      const g = new THREE.Group();
      const box = new THREE.BoxGeometry(...spec.size);
      const mesh = new THREE.Mesh(box, glassMat);
      const wire = new THREE.LineSegments(
        new THREE.EdgesGeometry(box),
        spec.cyan ? edgeCyanMat : edgeIndigoMat
      );
      g.add(mesh, wire);
      g.position.set(...spec.pos);
      g.rotation.set(...spec.rot);
      midGroup.add(g);
      glassPanels.push({
        group: g,
        basePos: new THREE.Vector3(...spec.pos),
        baseRot: new THREE.Euler(...spec.rot),
        pushDir: new THREE.Vector3(...spec.pos).normalize(),
      });
    });

    // Partial illuminated orbital arcs
    const arc1Geo = new THREE.TorusGeometry(3.85, 0.012, 8, 96, Math.PI * 1.15);
    const arc1 = new THREE.Mesh(
      arc1Geo,
      new THREE.MeshBasicMaterial({ color: '#DBDAD7', transparent: true, opacity: 0.5 })
    );
    arc1.rotation.set(Math.PI * 0.42, 0.25, 0.5);
    midGroup.add(arc1);

    const arc2Geo = new THREE.TorusGeometry(3.15, 0.01, 8, 84, Math.PI * 0.9);
    const arc2 = new THREE.Mesh(
      arc2Geo,
      new THREE.MeshBasicMaterial({ color: '#A3A29E', transparent: true, opacity: 0.42 })
    );
    arc2.rotation.set(-Math.PI * 0.32, -0.45, -1.2);
    midGroup.add(arc2);

    // Floating crystalline prism shards
    const shardGeo = new THREE.OctahedronGeometry(0.19, 0);
    shardGeo.scale(0.65, 1.95, 0.65);
    const shardCount = isMobile ? 6 : 14;
    const shards: {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      phase: number;
      speed: number;
      pushDir: THREE.Vector3;
    }[] = [];

    for (let i = 0; i < shardCount; i++) {
      const m = new THREE.Mesh(shardGeo, i % 2 === 0 ? chromeMat : titaniumMat);
      const angle = (i / shardCount) * Math.PI * 2;
      const radius = 2.6 + (i % 3) * 0.95;
      const basePos = new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(i * 1.7) * 2.1,
        Math.sin(angle) * radius * 0.65
      );
      m.position.copy(basePos);
      m.scale.setScalar(0.55 + (i % 4) * 0.28);
      m.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      midGroup.add(m);
      shards.push({
        mesh: m,
        basePos,
        phase: i * 0.9,
        speed: 0.5 + (i % 3) * 0.22,
        pushDir: basePos.clone().normalize(),
      });
    }

    // === FOREGROUND LAYER ===
    const fgGroup = new THREE.Group();
    scene.add(fgGroup);

    const fgCount = isMobile ? 40 : 120;
    const fgPos = new Float32Array(fgCount * 3);
    const fgCol = new Float32Array(fgCount * 3);
    const cCyan = new THREE.Color('#F2F1EE');
    const cIndigo = new THREE.Color('#DBDAD7');
    const cWhite = new THREE.Color('#A3A29E');

    for (let i = 0; i < fgCount; i++) {
      fgPos[i * 3] = (Math.random() - 0.5) * 14;
      fgPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      fgPos[i * 3 + 2] = 1.5 + Math.random() * 4.5;
      const pick = Math.random();
      const c = pick > 0.62 ? cCyan : pick > 0.28 ? cIndigo : cWhite;
      fgCol[i * 3] = c.r;
      fgCol[i * 3 + 1] = c.g;
      fgCol[i * 3 + 2] = c.b;
    }

    const fgPGeo = new THREE.BufferGeometry();
    fgPGeo.setAttribute('position', new THREE.BufferAttribute(fgPos, 3));
    fgPGeo.setAttribute('color', new THREE.BufferAttribute(fgCol, 3));
    const fgPMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const fgPoints = new THREE.Points(fgPGeo, fgPMat);
    fgGroup.add(fgPoints);

    const pointer = { x: 0, y: 0 };
    const smooth = { x: 0, y: 0 };
    const onPointerMove = (e: MouseEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let raf = 0;

    const tick = () => {
      const t = clock.getElapsedTime();
      const s = scrollProgressRef.current;

      smooth.x += (pointer.x - smooth.x) * 0.04;
      smooth.y += (pointer.y - smooth.y) * 0.04;

      keyLight.position.x = 5.5 + smooth.x * 2.8 + Math.sin(t * 0.35) * 1.2;
      keyLight.position.y = 3.8 - smooth.y * 2.0;
      keyLight.intensity = 78 + s * 42;

      fillLight.position.x = -5.8 + smooth.x * 2.2;
      fillLight.position.y = -2.5 + Math.cos(t * 0.28) * 1.1;

      if (!prefersReduced) {
        ribbon1.rotation.z = Math.sin(t * 0.22) * 0.08 + s * 0.55;
        ribbon1.rotation.y = Math.cos(t * 0.16) * 0.12 + s * 0.9;

        ribbon2.rotation.z = -Math.sin(t * 0.18) * 0.1 - s * 0.65;
        ribbon2.rotation.x = Math.sin(t * 0.15) * 0.08 + s * 0.45;

        ribbon3.rotation.y = t * 0.14 + s * 1.2;
        ribbon3.rotation.z = Math.cos(t * 0.24) * 0.1;

        arc1.rotation.z = 0.5 + t * 0.11 + s * 1.1;
        arc2.rotation.z = -1.2 - t * 0.15 - s * 0.9;

        shards.forEach((sh) => {
          sh.mesh.position.copy(sh.basePos).addScaledVector(sh.pushDir, s * 2.5);
          sh.mesh.position.y += Math.sin(t * sh.speed + sh.phase) * 0.22;
          sh.mesh.rotation.x = t * 0.45 + sh.phase;
          sh.mesh.rotation.y = t * 0.35 + sh.phase;
        });

        glassPanels.forEach((gp, idx) => {
          gp.group.position.copy(gp.basePos).addScaledVector(gp.pushDir, s * 2.1);
          gp.group.position.y += Math.sin(t * 0.35 + idx * 1.4) * 0.12;
          gp.group.rotation.y = gp.baseRot.y + s * (idx % 2 === 0 ? 0.55 : -0.55);
          gp.group.rotation.x = gp.baseRot.x + smooth.y * 0.08;
        });

        bgGroup.position.x = -smooth.x * 0.32;
        bgGroup.position.y = smooth.y * 0.2;

        fgGroup.position.x = -smooth.x * 0.72;
        fgGroup.position.y = smooth.y * 0.48;
        fgPoints.rotation.y = t * 0.025 + s * 0.3;
      }

      camera.position.x = smooth.x * 0.72;
      camera.position.y = 0.15 - smooth.y * 0.4 - s * 0.4;
      camera.position.z = baseCamZ - s * 3.0;
      camera.lookAt(0, -s * 0.25, 0);

      midGroup.rotation.y = smooth.x * 0.24 + s * 0.35;
      midGroup.rotation.x = smooth.y * 0.14;

      renderer?.render(scene, camera);
      if (!prefersReduced) raf = window.requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', onResize);
      ribbon1Geo.dispose();
      ribbon2Geo.dispose();
      ribbon3Geo.dispose();
      chromeMat.dispose();
      titaniumMat.dispose();
      glassMat.dispose();
      edgeCyanMat.dispose();
      edgeIndigoMat.dispose();
      arc1Geo.dispose();
      arc2Geo.dispose();
      shardGeo.dispose();
      distantGeo.dispose();
      distantMat.dispose();
      bgPGeo.dispose();
      bgPMat.dispose();
      fgPGeo.dispose();
      fgPMat.dispose();
      envMap.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_42%,rgba(219,218,215,0.22),rgba(163,162,158,0.08)_35%,#222222_75%)]"
      />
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
