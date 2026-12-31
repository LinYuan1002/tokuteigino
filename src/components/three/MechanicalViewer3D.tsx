'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Box,
  Cog,
  Cylinder,
  Grid3X3,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { useLanguage } from '@/components/LanguageProvider';

export type MechanicalPartId = 'gear' | 'shaft' | 'cnc-block';

export interface MechanicalViewer3DProps {
  initialPart?: MechanicalPartId;
  compact?: boolean;
  className?: string;
}

interface PartSpec {
  id: MechanicalPartId;
  shortLabelVi: string;
  shortLabelId: string;
  titleVi: string;
  titleId: string;
  titleJa: string;
  materialVi: string;
  materialId: string;
  roughnessVi: string;
  roughnessId: string;
  toleranceVi: string;
  toleranceId: string;
  processVi: string;
  processId: string;
}

const PART_SPECS: Record<MechanicalPartId, PartSpec> = {
  gear: {
    id: 'gear',
    shortLabelVi: 'Bánh răng',
    shortLabelId: 'Roda gigi',
    titleVi: 'Bánh răng trụ răng thẳng ăn khớp',
    titleId: 'Roda gigi lurus berpasangan (Spur Gear)',
    titleJa: '平歯車（モジュール m=2, Z=20 / Z=12）',
    materialVi: 'SCM415 / S45C (Thép hợp kim tôi cứng)',
    materialId: 'SCM415 / S45C (Baja paduan dikeraskan)',
    roughnessVi: 'Ra 1.6 (Mặt răng) / Ra 0.8 (Lỗ trục)',
    roughnessId: 'Ra 1.6 (Sisi gigi) / Ra 0.8 (Lubang poros)',
    toleranceVi: 'Lỗ trục Ø20 H7 · Rãnh then JS9',
    toleranceId: 'Lubang Ø20 H7 · Alur pasak JS9',
    processVi: 'Phay lăn răng (ホブ盤) & Mài răng',
    processId: 'Hobbing roda gigi (ホブ盤) & Gerinda gigi',
  },
  shaft: {
    id: 'shaft',
    shortLabelVi: 'Trục bậc',
    shortLabelId: 'Poros CNC',
    titleVi: 'Trục bậc tiện CNC có mặt bích & rãnh then',
    titleId: 'Poros bertingkat bubut CNC dengan flensa & pasak',
    titleJa: '段付き軸（NC旋盤加工・キー溝付）',
    materialVi: 'S45C / SUS304 (Thép cacbon / Inox)',
    materialId: 'S45C / SUS304 (Baja karbon / Stainless)',
    roughnessVi: 'Ra 0.8 (Cổ ổ bi) / Ra 3.2 (Mặt vai)',
    roughnessId: 'Ra 0.8 (Dudukan bearing) / Ra 3.2 (Bahu poros)',
    toleranceVi: 'Cổ trục Ø25 g6 · Vát mép C2',
    toleranceId: 'Poros Ø25 g6 · Chamfer C2',
    processVi: 'Tiện CNC (NC旋盤) & Phay rãnh then',
    processId: 'Bubut CNC (NC旋盤) & Frais alur pasak',
  },
  'cnc-block': {
    id: 'cnc-block',
    shortLabelVi: 'Khối CNC',
    shortLabelId: 'Blok CNC',
    titleVi: 'Khối gá phay CNC hốc túi & lỗ bậc',
    titleId: 'Blok frais CNC dengan kantong & lubang bertingkat',
    titleJa: 'フライス加工品（ポケット・座ぐり穴）',
    materialVi: 'A5052 / A6061 (Hợp kim nhôm CNC)',
    materialId: 'A5052 / A6061 (Paduan aluminium CNC)',
    roughnessVi: 'Ra 1.6 (Mặt đáy hốc) / Ra 0.8 (Lỗ chuẩn)',
    roughnessId: 'Ra 1.6 (Dasar kantong) / Ra 0.8 (Lubang presisi)',
    toleranceVi: 'Lỗ định vị Ø24 H7 · Độ phẳng 0.02',
    toleranceId: 'Lubang posisi Ø24 H7 · Kerataan 0.02',
    processVi: 'Trung tâm gia công đứng (マシニングセンタ)',
    processId: 'Machining Center CNC (マシニングセンタ)',
  },
};

