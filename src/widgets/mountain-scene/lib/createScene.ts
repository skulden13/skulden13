import * as T from 'three';
import { createSnow } from './createSnow';
import { createNightCamp } from './createNightCamp';

// A stylized Kazbek massif, inspired by its silhouette from Stepantsminda.
// One dominant summit, a lower shoulder, and radiating ridges replace isolated peaks.
function elevation(x: number, z: number) {
  const summitX = -0.25;
  const summitZ = -0.65;
  const offsetX = x - summitX;
  const offsetZ = z - summitZ;
  const radius = Math.hypot(offsetX / 1.12, offsetZ);
  const angle = Math.atan2(offsetZ, offsetX);
  const cone = 3.25 * Math.max(0, 1 - radius / 3.25) ** 1.65;
  const summit = 0.48 * Math.exp(-((offsetX / 0.48) ** 2 + (offsetZ / 0.5) ** 2));
  const shoulder = 0.42 * Math.exp(-((x + 1.05) ** 2 / 0.5 + (z + 0.72) ** 2 / 0.38));
  const ridgeEnvelope = Math.min(radius, 0.65) * Math.exp(-radius * 0.48);
  const ridges =
    ridgeEnvelope *
    (0.38 * Math.cos(angle * 5 + radius * 0.5) +
      0.18 * Math.cos(angle * 9 - radius * 0.8));
  const foothills = 0.18 * Math.sin(x * 2.6 + z) * Math.sin(z * 2 - x);
  const edge = Math.max(0, 1 - (Math.hypot(x, z) / 3) ** 6);

  const terrainHeight = Math.max(0, cone + summit + shoulder + ridges + foothills);
  // Compress only the upper slopes into a broad, gently rounded snow cap.
  // The smooth transition preserves the lower ridges without a hard-cut plateau.
  const summitBase = 2.5;
  const summitRise = 0.45;
  const softenedHeight =
    terrainHeight > summitBase
      ? summitBase + summitRise * Math.tanh((terrainHeight - summitBase) / summitRise)
      : terrainHeight;

  // Weathered ribs below the cap break up the smooth upper faces.
  const rockZone =
    T.MathUtils.smoothstep(softenedHeight, 0.9, 1.5) *
    (1 - T.MathUtils.smoothstep(softenedHeight, 2.5, 2.9));
  const rockRibs =
    0.085 * Math.sin(angle * 19 + radius * 4) +
    0.035 * Math.sin(x * 31 + z * 17) * Math.cos(z * 23);

  return 0.12 + (softenedHeight + rockRibs * rockZone) * edge;
}

