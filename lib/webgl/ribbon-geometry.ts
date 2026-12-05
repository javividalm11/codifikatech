import { BufferGeometry, Float32BufferAttribute, Vector3 } from 'three';

// A closed, bevelled ribbon follows a spatial lemniscate. No model download.
export function createRibbonGeometry(phase: number) {
  const segments = 320;
  const corners = 6;
  const crossSection: [number, number][] = [];
  const halfWidth = 0.21;
  const halfDepth = 0.028;
  const radius = 0.02;
  for (let corner = 0; corner < 4; corner++) {
    const angle = (corner * Math.PI) / 2;
    const x = (corner === 0 || corner === 3 ? 1 : -1) * (halfDepth - radius);
    const y = (corner < 2 ? 1 : -1) * (halfWidth - radius);
    for (let step = 0; step <= corners; step++) {
      const a = angle + ((step / corners) * Math.PI) / 2;
      crossSection.push([x + Math.cos(a) * radius, y + Math.sin(a) * radius]);
    }
  }
  const ring = crossSection.length;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const center = new Vector3();
  const tangent = new Vector3();
  const across = new Vector3();
  const normal = new Vector3();
  const up = new Vector3(0, 1, 0);
  for (let i = 0; i <= segments; i++) {
    const t = (i / segments) * Math.PI * 2;
    const lift = Math.exp(-4 * Math.sin(t) ** 2);
    center.set(4.2 * Math.sin(t), 1.05 * Math.cos(t) * lift, 1.2 * Math.sin(2 * t));
    tangent
      .set(
        4.2 * Math.cos(t),
        -1.05 * Math.sin(t) * lift * (1 + 8 * Math.cos(t) ** 2),
        2.4 * Math.cos(2 * t),
      )
      .normalize();
    normal.crossVectors(tangent, up).normalize();
    across.crossVectors(normal, tangent).normalize();
    across.applyAxisAngle(tangent, 0.32 * Math.sin(2 * t) + 0.2 * Math.cos(t));
    normal.crossVectors(tangent, across).normalize();
    const weave = 2 * t + phase;
    center.addScaledVector(across, Math.cos(weave) * 0.58);
    center.addScaledVector(normal, Math.sin(weave) * 0.58);
    for (let j = 0; j <= ring; j++) {
      const [depth, width] = crossSection[j % ring];
      positions.push(
        center.x + across.x * width + normal.x * depth,
        center.y + across.y * width + normal.y * depth,
        center.z + across.z * width + normal.z * depth,
      );
      uvs.push(i / segments, j / ring);
      if (i < segments && j < ring) {
        const a = i * (ring + 1) + j;
        const b = a + ring + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