const PART_TABS: { id: MechanicalPartId; icon: typeof Cog }[] = [
  { id: 'gear', icon: Cog },
  { id: 'shaft', icon: Cylinder },
  { id: 'cnc-block', icon: Box },
];

/** Create an extruded spur gear shape with involute-like trapezoidal teeth, central bore + keyway, and optional lightening holes. */
function createSpurGearMesh(
  teeth: number,
  moduleSize: number,
  thickness: number,
  boreRadius: number,
  material: THREE.Material,
  withLighteningHoles: boolean
): THREE.Group {
  const group = new THREE.Group();
  const pitchR = (teeth * moduleSize) / 2;
  const outerR = pitchR + moduleSize * 0.95;
  const rootR = Math.max(boreRadius + 0.18, pitchR - moduleSize * 1.15);

  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.30;
    const a3 = a0 + step * 0.56;
    const a4 = a0 + step * 0.68;

    const p0x = Math.cos(a0) * rootR;
    const p0y = Math.sin(a0) * rootR;
    if (i === 0) {
      shape.moveTo(p0x, p0y);
    } else {
      shape.lineTo(p0x, p0y);
    }
    shape.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
    shape.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
  }
  shape.closePath();

  // Central bore with keyway notch
  const bore = new THREE.Path();
  const kwHalfW = boreRadius * 0.28;
  const kwDepth = boreRadius * 0.32;
  const kwAngle = Math.asin(Math.min(0.95, kwHalfW / boreRadius));
  const startAngle = Math.PI / 2 + kwAngle;
  const endAngle = Math.PI * 2 + Math.PI / 2 - kwAngle;

  bore.absarc(0, 0, boreRadius, startAngle, endAngle, false);
  bore.lineTo(kwHalfW, boreRadius + kwDepth);
  bore.lineTo(-kwHalfW, boreRadius + kwDepth);
  bore.closePath();
  shape.holes.push(bore);

  // Weight-reduction lightening holes for larger gear
  if (withLighteningHoles) {
    const holeRingR = (rootR + boreRadius * 1.65) / 2;
    const holeR = Math.min(0.22, (rootR - boreRadius * 1.65) * 0.28);
    if (holeR > 0.08) {
      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const hole = new THREE.Path();
        hole.absarc(
          Math.cos(ang) * holeRingR,
          Math.sin(ang) * holeRingR,
          holeR,
          0,
          Math.PI * 2,
          true
        );
        shape.holes.push(hole);
      }
    }
  }

  const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 16,
  });
  extrudeGeo.center();

  const gearBody = new THREE.Mesh(extrudeGeo, material);
  gearBody.castShadow = true;
  gearBody.receiveShadow = true;
  group.add(gearBody);

  // Raised hub boss around the bore
  const hubOuterR = boreRadius * 1.55;
  const hubShape = new THREE.Shape();
  hubShape.absarc(0, 0, hubOuterR, 0, Math.PI * 2, false);
  const hubHole = new THREE.Path();
  hubHole.absarc(0, 0, boreRadius, 0, Math.PI * 2, true);
  hubShape.holes.push(hubHole);

  const hubGeo = new THREE.ExtrudeGeometry(hubShape, {
    depth: thickness + 0.22,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 24,
  });
  hubGeo.center();
  const hubMesh = new THREE.Mesh(hubGeo, material);
  hubMesh.castShadow = true;
  hubMesh.receiveShadow = true;
  group.add(hubMesh);

  return group;
}

/** Build the meshing Spur Gear + Pinion assembly */
function buildGearAssembly(): {
  root: THREE.Group;
  animate: (dt: number) => void;
} {
  const root = new THREE.Group();

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xb8c7d9,
    metalness: 0.85,
    roughness: 0.24,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd9a441,
    metalness: 0.82,
    roughness: 0.26,
  });

  const m = 0.145;
  const z1 = 20;
  const z2 = 12;
  const r1 = (z1 * m) / 2;
  const r2 = (z2 * m) / 2;

  const mainGear = createSpurGearMesh(z1, m, 0.42, 0.34, steelMat, true);
  mainGear.position.set(-0.72, 0.15, 0);

  const pinionGear = createSpurGearMesh(z2, m, 0.42, 0.24, brassMat, false);
  pinionGear.position.set(-0.72 + r1 + r2 + 0.02, 0.15, 0);
  // Align tooth gap with main gear tooth
  pinionGear.rotation.z = Math.PI / z2;

  root.add(mainGear);
  root.add(pinionGear);

  // Subtle tilt so it looks great immediately
  root.rotation.x = -0.18;

  return {
    root,
    animate: (dt: number) => {
      const speed = 0.55;
      mainGear.rotation.z += speed * dt;
      pinionGear.rotation.z -= speed * (z1 / z2) * dt;
    },
  };
}

