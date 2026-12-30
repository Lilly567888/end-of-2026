import * as THREE from 'three';

/**
 * Procedural beveled 3D glyph builder for "2026 → 2027" with zero external
 * font JSON fetches. Each digit is constructed with architectural chamfered
 * strokes and smooth curves, rendered in optical liquid glass with champagne
 * gold metallic bevels and rim outlines.
 */

function createDigit2Shapes(): THREE.Shape[] {
  const s = new THREE.Shape();
  // Clean geometric luxury "2"
  s.moveTo(-0.56, 0.56);
  s.bezierCurveTo(-0.56, 0.96, -0.26, 1.15, 0.04, 1.15);
  s.bezierCurveTo(0.38, 1.15, 0.62, 0.92, 0.62, 0.58);
  s.bezierCurveTo(0.62, 0.25, 0.42, 0.02, 0.1, -0.28);
  s.lineTo(-0.2, -0.56);
  s.lineTo(0.62, -0.56);
  s.lineTo(0.62, -0.85);
  s.lineTo(-0.62, -0.85);
  s.lineTo(-0.62, -0.6);
  s.lineTo(-0.1, -0.1);
  s.bezierCurveTo(0.2, 0.18, 0.31, 0.35, 0.31, 0.56);
  s.bezierCurveTo(0.31, 0.76, 0.19, 0.87, 0.01, 0.87);
  s.bezierCurveTo(-0.18, 0.87, -0.28, 0.74, -0.28, 0.54);
  s.lineTo(-0.56, 0.56);
  return [s];
}

function createDigit0Shapes(): THREE.Shape[] {
  const outer = new THREE.Shape();
  outer.absellipse(0, 0.15, 0.61, 1.0, 0, Math.PI * 2, false, 0);

  const hole = new THREE.Path();
  hole.absellipse(0, 0.15, 0.31, 0.68, 0, Math.PI * 2, true, 0);
  outer.holes.push(hole);
  return [outer];
}

function createDigit6Shapes(): THREE.Shape[] {
  const outer = new THREE.Shape();
  // Smooth outer contour for "6"
  outer.moveTo(0.2, 1.15);
  outer.lineTo(0.45, 1.03);
  outer.bezierCurveTo(0.05, 0.76, -0.24, 0.44, -0.28, 0.12);
  outer.bezierCurveTo(-0.16, 0.22, -0.02, 0.27, 0.12, 0.27);
  outer.bezierCurveTo(0.44, 0.27, 0.64, 0.02, 0.64, -0.3);
  outer.bezierCurveTo(0.64, -0.64, 0.4, -0.88, 0.03, -0.88);
  outer.bezierCurveTo(-0.37, -0.88, -0.62, -0.58, -0.62, -0.06);
  outer.bezierCurveTo(-0.62, 0.54, -0.26, 0.96, 0.2, 1.15);

  const hole = new THREE.Path();
  hole.absellipse(0.03, -0.3, 0.31, 0.32, 0, Math.PI * 2, true, 0);
  outer.holes.push(hole);
  return [outer];
}

function createDigit7Shapes(): THREE.Shape[] {
  const s = new THREE.Shape();
  s.moveTo(-0.58, 1.12);
  s.lineTo(0.62, 1.12);
  s.lineTo(0.62, 0.86);
  s.bezierCurveTo(0.32, 0.38, 0.06, -0.18, -0.08, -0.85);
  s.lineTo(-0.4, -0.85);
  s.bezierCurveTo(-0.26, -0.16, -0.01, 0.38, 0.26, 0.82);
  s.lineTo(-0.58, 0.82);
  s.lineTo(-0.58, 1.12);
  return [s];
}

function createArrowShape(): THREE.Shape[] {
  const s = new THREE.Shape();
  const h = 0.095;
  const cy = 0.14;
  s.moveTo(-0.62, cy - h);
  s.lineTo(0.24, cy - h);
  s.lineTo(0.02, cy - 0.34);
  s.lineTo(0.22, cy - 0.34);
  s.lineTo(0.66, cy);
  s.lineTo(0.22, cy + 0.34);
  s.lineTo(0.02, cy + 0.34);
  s.lineTo(0.24, cy + h);
  s.lineTo(-0.62, cy + h);
  s.closePath();
  return [s];
}

function extrudeShapes(shapes: THREE.Shape[], depth = 0.34): THREE.ExtrudeGeometry {
  const geo = new THREE.ExtrudeGeometry(shapes, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.065,
    bevelSize: 0.048,
    bevelOffset: 0,
    bevelSegments: 4,
    curveSegments: 22,
  });
  geo.center();
  return geo;
}

export interface YearSculptureBundle {
  group: THREE.Group;
  dispose: () => void;
}

