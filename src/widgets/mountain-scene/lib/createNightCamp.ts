import * as THREE from 'three';

export function createNightCamp() {
  const group = new THREE.Group();
  group.visible = false;
  const shelter = new THREE.Group();
  shelter.scale.setScalar(0.49);
  group.add(shelter);

  const profile = new THREE.Shape();
  profile.moveTo(-0.34, 0);
  profile.lineTo(0, 0.45);
  profile.lineTo(0.34, 0);
  profile.closePath();

  const canvasMaterial = new THREE.MeshStandardMaterial({
    color: '#dd8049',
    emissive: '#9f411c',
    emissiveIntensity: 0.255,
    roughness: 0.85,
    flatShading: true,
  });
  const tent = new THREE.Mesh(
    new THREE.ExtrudeGeometry(profile, {
      depth: 0.65,
      bevelEnabled: false,
      steps: 1,
    }),
    canvasMaterial,
  );
  tent.position.z = -0.325;
  shelter.add(tent);

  const entrance = new THREE.Shape();
  entrance.moveTo(-0.19, 0.015);
  entrance.lineTo(0, 0.33);
  entrance.lineTo(0.19, 0.015);
  entrance.closePath();
  const doorwayMaterial = new THREE.MeshStandardMaterial({
    color: '#7b4520',
    emissive: '#ffd59a',
    emissiveIntensity: 0.6,
    side: THREE.DoubleSide,
  });
  const doorway = new THREE.Mesh(new THREE.ShapeGeometry(entrance), doorwayMaterial);
  doorway.position.z = 0.33;
  shelter.add(doorway);

  const groundsheet = new THREE.Mesh(
    new THREE.BoxGeometry(0.73, 0.035, 0.73),
    new THREE.MeshStandardMaterial({ color: '#454d42', roughness: 1 }),
  );
  groundsheet.position.y = -0.015;
  shelter.add(groundsheet);

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  if (context) {
    context.fillStyle = '#f5f3ed';
    context.beginPath();
    context.roundRect(8, 8, 240, 96, 28);
    context.fill();
    context.beginPath();
    context.moveTo(85, 100);
    context.lineTo(100, 121);
    context.lineTo(116, 100);
    context.fill();
    context.fillStyle = '#38453f';
    context.font = '600 46px sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText('Z-z-z..', 128, 57);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const bubbleMaterial = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
  });
  const bubble = new THREE.Sprite(bubbleMaterial);
  bubble.position.set(0.05, 0.58, 0);
  bubble.scale.set(0.88, 0.44, 1);
  group.add(bubble);
  let elapsed = 0;

  return {
    group,
    update(delta: number) {
      if (!group.visible) return;

      elapsed += delta;
      const breathing = Math.sin(elapsed * 1.6);
      bubble.position.y = 0.58 + breathing * 0.045;
      bubbleMaterial.rotation = Math.sin(elapsed * 0.8) * 0.035;
    },
    dispose() {
      group.removeFromParent();
      group.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      bubbleMaterial.dispose();
      texture.dispose();
    },
  };
}