/** Build a CNC-turned Stepped Shaft with flange, bolt holes, undercut groove, and keyway */
function buildShaftAssembly(): {
  root: THREE.Group;
  animate: (dt: number) => void;
} {
  const root = new THREE.Group();

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.88,
    roughness: 0.2,
  });
  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.75,
    roughness: 0.38,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd9a441,
    metalness: 0.84,
    roughness: 0.24,
  });

  // Axisymmetric lathe profile (x = radius, y = axial length)
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -2.3),
    new THREE.Vector2(0.32, -2.3),
    new THREE.Vector2(0.42, -2.2), // C2 chamfer
    new THREE.Vector2(0.42, -1.35), // Ø25 g6 journal
    new THREE.Vector2(0.36, -1.35), // undercut groove (逃げ溝)
    new THREE.Vector2(0.36, -1.25),
    new THREE.Vector2(0.62, -1.25), // bearing shoulder
    new THREE.Vector2(0.62, -0.35),
    new THREE.Vector2(0.84, -0.35), // center step
    new THREE.Vector2(0.84, 0.35),
    new THREE.Vector2(1.22, 0.35), // mounting flange
    new THREE.Vector2(1.26, 0.4),
    new THREE.Vector2(1.26, 0.68),
    new THREE.Vector2(1.22, 0.73),
    new THREE.Vector2(0.72, 0.73), // right step
    new THREE.Vector2(0.72, 1.45),
    new THREE.Vector2(0.48, 1.45), // right journal
    new THREE.Vector2(0.48, 2.2),
    new THREE.Vector2(0.38, 2.3), // C2 chamfer
    new THREE.Vector2(0.0, 2.3),
  ];

  const latheGeo = new THREE.LatheGeometry(pts, 48);
  const shaftMesh = new THREE.Mesh(latheGeo, steelMat);
  shaftMesh.rotation.z = -Math.PI / 2;
  shaftMesh.castShadow = true;
  shaftMesh.receiveShadow = true;
  root.add(shaftMesh);

  // Brass bearing spacer ring on center step
  const collarGeo = new THREE.CylinderGeometry(0.87, 0.87, 0.22, 40);
  const collar = new THREE.Mesh(collarGeo, brassMat);
  collar.rotation.z = -Math.PI / 2;
  collar.position.x = -0.05;
  root.add(collar);

  // Feather key (平行キー) sitting in keyway on left journal
  const keySlotGeo = new THREE.BoxGeometry(0.68, 0.14, 0.16);
  const keySlot = new THREE.Mesh(keySlotGeo, darkSteelMat);
  keySlot.position.set(-1.78, 0.41, 0);
  root.add(keySlot);

  const keyGeo = new THREE.BoxGeometry(0.62, 0.12, 0.12);
  const keyMesh = new THREE.Mesh(keyGeo, brassMat);
  keyMesh.position.set(-1.78, 0.46, 0);
  root.add(keyMesh);

  // 6 flange mounting bolts around the flange
  const boltGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.44, 16);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6;
    const bolt = new THREE.Mesh(boltGeo, darkSteelMat);
    bolt.rotation.z = -Math.PI / 2;
    bolt.position.set(0.54, Math.cos(ang) * 1.0, Math.sin(ang) * 1.0);
    root.add(bolt);
  }

  root.position.y = 0.1;

  return {
    root,
    animate: (dt: number) => {
      root.rotation.x += 0.45 * dt;
    },
  };
}