export function buildGlassTransitionSculpture(isSoftwareGl: boolean): YearSculptureBundle {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  // Optical pearl-white liquid glass front/body material
  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#fff5f9'),
    metalness: 0.06,
    roughness: 0.06,
    transmission: isSoftwareGl ? 0 : 0.82,
    transparent: true,
    opacity: isSoftwareGl ? 0.72 : 0.96,
    thickness: 1.05,
    ior: 1.54,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    iridescence: 0.55,
    iridescenceIOR: 1.32,
    attenuationColor: new THREE.Color('#f4a7c2'),
    attenuationDistance: 2.6,
    emissive: new THREE.Color('#f8c7da'),
    emissiveIntensity: 0.24,
    envMapIntensity: 1.35,
  });

  // Rose-pink metallic bevel rim material for "2026"
  const goldRimMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#df6594'),
    metalness: 0.72,
    roughness: 0.2,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    emissive: new THREE.Color('#a6305f'),
    emissiveIntensity: 0.18,
    envMapIntensity: 1.3,
  });

  // Vivid rose-magenta edge material for "2027"
  const glow2027EdgeMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#c9467b'),
    metalness: 0.78,
    roughness: 0.16,
    clearcoat: 0.9,
    emissive: new THREE.Color('#e15b8c'),
    emissiveIntensity: 0.26,
    envMapIntensity: 1.4,
  });

  // Crisp luminous wireframe outline around glyphs
  const outlineLineMat2026 = new THREE.LineBasicMaterial({
    color: new THREE.Color('#d64f85'),
    transparent: true,
    opacity: 0.55,
  });
  const outlineLineMat2027 = new THREE.LineBasicMaterial({
    color: new THREE.Color('#b02b61'),
    transparent: true,
    opacity: 0.7,
  });

  materials.push(
    glassMaterial,
    goldRimMaterial,
    glow2027EdgeMaterial,
    outlineLineMat2026,
    outlineLineMat2027
  );

  const tokens: Array<{ key: string; shapes: THREE.Shape[]; x: number; accent: '2026' | 'arrow' | '2027' }> = [
    { key: '2a', shapes: createDigit2Shapes(), x: -6.3, accent: '2026' },
    { key: '0a', shapes: createDigit0Shapes(), x: -4.75, accent: '2026' },
    { key: '2b', shapes: createDigit2Shapes(), x: -3.2, accent: '2026' },
    { key: '6a', shapes: createDigit6Shapes(), x: -1.65, accent: '2026' },
    { key: 'arr', shapes: createArrowShape(), x: 0.0, accent: 'arrow' },
    { key: '2c', shapes: createDigit2Shapes(), x: 1.65, accent: '2027' },
    { key: '0b', shapes: createDigit0Shapes(), x: 3.2, accent: '2027' },
    { key: '2d', shapes: createDigit2Shapes(), x: 4.75, accent: '2027' },
    { key: '7a', shapes: createDigit7Shapes(), x: 6.3, accent: '2027' },
  ];

  // Build shared extruded base geometries to save GPU memory
  const digit2Geo = extrudeShapes(createDigit2Shapes(), 0.34);
  const digit0Geo = extrudeShapes(createDigit0Shapes(), 0.34);
  const digit6Geo = extrudeShapes(createDigit6Shapes(), 0.34);
  const digit7Geo = extrudeShapes(createDigit7Shapes(), 0.36);
  const arrowGeo = extrudeShapes(createArrowShape(), 0.24);
  geometries.push(digit2Geo, digit0Geo, digit6Geo, digit7Geo, arrowGeo);

  const getGeo = (key: string): THREE.ExtrudeGeometry => {
    if (key.startsWith('2')) return digit2Geo;
    if (key.startsWith('0')) return digit0Geo;
    if (key.startsWith('6')) return digit6Geo;
    if (key.startsWith('7')) return digit7Geo;
    return arrowGeo;
  };

  tokens.forEach((tok, idx) => {
    const glyphGroup = new THREE.Group();
    const baseGeo = getGeo(tok.key);

    // Dual-material mesh: group 0 = front/back faces (glass), group 1 = extruded bevel/sides (metallic)
    const meshMat =
      tok.accent === 'arrow'
        ? goldRimMaterial
        : tok.accent === '2027'
          ? [glassMaterial, glow2027EdgeMaterial]
          : [glassMaterial, goldRimMaterial];

    const glyphMesh = new THREE.Mesh(baseGeo, meshMat);
    glyphGroup.add(glyphMesh);

    // Crisp luminous outline edge
    const edges = new THREE.EdgesGeometry(baseGeo, 28);
    geometries.push(edges);
    const line = new THREE.LineSegments(
      edges,
      tok.accent === '2027' ? outlineLineMat2027 : outlineLineMat2026
    );
    line.scale.setScalar(1.008);
    glyphGroup.add(line);

    glyphGroup.position.set(tok.x, 0, tok.accent === 'arrow' ? 0.28 : 0);
    glyphGroup.userData = { baseX: tok.x, baseY: 0, phase: idx * 0.55, accent: tok.accent };

    if (tok.accent === '2026') {
      glyphGroup.rotation.y = 0.09;
    } else if (tok.accent === '2027') {
      glyphGroup.rotation.y = -0.09;
    }

    group.add(glyphGroup);
  });

  // Subtle rose-pink orbital glass ring framing the sculpture
  const haloRingGeo = new THREE.TorusGeometry(8.15, 0.028, 16, 128);
  const haloRingMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#e15b8c'),
    metalness: 0.65,
    roughness: 0.2,
    transparent: true,
    opacity: 0.42,
    emissive: new THREE.Color('#f4a7c2'),
    emissiveIntensity: 0.2,
  });
  const haloRing = new THREE.Mesh(haloRingGeo, haloRingMat);
  haloRing.rotation.x = Math.PI * 0.44;
  haloRing.rotation.y = 0.12;
  haloRing.position.z = -1.1;
  group.add(haloRing);
  geometries.push(haloRingGeo);
  materials.push(haloRingMat);

  // Second fine soft-blush tilted orbital ring
  const innerRingGeo = new THREE.TorusGeometry(6.8, 0.018, 12, 128);
  const innerRingMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#f082ac'),
    metalness: 0.6,
    roughness: 0.18,
    transparent: true,
    opacity: 0.36,
    emissive: new THREE.Color('#ffc4dc'),
    emissiveIntensity: 0.22,
  });
  const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
  innerRing.rotation.x = -Math.PI * 0.39;
  innerRing.rotation.z = -0.18;
  innerRing.position.z = -1.3;
  group.add(innerRing);
  geometries.push(innerRingGeo);
  materials.push(innerRingMat);

  return {
    group,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
