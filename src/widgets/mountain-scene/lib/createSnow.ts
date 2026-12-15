import * as THREE from 'three';

export function createSnow() {
  const count = 240;
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  for (let index = 0; index < count; index += 1) {
    positions[index * 3] = Math.sin(index * 127.1) * 2.5;
    positions[index * 3 + 1] = 1.8 + ((index * 0.618) % 1) * 3.3;
    positions[index * 3 + 2] = Math.cos(index * 73.7) * 2;
    speeds[index] = 0.25 + ((index * 0.371) % 1) * 0.3;
  }

  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const context = canvas.getContext('2d');
  if (context) {
    const gradient = context.createRadialGradient(16, 16, 1, 16, 16, 15);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.6, 'rgba(255,255,255,1)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 32, 32);
  }
  const texture = new THREE.CanvasTexture(canvas);
  const geometry = new THREE.BufferGeometry();
  const attribute = new THREE.BufferAttribute(positions, 3);
  attribute.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position', attribute);
  const material = new THREE.PointsMaterial({
    color: '#a0cbf6',
    size: 0.09,
    map: texture,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
  });
  const particles = new THREE.Points(geometry, material);
  particles.visible = false;
  let elapsed = 0;

  return {
    particles,
    setNight(night: boolean) {
      // Cool blue flakes stay visible against the pale daytime background.
      material.color.set(night ? '#e4efff' : '#a0cbf6');
      material.size = night ? 0.075 : 0.09;
      material.opacity = night ? 0.85 : 0.95;
    },
    update(delta: number) {
      if (!particles.visible) return;
      elapsed += delta;
      for (let index = 0; index < count; index += 1) {
        const offset = index * 3;
        positions[offset] += Math.sin(elapsed * 0.7 + index) * delta * 0.08;
        positions[offset + 1] -= speeds[index] * delta;
        if (positions[offset + 1] < 1.8) {
          positions[offset] = Math.sin(index * 127.1) * 2.5;
          positions[offset + 1] = 5.1;
        }
      }
      attribute.needsUpdate = true;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      texture.dispose();
    },
  };
}