/** Build a CNC Milled Aluminum Block with pocket, counterbore holes, and precision H7 boss */
function buildCncBlockAssembly(): {
  root: THREE.Group;
  animate: (dt: number) => void;
} {
  const root = new THREE.Group();

  const aluMat = new THREE.MeshStandardMaterial({
    color: 0xdbe4ef,
    metalness: 0.78,
    roughness: 0.28,
  });
  const pocketFloorMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.82,
    roughness: 0.32,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd9a441,
    metalness: 0.85,
    roughness: 0.22,
  });
  const darkHoleMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.5,
    roughness: 0.55,
  });

  // Base solid plate (lower half of block)
  const baseShape = new THREE.Shape();
  const w = 3.1;
  const d = 2.2;
  const r = 0.22;
  baseShape.moveTo(-w / 2 + r, -d / 2);
  baseShape.lineTo(w / 2 - r, -d / 2);
  baseShape.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r);
  baseShape.lineTo(w / 2, d / 2 - r);
  baseShape.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2);
  baseShape.lineTo(-w / 2 + r, d / 2);
  baseShape.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r);
  baseShape.lineTo(-w / 2, -d / 2 + r);
  baseShape.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2);

  const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
    depth: 0.45,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  baseGeo.rotateX(-Math.PI / 2);
  const baseMesh = new THREE.Mesh(baseGeo, pocketFloorMat);
  baseMesh.position.y = -0.35;
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  root.add(baseMesh);

  // Upper perimeter wall with milled rectangular pocket cutout
  const wallShape = baseShape.clone();
  const pocket = new THREE.Path();
  const pw = 2.15;
  const pd = 1.32;
  const pr = 0.16;
  pocket.moveTo(-pw / 2 + pr, -pd / 2);
  pocket.lineTo(pw / 2 - pr, -pd / 2);
  pocket.quadraticCurveTo(pw / 2, -pd / 2, pw / 2, -pd / 2 + pr);
  pocket.lineTo(pw / 2, pd / 2 - pr);
  pocket.quadraticCurveTo(pw / 2, pd / 2, pw / 2 - pr, pd / 2);
  pocket.lineTo(-pw / 2 + pr, pd / 2);
  pocket.quadraticCurveTo(-pw / 2, pd / 2, -pw / 2, pd / 2 - pr);
  pocket.lineTo(-pw / 2, -pd / 2 + pr);
  pocket.quadraticCurveTo(-pw / 2, -pd / 2, -pw / 2 + pr, -pd / 2);
  wallShape.holes.push(pocket);

  const wallGeo = new THREE.ExtrudeGeometry(wallShape, {
    depth: 0.42,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  wallGeo.rotateX(-Math.PI / 2);
  const wallMesh = new THREE.Mesh(wallGeo, aluMat);
  wallMesh.position.y = 0.1;
  wallMesh.castShadow = true;
  wallMesh.receiveShadow = true;
  root.add(wallMesh);

  // Precision central Ø24 H7 cylindrical boss inside pocket
  const bossShape = new THREE.Shape();
  bossShape.absarc(0, 0, 0.46, 0, Math.PI * 2, false);
  const bossBore = new THREE.Path();
  bossBore.absarc(0, 0, 0.25, 0, Math.PI * 2, true);
  bossShape.holes.push(bossBore);

  const bossGeo = new THREE.ExtrudeGeometry(bossShape, {
    depth: 0.56,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 2,
    curveSegments: 32,
  });
  bossGeo.rotateX(-Math.PI / 2);
  const bossMesh = new THREE.Mesh(bossGeo, aluMat);
  bossMesh.position.y = 0.08;
  root.add(bossMesh);

  // Dark inner bore illusion
  const innerBoreGeo = new THREE.CylinderGeometry(0.245, 0.245, 0.56, 24);
  const innerBore = new THREE.Mesh(innerBoreGeo, darkHoleMat);
  innerBore.position.y = 0.36;
  root.add(innerBore);

  // 4 Corner counterbored mounting holes
  const holePositions: [number, number][] = [
    [-1.28, -0.85],
    [1.28, -0.85],
    [-1.28, 0.85],
    [1.28, 0.85],
  ];
  const cboreRingGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.06, 20);
  const holeCoreGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.12, 20);
  for (const [hx, hz] of holePositions) {
    const ring = new THREE.Mesh(cboreRingGeo, pocketFloorMat);
    ring.position.set(hx, 0.53, hz);
    root.add(ring);

    const core = new THREE.Mesh(holeCoreGeo, darkHoleMat);
    core.position.set(hx, 0.52, hz);
    root.add(core);
  }

  // 2 Precision brass locating dowel pins inside the pocket
  const pinGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.36, 20);
  for (const px of [-0.76, 0.76]) {
    const pin = new THREE.Mesh(pinGeo, brassMat);
    pin.position.set(px, 0.28, 0);
    root.add(pin);
  }

  return {
    root,
    animate: (dt: number) => {
      root.rotation.y += 0.32 * dt;
    },
  };
}

