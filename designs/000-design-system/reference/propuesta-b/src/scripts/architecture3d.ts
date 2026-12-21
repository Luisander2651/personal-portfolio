/*
 * Diagrama 3D de la arquitectura de DentissaApp.
 * Escena isométrica con Three.js: los servicios se levantan al entrar en pantalla,
 * las conexiones se dibujan y por ellas viajan "peticiones" como puntos de luz.
 * Al pasar o tocar un nodo, el panel lateral explica su papel.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { CSS2DObject, CSS2DRenderer } from 'three/examples/jsm/renderers/CSS2DRenderer.js';

export type ArchNode = {
  id: string;
  title: string;
  sub: string;
  x: number;
  z: number;
  w?: number;
  d?: number;
  h?: number;
  hot?: boolean;
};

export type ArchEdge = { from: string; to: string; color?: 'lamp' | 'live' | 'key'; dashed?: boolean; speed?: number };

const COLORS = {
  ink: 0x0c1220,
  node: 0x18223a,
  nodeHot: 0x2a2416,
  line: 0x33425f,
  lamp: 0xffb547,
  live: 0x3ddc97,
  key: 0x8fb8ff,
};

const easeOutBack = (t: number) => {
  const c1 = 1.4;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

type Built = {
  node: ArchNode;
  group: THREE.Group;
  mesh: THREE.Mesh;
  material: THREE.MeshStandardMaterial;
  edges: THREE.LineSegments;
  label: HTMLElement;
  delay: number;
};

type BuiltEdge = {
  edge: ArchEdge;
  points: THREE.Vector3[];
  lengths: number[];
  total: number;
  line: THREE.Line;
  packets: THREE.Mesh[];
  delay: number;
};

export function mountArchitecture(
  host: HTMLElement,
  nodes: ArchNode[],
  edgesDef: ArchEdge[],
  onFocus: (id: string | null) => void,
): { focus: (id: string | null) => void; destroy: () => void } {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const labels = new CSS2DRenderer();
  labels.domElement.className = 'arch-labels';
  host.appendChild(labels.domElement);

  const scene = new THREE.Scene();
  // world gira (parallax y orientación); inner centra los nodos en el origen.
  const world = new THREE.Group();
  const inner = new THREE.Group();
  world.add(inner);
  scene.add(world);
  let baseRot = 0;

  // Cámara ortográfica isométrica.
  const camera = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 200);
  camera.position.set(2.5, 13, 10);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.AmbientLight(0x8fb8ff, 0.55));
  const sun = new THREE.DirectionalLight(0xffffff, 1.1);
  sun.position.set(6, 14, 4);
  scene.add(sun);
  const lamp = new THREE.PointLight(COLORS.lamp, 18, 14, 1.6);
  lamp.position.set(0, 3, 0);
  scene.add(lamp);

  // Suelo: rejilla de puntos.
  const dots: number[] = [];
  for (let x = -14; x <= 14; x += 1) for (let z = -9; z <= 9; z += 1) dots.push(x, 0, z);
  const dotGeo = new THREE.BufferGeometry();
  dotGeo.setAttribute('position', new THREE.Float32BufferAttribute(dots, 3));
  const dotMat = new THREE.PointsMaterial({ color: COLORS.line, size: 2, sizeAttenuation: false, transparent: true, opacity: 0.9 });
  inner.add(new THREE.Points(dotGeo, dotMat));

  const cx = (Math.min(...nodes.map((n) => n.x)) + Math.max(...nodes.map((n) => n.x))) / 2;
  const cz = (Math.min(...nodes.map((n) => n.z)) + Math.max(...nodes.map((n) => n.z))) / 2;
  inner.position.set(-cx, 0, -cz);

  const byId = new Map<string, Built>();
  const built: Built[] = nodes.map((node, i) => {
    const w = node.w ?? 2.2;
    const d = node.d ?? 1.5;
    const h = node.h ?? (node.hot ? 1.1 : 0.7);
    const geo = new RoundedBoxGeometry(w, h, d, 4, 0.14);
    geo.translate(0, h / 2, 0);
    const material = new THREE.MeshStandardMaterial({
      color: node.hot ? COLORS.nodeHot : COLORS.node,
      roughness: 0.55,
      metalness: 0.15,
      emissive: node.hot ? COLORS.lamp : 0x000000,
      emissiveIntensity: node.hot ? 0.18 : 0,
    });
    const mesh = new THREE.Mesh(geo, material);
    mesh.userData.id = node.id;
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(geo, 30),
      new THREE.LineBasicMaterial({ color: node.hot ? COLORS.lamp : COLORS.line, transparent: true, opacity: node.hot ? 0.9 : 0.8 }),
    );
    const group = new THREE.Group();
    group.position.set(node.x, 0, node.z);
    group.add(mesh, edges);

    const label = document.createElement('div');
    label.className = node.hot ? 'arch-label hot' : 'arch-label';
    label.innerHTML = `<b></b><span></span>`;
    (label.querySelector('b') as HTMLElement).textContent = node.title;
    (label.querySelector('span') as HTMLElement).textContent = node.sub;
    const labelObj = new CSS2DObject(label);
    labelObj.position.set(0, h + 0.55, 0);
    group.add(labelObj);

    inner.add(group);
    const b: Built = { node, group, mesh, material, edges, label, delay: i * 0.12 };
    byId.set(node.id, b);
    return b;
  });

  // Conexiones con forma de "L" (rutas ortogonales sobre el suelo).
  const packetGeo = new THREE.SphereGeometry(0.11, 16, 12);
  const builtEdges: BuiltEdge[] = edgesDef.map((edge, i) => {
    const a = byId.get(edge.from)!.node;
    const b = byId.get(edge.to)!.node;
    const y = 0.06;
    const pts = [new THREE.Vector3(a.x, y, a.z)];
    if (a.x !== b.x && a.z !== b.z) pts.push(new THREE.Vector3(b.x, y, a.z));
    pts.push(new THREE.Vector3(b.x, y, b.z));
    const lengths = pts.slice(1).map((p, k) => p.distanceTo(pts[k]));
    const total = lengths.reduce((s, l) => s + l, 0);
    const color = COLORS[edge.color ?? 'lamp'];
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = edge.dashed
      ? new THREE.LineDashedMaterial({ color, dashSize: 0.25, gapSize: 0.2, transparent: true, opacity: 0.7 })
      : new THREE.LineBasicMaterial({ color: COLORS.line, transparent: true, opacity: 1 });
    const line = new THREE.Line(geo, mat);
    if (edge.dashed) line.computeLineDistances();
    inner.add(line);

    const packets: THREE.Mesh[] = [];
    const count = edge.dashed ? 1 : 2;
    for (let k = 0; k < count; k++) {
      const m = new THREE.Mesh(packetGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0 }));
      m.position.copy(pts[0]);
      m.userData.offset = k / count;
      inner.add(m);
      packets.push(m);
    }
    return { edge, points: pts, lengths, total, line, packets, delay: 0.6 + i * 0.1 };
  });

  const pointAt = (e: BuiltEdge, t: number, target: THREE.Vector3) => {
    let dist = t * e.total;
    for (let k = 0; k < e.lengths.length; k++) {
      if (dist <= e.lengths[k] || k === e.lengths.length - 1) {
        return target.lerpVectors(e.points[k], e.points[k + 1], clamp01(dist / e.lengths[k]));
      }
      dist -= e.lengths[k];
    }
    return target;
  };

  // Tamaño y encuadre.
  let width = 1;
  let height = 1;
  const fit = () => {
    width = Math.max(1, host.clientWidth);
    height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = `${width}px`;
    renderer.domElement.style.height = `${height}px`;
    labels.setSize(width, height);
    const aspect = width / height;
    // En pantallas angostas el flujo va de arriba abajo.
    baseRot = aspect < 0.9 ? -Math.PI / 2 : 0;
    world.rotation.y = baseRot + target.ry;
    const cos = Math.cos(baseRot);
    const sin = Math.sin(baseRot);
    // Encuadre automático: proyecta las esquinas de los nodos y ajusta la cámara.
    camera.updateMatrixWorld();
    const view = camera.matrixWorldInverse;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const v = new THREE.Vector3();
    for (const b of built) {
      const w = (b.node.w ?? 2.2) / 2 + 0.6;
      const d = (b.node.d ?? 1.5) / 2 + 0.3;
      for (const [dx, dy, dz] of [[-w, 0, -d], [w, 0, -d], [-w, 0, d], [w, 0, d], [0, 2.2, 0]]) {
        const lx = b.node.x + dx - cx;
        const lz = b.node.z + dz - cz;
        v.set(lx * cos + lz * sin, dy, -lx * sin + lz * cos).applyMatrix4(view);
        minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x);
        minY = Math.min(minY, v.y); maxY = Math.max(maxY, v.y);
      }
    }
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    let halfW = (maxX - minX) / 2 * 1.06;
    let halfH = (maxY - minY) / 2 * 1.1;
    if (halfW / halfH > aspect) halfH = halfW / aspect;
    else halfW = halfH * aspect;
    camera.left = midX - halfW;
    camera.right = midX + halfW;
    camera.top = midY + halfH;
    camera.bottom = midY - halfH;
    camera.updateProjectionMatrix();
    renderOnce();
  };

  // Interacción: parallax y nodo enfocado.
  let focused: string | null = null;
  const pointer = new THREE.Vector2(9, 9);
  const target = { rx: 0, ry: 0 };
  const raycaster = new THREE.Raycaster();

  const applyFocus = () => {
    for (const b of built) {
      const on = focused === b.node.id;
      const dim = focused !== null && !on;
      b.material.emissive.setHex(on || b.node.hot ? COLORS.lamp : 0x000000);
      b.material.emissiveIntensity = on ? 0.35 : b.node.hot ? 0.18 : 0;
      (b.edges.material as THREE.LineBasicMaterial).color.setHex(on || b.node.hot ? COLORS.lamp : COLORS.line);
      b.label.classList.toggle('on', on);
      b.label.classList.toggle('dim', dim);
    }
    for (const e of builtEdges) {
      const touches = focused !== null && (e.edge.from === focused || e.edge.to === focused);
      const mat = e.line.material as THREE.LineBasicMaterial;
      if (!e.edge.dashed) mat.color.setHex(touches ? COLORS.lamp : COLORS.line);
      mat.opacity = focused === null || touches ? 1 : 0.35;
    }
    renderOnce();
  };

  const focus = (id: string | null) => {
    if (focused === id) return;
    focused = id;
    applyFocus();
  };

  const onMove = (event: PointerEvent) => {
    const r = host.getBoundingClientRect();
    pointer.x = ((event.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -((event.clientY - r.top) / r.height) * 2 + 1;
    target.ry = pointer.x * 0.12;
    target.rx = -pointer.y * 0.05;
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(built.map((b) => b.mesh))[0];
    const id = (hit?.object.userData.id as string | undefined) ?? null;
    host.style.cursor = id ? 'pointer' : '';
    if (id !== focused) {
      focus(id);
      onFocus(id);
    }
    wake();
  };
  const onLeave = () => {
    target.rx = 0;
    target.ry = 0;
    wake();
  };
  host.addEventListener('pointermove', onMove);
  host.addEventListener('pointerleave', onLeave);

  // Animación: construcción al entrar en pantalla, luego tráfico continuo.
  let started = reduced;
  let startTime = 0;
  let visible = false;
  let raf = 0;
  const clock = new THREE.Clock();
  const tmp = new THREE.Vector3();

  const frame = () => {
    raf = 0;
    const now = clock.getElapsedTime();
    const t = started ? (reduced ? 99 : now - startTime) : 0;

    for (const b of built) {
      const k = clamp01((t - b.delay) / 0.7);
      const s = reduced ? 1 : easeOutBack(k);
      b.group.scale.set(1, Math.max(0.001, s), 1);
      b.group.visible = k > 0 || reduced;
      b.label.style.opacity = String(clamp01((t - b.delay - 0.35) / 0.4) || (reduced ? 1 : 0));
    }
    for (const e of builtEdges) {
      const k = reduced ? 1 : easeOut(clamp01((t - e.delay) / 0.6));
      const n = e.points.length;
      e.line.geometry.setDrawRange(0, k >= 1 ? n : Math.max(0, Math.floor(k * n)));
      e.line.visible = k > 0;
      const speed = e.edge.speed ?? 0.35;
      for (const m of e.packets) {
        const mat = m.material as THREE.MeshBasicMaterial;
        if (reduced || t < e.delay + 0.8) {
          mat.opacity = 0;
          continue;
        }
        const p = ((now * speed * (6 / e.total)) / 2 + m.userData.offset) % 1;
        pointAt(e, p, tmp);
        m.position.copy(tmp);
        mat.opacity = Math.sin(p * Math.PI) * 0.95;
      }
    }

    world.rotation.y += (baseRot + target.ry - world.rotation.y) * 0.08;
    world.rotation.x += (target.rx - world.rotation.x) * 0.08;
    lamp.intensity = 16 + Math.sin(now * 2) * 2;

    renderer.render(scene, camera);
    labels.render(scene, camera);

    const settling = Math.abs(baseRot + target.ry - world.rotation.y) > 0.0005 || Math.abs(target.rx - world.rotation.x) > 0.0005;
    if (visible && (!reduced || settling)) raf = requestAnimationFrame(frame);
  };

  const renderOnce = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };
  const wake = renderOnce;

  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !started && entry.intersectionRatio > 0.25) {
        started = true;
        startTime = clock.getElapsedTime();
      }
      if (visible) wake();
    },
    { threshold: [0, 0.25, 0.5] },
  );
  io.observe(host);

  const ro = new ResizeObserver(fit);
  ro.observe(host);
  fit();
  applyFocus();

  return {
    focus,
    destroy: () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      renderer.dispose();
    },
  };
}

/** WebGL disponible en este navegador. */
export function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') ?? c.getContext('webgl'));
  } catch {
    return false;
  }
}
