import * as THREE from 'three';

/**
 * Subzona lineal de Totumo:
 * Puzle de plataformas escalonadas donde Quindi debe atravesar 3 aros de néctar
 * (usando Dardo/Estela) para desbloquear el Relicario de Totumo.
 */
export function createTotumoChallenge(scene) {
  const group = new THREE.Group();
  const colliders = [];
  const rings = [];
  let unlocked = false;
  let relicCollected = false;

  const totumoMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('hsl(32, 55%, 36%)'),
    roughness: 0.75,
    metalness: 0.1
  });

  const ringMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('hsl(45, 95%, 55%)'),
    emissive: new THREE.Color('hsl(38, 90%, 35%)'),
    emissiveIntensity: 0.6,
    roughness: 0.3
  });

  // 4 plataformas lineales de Totumo hacia el norte-este de la Isla Retoño
  const platformSpecs = [
    { x: 22, y: 5.5, z: -4, w: 5, h: 1.2, d: 5 },
    { x: 28, y: 7.5, z: -10, w: 4.5, h: 1.2, d: 4.5 },
    { x: 34, y: 9.5, z: -16, w: 4.5, h: 1.2, d: 4.5 },
    { x: 40, y: 11.5, z: -22, w: 6, h: 1.4, d: 6 }
  ];

  platformSpecs.forEach((spec, idx) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(spec.w, spec.h, spec.d),
      totumoMat
    );
    mesh.position.set(spec.x, spec.y, spec.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    colliders.push(mesh);

    // Aro de néctar sobre las primeras 3 plataformas
    if (idx < 3) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.3, 0.16, 12, 24),
        ringMat.clone()
      );
      ring.position.set(spec.x + 2.5, spec.y + 2.2, spec.z - 2.5);
      ring.rotation.y = Math.PI / 4;
      group.add(ring);
      rings.push({ mesh: ring, activated: false });
    }
  });

  // Relicario de Totumo (bloqueado hasta activar los 3 aros)
  const relicGeo = new THREE.DodecahedronGeometry(0.9, 0);
  const relicMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('hsl(160, 85%, 55%)'),
    emissive: new THREE.Color('hsl(160, 80%, 30%)'),
    emissiveIntensity: 0.4,
    roughness: 0.2,
    metalness: 0.5,
    transparent: true,
    opacity: 0.35
  });
  const relic = new THREE.Mesh(relicGeo, relicMat);
  relic.position.set(40, 13.5, -22);
  group.add(relic);

  scene.add(group);

  function update(dt, playerPos, onRingActivate, onRelicCollect) {
    // Rotación suave de aros y relicario
    rings.forEach((r) => {
      if (!r.activated) {
        r.mesh.rotation.z += 1.2 * dt;
        if (playerPos.distanceTo(r.mesh.position) < 1.9) {
          r.activated = true;
          r.mesh.material.color.set('hsl(150, 85%, 55%)');
          r.mesh.material.emissive.set('hsl(150, 85%, 35%)');
          if (onRingActivate) onRingActivate();
        }
      }
    });

    if (!unlocked && rings.every((r) => r.activated)) {
      unlocked = true;
      relic.material.opacity = 1.0;
      relic.material.emissiveIntensity = 1.0;
    }

    if (!relicCollected) {
      relic.rotation.y += 1.5 * dt;
      if (unlocked && playerPos.distanceTo(relic.position) < 1.8) {
        relicCollected = true;
        relic.visible = false;
        if (onRelicCollect) onRelicCollect();
      }
    }
  }

  function setCompleted() {
    unlocked = true;
    relicCollected = true;
    relic.visible = false;
    rings.forEach((r) => {
      r.activated = true;
      r.mesh.material.color.set('hsl(150, 85%, 55%)');
    });
  }

  return { group, colliders, rings, relic, update, setCompleted, isCompleted: () => relicCollected };
}
