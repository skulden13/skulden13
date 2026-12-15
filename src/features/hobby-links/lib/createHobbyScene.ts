import * as THREE from 'three';

export type Hobby = 'photography' | 'running';

export function createHobbyScene(canvas: HTMLCanvasElement, hobby: Hobby) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(112, 88, false);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 112 / 88, 0.1, 20);
  camera.position.set(0, 0.8, 5.5);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x68798b, 2.5));
  const light = new THREE.DirectionalLight(0xffe4ce, 3);
  light.position.set(-3, 4, 5);
  scene.add(light);

  const object = new THREE.Group();
  scene.add(object);
  const charcoal = new THREE.MeshStandardMaterial({ color: '#37443e', roughness: 0.65 });
  const orange = new THREE.MeshStandardMaterial({ color: '#df8154', roughness: 0.6 });
  const cream = new THREE.MeshStandardMaterial({ color: '#e5e3d5', roughness: 0.8 });
  const glass = new THREE.MeshStandardMaterial({
    color: '#24485b',
    metalness: 0.5,
    roughness: 0.18,
  });

  function add(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    x: number,
    y: number,
    z: number,
  ) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    object.add(mesh);
    return mesh;
  }

  if (hobby === 'photography') {
    add(new THREE.BoxGeometry(1.55, 0.95, 0.55), charcoal, 0, 0, 0);
    add(new THREE.BoxGeometry(0.5, 0.2, 0.4), charcoal, -0.1, 0.56, 0);
    add(new THREE.BoxGeometry(0.24, 0.75, 0.12), orange, -0.61, 0, 0.31);
    const lens = add(
      new THREE.CylinderGeometry(0.39, 0.43, 0.48, 32),
      charcoal,
      0.12,
      0,
      0.48,
    );
    lens.rotation.x = Math.PI / 2;
    const ring = add(new THREE.TorusGeometry(0.35, 0.035, 8, 32), orange, 0.12, 0, 0.73);
    ring.rotation.z = 0.2;
    const lensGlass = add(
      new THREE.CylinderGeometry(0.31, 0.31, 0.02, 32),
      glass,
      0.12,
      0,
      0.74,
    );
    lensGlass.rotation.x = Math.PI / 2;
    add(new THREE.BoxGeometry(0.2, 0.12, 0.03), cream, 0.54, 0.29, 0.29);
    add(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 16), orange, 0.48, 0.52, 0);
  } else {
    const outline = new THREE.Shape();
    outline.moveTo(-0.95, -0.28);
    outline.lineTo(-0.88, 0.48);
    outline.quadraticCurveTo(-0.58, 0.32, -0.42, 0.16);
    outline.lineTo(-0.15, 0.3);
    outline.quadraticCurveTo(0.2, -0.05, 0.75, -0.1);
    outline.quadraticCurveTo(1.05, -0.15, 0.95, -0.33);
    outline.lineTo(-0.95, -0.28);
    const upper = add(
      new THREE.ExtrudeGeometry(outline, {
        depth: 0.5,
        bevelEnabled: true,
        bevelSize: 0.06,
        bevelThickness: 0.06,
        bevelSegments: 2,
        steps: 1,
      }),
      charcoal,
      0,
      0,
      -0.25,
    );
    upper.rotation.z = -0.08;
    add(new THREE.BoxGeometry(1.95, 0.13, 0.62), cream, 0, -0.38, 0);
    add(new THREE.BoxGeometry(0.12, 0.55, 0.65), orange, -0.85, 0.02, 0);
    for (let index = 0; index < 4; index += 1) {
      const lace = add(
        new THREE.BoxGeometry(0.07, 0.035, 0.56),
        cream,
        -0.36 + index * 0.15,
        0.23 - index * 0.075,
        0,
      );
      lace.rotation.z = -0.4;
    }
    for (let index = 0; index < 7; index += 1) {
      add(
        new THREE.BoxGeometry(0.15, 0.07, 0.65),
        orange,
        -0.82 + index * 0.27,
        -0.48,
        0,
      );
    }
  }

  object.rotation.set(0.08, -0.4, -0.08);
  let paused = false;
  let hovered = false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const render = () => renderer.render(scene, camera);
  const tick = (time: number) => {
    object.position.y = Math.sin(time * 0.0015) * 0.045;
    object.rotation.y += ((hovered ? -0.05 : -0.4) - object.rotation.y) * 0.06;
    render();
  };
  const sync = () => {
    renderer.setAnimationLoop(
      !paused && !document.hidden && !reducedMotion.matches ? tick : null,
    );
    render();
  };
  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener('change', sync);
  sync();

  return {
    update(nextPaused: boolean, nextHovered: boolean) {
      paused = nextPaused;
      hovered = nextHovered;
      sync();
    },
    dispose() {
      renderer.setAnimationLoop(null);
      document.removeEventListener('visibilitychange', sync);
      reducedMotion.removeEventListener('change', sync);
      object.traverse((child) => {
        if (child instanceof THREE.Mesh) child.geometry.dispose();
      });
      [charcoal, orange, cream, glass].forEach((material) => material.dispose());
      renderer.dispose();
    },
  };
}