export function createScene(host: HTMLDivElement) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0, 0);
  renderer.outputColorSpace = T.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;';

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(35, 1, 0.1, 60);
  camera.position.set(4.5, 5.8, 13.5);
  camera.lookAt(0, 1.15, 0);
  const world = new T.Group();
  scene.add(world);
  const snowfall = createSnow();
  world.add(snowfall.particles);
  const ambient = new T.HemisphereLight(0xeaf2ff, 0x77716e, 1.8);
  scene.add(ambient);
  const sun = new T.DirectionalLight(0xfff5eb, 2.2);
  sun.position.set(-4, 8, 5);
  scene.add(sun);

  const positions: number[] = [];
  const colors: number[] = [];
  const palette = [
    new T.Color('#85977b'),
    new T.Color('#a8ae94'),
    new T.Color('#80665d'),
    new T.Color('#f2f5f7'),
  ];
  const n = 112;
  const size = 6;
  const step = size / n;

  function triangle(points: number[][]) {
    const avg = points.reduce((sum, p) => sum + p[1], 0) / 3;
    const centerX = points.reduce((sum, point) => sum + point[0], 0) / 3;
    const centerZ = points.reduce((sum, point) => sum + point[2], 0) / 3;
    // Irregular snowline and descending snow tongues suggest the glaciated flanks.
    const snowline = 1.8 + 0.16 * Math.sin(centerX * 8 + centerZ * 3);
    const glacierCenter = -0.25 + 0.2 * Math.sin(centerZ * 2);
    const isGlacier =
      Math.abs(centerX - glacierCenter) < 0.16 + avg * 0.05 &&
      centerZ > -0.5 &&
      avg > 0.95;
    const colorIndex = [0.55, 1.05, snowline].filter(
      (threshold) => avg > threshold,
    ).length;
    const edgeA = new T.Vector3()
      .fromArray(points[1])
      .sub(new T.Vector3().fromArray(points[0]));
    const edgeB = new T.Vector3()
      .fromArray(points[2])
      .sub(new T.Vector3().fromArray(points[0]));
    const slope = 1 - Math.abs(edgeA.cross(edgeB).normalize().y);
    const angle = Math.atan2(centerZ + 0.65, centerX + 0.25);
    const rockBand = Math.sin(avg * 15 + Math.sin(angle * 4) * 1.8);
    const fracturedFace = Math.sin(angle * 13 + avg * 2) + 0.4 * Math.cos(centerZ * 21);
    const exposedRock =
      avg > 1.25 &&
      avg < 2.88 &&
      !isGlacier &&
      ((slope > 0.25 && fracturedFace > -0.25) || (rockBand > 0.45 && slope > 0.14));
    let surfaceIndex = colorIndex;
    if (isGlacier) surfaceIndex = 3;
    if (exposedRock) surfaceIndex = 2;
    const c = palette[surfaceIndex].clone();
    if (exposedRock) {
      const warmRock = new T.Color('#ac8976');
      const darkRock = new T.Color('#514e59');
      c.lerp(warmRock, Math.max(0, Math.sin(centerX * 11 + avg * 8)) * 0.55);
      c.lerp(darkRock, Math.max(0, Math.cos(angle * 17 + avg * 5)) * 0.5);
    }
    c.multiplyScalar(0.95 + 0.07 * Math.sin(points[0][0] * 17 + points[0][2] * 24));
    points.forEach((point) => {
      positions.push(...point);
      colors.push(c.r, c.g, c.b);
    });
  }
  // A circular crop gives the terrain a floating, tactile edge.
  Array.from({ length: n }, (_, i) => i).forEach((i) => {
    Array.from({ length: n }, (_, j) => j).forEach((j) => {
      const x = -3 + i * step;
      const z = -3 + j * step;
      if (Math.hypot(x + step / 2, z + step / 2) > 2.95) return;
      const a = [x, elevation(x, z), z];
      const b = [x + step, elevation(x + step, z), z];
      const c = [x, elevation(x, z + step), z + step];
      const d = [x + step, elevation(x + step, z + step), z + step];
      triangle([a, c, b]);
      triangle([b, c, d]);
    });
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  world.add(
    new T.Mesh(
      geo,
      new T.MeshStandardMaterial({
        vertexColors: true,
        flatShading: true,
        roughness: 1,
        side: T.DoubleSide,
      }),
    ),
  );
  const base = new T.Mesh(
    new T.CylinderGeometry(2.94, 2.64, 0.42, 80),
    new T.MeshStandardMaterial({ color: '#a5a58c', roughness: 1 }),
  );
  base.position.y = -0.15;
  world.add(base);
  // A soft translucent footprint grounds the floating landscape.
  const shadow = new T.Mesh(
    new T.CircleGeometry(3.2, 80),
    new T.MeshBasicMaterial({
      color: 0x596453,
      transparent: true,
      opacity: 0.065,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.5;
  world.add(shadow);
  const campsite = { x: 0.3, z: 2.12 };
  const camp = createNightCamp();
  // Keep the tent floor above the highest corner of its small forest clearing.
  const campHeight = Math.max(
    ...[-0.18, 0.18].flatMap((x) =>
      [-0.18, 0.18].map((z) => elevation(campsite.x + x, campsite.z + z)),
    ),
  );
  camp.group.position.set(campsite.x, campHeight + 0.02, campsite.z);
  world.add(camp.group);

  const treeGeometry = new T.ConeGeometry(0.13, 0.55, 5);
  const treeMaterial = new T.MeshStandardMaterial({
    color: '#3e6652',
    roughness: 1,
    flatShading: true,
  });
  Array.from({ length: 72 }, (_, i) => i).forEach((i) => {
    const x = Math.sin(i * 127.1) * 2.6;
    const z = Math.cos(i * 73.7) * 2.6;
    if (
      Math.hypot(x - campsite.x, z - campsite.z) < 0.65 ||
      Math.hypot(x, z) > 2.65 ||
      elevation(x, z) > 0.95 ||
      Math.abs(x + 0.6 * Math.sin(z * 2)) < 0.35
    )
      return;
    const tree = new T.Mesh(treeGeometry, treeMaterial);
    const scale = 0.65 + (Math.sin(i * 9) + 1) * 0.35;
    tree.scale.setScalar(scale);
    tree.position.set(x, elevation(x, z) + 0.23 * scale, z);
    world.add(tree);
  });
  const trailPoints: T.Vector3[] = [];
  for (let i = 0; i <= 220; i += 1) {
    const t = i / 220;
    const z = 2.65 - t * 3.3;
    // Sweep around the left flank, then return to the summit with small switchbacks.
    const leftSweep = -1.25 * Math.sin(Math.PI * t) ** 1.3;
    const switchbacks = 0.16 * Math.sin(t * Math.PI * 6) * Math.sin(Math.PI * t);
    const x = -0.25 + leftSweep + switchbacks;
    trailPoints.push(new T.Vector3(x, elevation(x, z) + 0.065, z));
  }
  const trail = new T.CatmullRomCurve3(trailPoints);
  world.add(
    new T.Mesh(
      new T.TubeGeometry(trail, 350, 0.027, 6, false),
      new T.MeshStandardMaterial({
        color: '#f17942',
        emissive: '#e86932',
        emissiveIntensity: 0.45,
        roughness: 0.7,
      }),
    ),
  );
  const rockGeometry = new T.DodecahedronGeometry(1, 0);
  const rockMaterial = new T.MeshStandardMaterial({
    color: '#856c63',
    roughness: 1,
    flatShading: true,
  });
  Array.from({ length: 110 }, (_, index) => index).forEach((index) => {
    const angle = index * 2.39996;
    const radius = 0.45 + (index % 17) * 0.075;
    const x = -0.25 + Math.cos(angle) * radius;
    const z = -0.65 + Math.sin(angle) * radius;
    const height = elevation(x, z);
    const nearTrail = trailPoints.some(
      (point) => Math.hypot(point.x - x, point.z - z) < 0.13,
    );
    if (height < 1.15 || height > 2.8 || nearTrail) return;

    const rock = new T.Mesh(rockGeometry, rockMaterial);
    const sizeVariation = 0.045 + (Math.sin(index * 7) + 1) * 0.025;
    rock.scale.set(sizeVariation, sizeVariation * 1.9, sizeVariation * 0.7);
    rock.rotation.set(0.2, angle, Math.sin(index) * 0.3);
    rock.position.set(x, height + sizeVariation * 0.35, z);
    world.add(rock);
  });

  const runner = new T.Mesh(
    new T.SphereGeometry(0.065, 12, 12),
    new T.MeshBasicMaterial({ color: '#fff3d3' }),
  );
  world.add(runner);
  const end = trailPoints[trailPoints.length - 1];
  const pole = new T.Mesh(
    new T.CylinderGeometry(0.012, 0.012, 0.4, 6),
    new T.MeshStandardMaterial({ color: '#66634e' }),
  );
  pole.position.copy(end).add(new T.Vector3(0, 0.2, 0));
  world.add(pole);
  const flag = new T.Mesh(
    new T.PlaneGeometry(0.23, 0.13),
    new T.MeshBasicMaterial({ color: '#e97945', side: T.DoubleSide }),
  );
  flag.position.copy(end).add(new T.Vector3(0.115, 0.34, 0));
  world.add(flag);

  let night = false;
  let paused = false;
  let visible = !document.hidden;
  let phase = 0.15;
  let last = 0;
  const pointer = { x: 0, y: 0 };
  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    renderer.setSize(width, height);
    camera.aspect = width / Math.max(height, 1);
    camera.updateProjectionMatrix();
    render();
  };
  function render() {
    renderer.render(scene, camera);
  }
  const move = (event: PointerEvent) => {
    if (paused) return;
    const r = host.getBoundingClientRect();
    pointer.x = ((event.clientX - r.left) / r.width - 0.5) * 2.5;
    pointer.y = ((event.clientY - r.top) / r.height - 0.5) * 0.15;
  };
  const leave = () => {
    pointer.x = 0;
    pointer.y = 0;
  };
  host.addEventListener('pointermove', move);
  host.addEventListener('pointerleave', leave);
  const tick = (time: number) => {
    const delta = last ? Math.min((time - last) / 1000, 0.05) : 0;
    last = time;
    if (!night) phase += delta * 0.025;
    snowfall.update(delta);
    camp.update(delta);
    runner.position.copy(trail.getPointAt(phase % 1));
    world.rotation.y += (pointer.x - world.rotation.y) * 0.04;
    world.rotation.x += (pointer.y - world.rotation.x) * 0.04;
    render();
  };
  const loop = () => {
    last = 0;
    renderer.setAnimationLoop(!paused && visible ? tick : null);
    render();
  };
  const visibility = () => {
    visible = !document.hidden;
    loop();
  };

  document.addEventListener('visibilitychange', visibility);
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  runner.position.copy(trail.getPointAt(0.15));
  resize();
  loop();

  return {
    update(nextNight: boolean, nextPaused: boolean, snowEnabled: boolean) {
      night = nextNight;
      camp.group.visible = night;
      paused = nextPaused;
      snowfall.particles.visible = snowEnabled;
      snowfall.setNight(nextNight);
      ambient.color.set(night ? '#8299c4' : '#eaf2ff');
      ambient.intensity = night ? 1.2 : 1.8;
      sun.color.set(night ? '#9ebded' : '#fff5eb');
      sun.intensity = night ? 1.7 : 2.2;
      loop();
    },
    dispose() {
      renderer.setAnimationLoop(null);
      snowfall.dispose();
      camp.dispose();
      observer.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      document.removeEventListener('visibilitychange', visibility);
      const geometries = new Set<T.BufferGeometry>();
      const materials = new Set<T.Material>();
      scene.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          geometries.add(obj.geometry);
          (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((m) =>
            materials.add(m),
          );
        }
      });
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