/** Add CAD edge lines to every mesh inside a group and return cleanup/wireframe helpers */
function attachCadEdges(group: THREE.Group, edgeColor: number): {
  edgeLines: THREE.LineSegments[];
  meshes: { mesh: THREE.Mesh; originalMaterial: THREE.Material }[];
} {
  const edgeLines: THREE.LineSegments[] = [];
  const meshes: { mesh: THREE.Mesh; originalMaterial: THREE.Material }[] = [];

  const lineMat = new THREE.LineBasicMaterial({
    color: edgeColor,
    transparent: true,
    opacity: 0.22,
  });

  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      meshes.push({
        mesh: obj,
        originalMaterial: obj.material as THREE.Material,
      });
      const edgesGeo = new THREE.EdgesGeometry(obj.geometry, 26);
      const line = new THREE.LineSegments(edgesGeo, lineMat);
      obj.add(line);
      edgeLines.push(line);
    }
  });

  return { edgeLines, meshes };
}

function disposeGroup(group: THREE.Group) {
  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
      obj.geometry.dispose();
      const mat = obj.material;
      if (Array.isArray(mat)) {
        mat.forEach((m) => m.dispose());
      } else if (mat) {
        mat.dispose();
      }
    }
  });
}

export function MechanicalViewer3D({
  initialPart = 'gear',
  compact = false,
  className = '',
}: MechanicalViewer3DProps) {
  const { theme } = useTheme();
  const { lang } = useLanguage();
  const isId = lang === 'id';
  const [activePart, setActivePart] = useState<MechanicalPartId>(initialPart);
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [webglError, setWebglError] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const resetCameraRef = useRef<(() => void) | null>(null);
  const autoRotateRef = useRef(autoRotate);
  const wireframeRef = useRef(wireframe);
  const themeRef = useRef(theme);

  // Scene refs for reactive updates without recreating the WebGL context
  const sceneObjectsRef = useRef<{
    scene: THREE.Scene;
    grid: THREE.GridHelper;
    edgeLines: THREE.LineSegments[];
    meshes: { mesh: THREE.Mesh; originalMaterial: THREE.Material }[];
    wireMat: THREE.MeshBasicMaterial;
  } | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    wireframeRef.current = wireframe;
    const objs = sceneObjectsRef.current;
    if (!objs) return;

    const isDark = themeRef.current === 'dark';
    const edgeColor = isDark ? 0x60a5fa : 0x1d4ed8;

    objs.meshes.forEach(({ mesh, originalMaterial }) => {
      mesh.material = wireframe ? objs.wireMat : originalMaterial;
    });
    objs.edgeLines.forEach((line) => {
      const m = line.material as THREE.LineBasicMaterial;
      m.color.setHex(edgeColor);
      m.opacity = wireframe ? 0.92 : isDark ? 0.28 : 0.16;
    });
  }, [wireframe]);

  useEffect(() => {
    themeRef.current = theme;
    const objs = sceneObjectsRef.current;
    if (!objs) return;

    const isDark = theme === 'dark';
    objs.scene.background = new THREE.Color(isDark ? 0x0b1220 : 0xf1f5f9);
    const edgeColor = isDark ? 0x60a5fa : 0x1d4ed8;
    objs.edgeLines.forEach((line) => {
      const m = line.material as THREE.LineBasicMaterial;
      m.color.setHex(edgeColor);
      m.opacity = wireframeRef.current ? 0.92 : isDark ? 0.28 : 0.16;
    });
  }, [theme]);

  // Build & manage Three.js scene whenever activePart changes
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    setWebglError(false);
    const isDark = themeRef.current === 'dark';

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isDark ? 0x0b1220 : 0xf1f5f9);

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 260);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    const defaultPos =
      activePart === 'shaft'
        ? new THREE.Vector3(3.4, 2.2, 4.4)
        : activePart === 'cnc-block'
          ? new THREE.Vector3(3.3, 2.7, 3.6)
          : new THREE.Vector3(2.4, 1.8, 4.6);
    camera.position.copy(defaultPos);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.4;
    controls.maxDistance = 10;
    controls.target.set(0, 0.1, 0);
    controls.update();

    resetCameraRef.current = () => {
      camera.position.copy(defaultPos);
      controls.target.set(0, 0.1, 0);
      controls.update();
    };

    // Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x334155, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.35);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xfbbf24, 0.65, 16);
    fillLight.position.set(-3, -2, 4);
    scene.add(fillLight);

    // Subtle CAD Ground Grid
    const grid = new THREE.GridHelper(
      12,
      24,
      isDark ? 0x1d4ed8 : 0x94a3b8,
      isDark ? 0x172554 : 0xdbeafe
    );
    grid.position.y = -1.65;
    scene.add(grid);

    // Build selected mechanical assembly
    const assembly =
      activePart === 'gear'
        ? buildGearAssembly()
        : activePart === 'shaft'
          ? buildShaftAssembly()
          : buildCncBlockAssembly();

    const edgeColor = isDark ? 0x60a5fa : 0x1d4ed8;
    const { edgeLines, meshes } = attachCadEdges(assembly.root, edgeColor);

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x1d4ed8,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
    });

    // Apply current wireframe state immediately
    if (wireframeRef.current) {
      meshes.forEach(({ mesh }) => {
        mesh.material = wireMat;
      });
      edgeLines.forEach((line) => {
        const m = line.material as THREE.LineBasicMaterial;
        m.opacity = 0.92;
      });
    }

    scene.add(assembly.root);

    sceneObjectsRef.current = {
      scene,
      grid,
      edgeLines,
      meshes,
      wireMat,
    };

    // ResizeObserver for crisp responsive canvas
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 200);
        const h = Math.max(entry.contentRect.height, 200);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Animation loop
    let animId = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      animId = window.requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      if (autoRotateRef.current) {
        assembly.animate(dt);
        if (activePart === 'gear') {
          assembly.root.rotation.y += 0.14 * dt;
        }
      }
      controls.update();
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      window.cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      controls.dispose();
      wireMat.dispose();
      disposeGroup(assembly.root);
      grid.geometry.dispose();
      if (Array.isArray(grid.material)) {
        grid.material.forEach((m) => m.dispose());
      } else {
        grid.material.dispose();
      }
      renderer.dispose();
      sceneObjectsRef.current = null;
      resetCameraRef.current = null;
    };
  }, [activePart]);

  const spec = PART_SPECS[activePart];

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-glass-light transition-colors dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:shadow-glass-dark ${className}`}
    >
      {/* 3D Canvas Stage */}
      <div
        className={`relative w-full overflow-hidden ${
          compact ? 'h-[320px] sm:h-[360px]' : 'h-[420px] sm:h-[480px]'
        }`}
      >
        {webglError ? (
          <div className="cad-grid flex h-full flex-col items-center justify-center p-6 text-center">
            <Cog className="h-10 w-10 text-[#1d4ed8] dark:text-blue-400" />
            <p className="mt-3 text-sm font-bold text-slate-900 dark:text-slate-100">
              {isId ? 'Browser tidak mendukung WebGL 3D' : 'Trình duyệt không hỗ trợ WebGL 3D'}
            </p>
            <p className="mt-1 max-w-sm text-xs text-slate-600 dark:text-slate-400">
              {isId
                ? 'Aktifkan akselerasi perangkat keras atau buka dengan Chrome / Edge / Safari untuk melihat model 3D.'
                : 'Hãy bật tăng tốc phần cứng (Hardware Acceleration) hoặc mở bằng Chrome / Edge / Safari để tương tác mô hình cơ khí 3D.'}
            </p>
          </div>
        ) : (
          <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
        )}

        {/* Top-Left HUD: Part Selector Pills */}
        <div className="pointer-events-auto absolute left-3 top-3 flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/85 p-1 shadow-sm backdrop-blur-md dark:border-[#1e2f4d] dark:bg-[#0b1220]/80">
          {PART_TABS.map(({ id, icon: Icon }) => {
            const active = activePart === id;
            const partSpec = PART_SPECS[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActivePart(id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[#1d4ed8] text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#17233a]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{isId ? partSpec.shortLabelId : partSpec.shortLabelVi}</span>
              </button>
            );
          })}
        </div>

        {/* Top-Right HUD: CAD Wireframe, Auto-Rotate, Reset */}
        <div className="pointer-events-auto absolute right-3 top-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setWireframe((w) => !w)}
            title={isId ? 'Mode gambar CAD Wireframe' : 'Chế độ bản vẽ CAD Wireframe'}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold backdrop-blur-md transition ${
              wireframe
                ? 'border-blue-500 bg-[#1d4ed8] text-white shadow-sm'
                : 'border-slate-200/80 bg-white/85 text-slate-700 hover:bg-white dark:border-[#1e2f4d] dark:bg-[#0b1220]/80 dark:text-slate-200 dark:hover:bg-[#17233a]'
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">CAD Wireframe</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((r) => !r)}
            title={
              autoRotate
                ? isId
                  ? 'Jeda putar otomatis'
                  : 'Tạm dừng tự xoay'
                : isId
                  ? 'Aktifkan putar otomatis'
                  : 'Bật tự xoay'
            }
            className="inline-flex items-center justify-center rounded-lg border border-slate-200/80 bg-white/85 p-1.5 text-slate-700 backdrop-blur-md transition hover:bg-white dark:border-[#1e2f4d] dark:bg-[#0b1220]/80 dark:text-slate-200 dark:hover:bg-[#17233a]"
            aria-label={autoRotate ? 'Pause auto-rotate' : 'Start auto-rotate'}
          >
            {autoRotate ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => resetCameraRef.current?.()}
            title={isId ? 'Reset sudut kamera' : 'Đặt lại góc nhìn'}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200/80 bg-white/85 p-1.5 text-slate-700 backdrop-blur-md transition hover:bg-white dark:border-[#1e2f4d] dark:bg-[#0b1220]/80 dark:text-slate-200 dark:hover:bg-[#17233a]"
            aria-label={isId ? 'Reset sudut kamera' : 'Đặt lại góc nhìn'}
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        {/* Bottom HUD Overlay */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-end justify-between gap-2">
          <div className="rounded-lg border border-slate-200/70 bg-white/85 px-3 py-1.5 backdrop-blur-md dark:border-[#1e2f4d] dark:bg-[#0b1220]/80">
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
              {isId ? spec.titleId : spec.titleVi}
            </p>
            <p className="font-jp text-[11px] text-slate-500 dark:text-slate-400">{spec.titleJa}</p>
          </div>
          <span className="rounded-lg border border-slate-200/70 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-slate-500 backdrop-blur-md dark:border-[#1e2f4d] dark:bg-[#0b1220]/75 dark:text-slate-400">
            {isId ? 'Seret untuk putar 360° · Gulir untuk zoom' : 'Kéo để xoay 360° · Cuộn để zoom'}
          </span>
        </div>
      </div>

      {/* Full JIS Technical Spec Strip (non-compact mode) */}
      {!compact && (
        <div className="grid gap-3 border-t border-slate-200 bg-slate-50/80 p-4 dark:border-[#1e2f4d] dark:bg-[#0b1220]/70 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-[#1e2f4d] dark:bg-[#111b2e]">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isId ? 'Material' : 'Vật liệu'} <span className="font-jp">(材質)</span>
            </p>
            <p className="mt-1 text-xs font-bold text-slate-900 dark:text-slate-100">
              {isId ? spec.materialId : spec.materialVi}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-[#1e2f4d] dark:bg-[#111b2e]">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isId ? 'Kekasaran' : 'Độ nhám'} <span className="font-jp">(表面粗さ)</span>
            </p>
            <p className="mt-1 text-xs font-bold text-[#1d4ed8] dark:text-blue-400">
              {isId ? spec.roughnessId : spec.roughnessVi}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-[#1e2f4d] dark:bg-[#111b2e]">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isId ? 'Toleransi JIS' : 'Dung sai JIS'} <span className="font-jp">(公差)</span>
            </p>
            <p className="mt-1 text-xs font-bold text-amber-700 dark:text-amber-400">
              {isId ? spec.toleranceId : spec.toleranceVi}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-[#1e2f4d] dark:bg-[#111b2e]">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isId ? 'Pemesinan' : 'Gia công'} <span className="font-jp">(加工法)</span>
            </p>
            <p className="mt-1 text-xs font-bold text-slate-900 dark:text-slate-100">
              {isId ? spec.processId : spec.processVi}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default MechanicalViewer3D;
