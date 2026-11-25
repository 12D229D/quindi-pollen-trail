import * as THREE from 'three';
import { audioManager } from './engine/audio.js';
import { InputManager } from './engine/input.js';
import { createTotumoChallenge } from './world/totumoChallenge.js';
import { saveProgress, loadProgress } from './storage/saveGame.js';

// Inicialización de la Escena Three.js
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color('hsl(238, 45%, 16%)');
scene.fog = new THREE.FogExp2('hsl(238, 45%, 16%)', 0.015);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// Iluminación
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444455, 0.8);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xfff3d6, 1.2);
dirLight.position.set(30, 50, 20);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 2048;
dirLight.shadow.mapSize.height = 2048;
dirLight.shadow.camera.near = 0.5;
dirLight.shadow.camera.far = 150;
const d = 40;
dirLight.shadow.camera.left = -d;
dirLight.shadow.camera.right = d;
dirLight.shadow.camera.top = d;
dirLight.shadow.camera.bottom = -d;
scene.add(dirLight);

// Entrada
const input = new InputManager();

// Construcción de la Isla Retoño (Isla Sandbox Flotante)
const islandGroup = new THREE.Group();
const islandGeo = new THREE.CylinderGeometry(35, 20, 14, 32);
const islandMat = new THREE.MeshStandardMaterial({
  color: new THREE.Color('hsl(150, 45%, 32%)'),
  roughness: 0.8,
  metalness: 0.1
});
const islandMesh = new THREE.Mesh(islandGeo, islandMat);
islandMesh.position.y = -7;
islandMesh.receiveShadow = true;
islandGroup.add(islandMesh);

// Mesetas escalonadas para probar plataformeo y estelas
const plateauGeo1 = new THREE.BoxGeometry(10, 4, 10);
const plateauMat = new THREE.MeshStandardMaterial({ color: 'hsl(140, 40%, 38%)', roughness: 0.9 });
const plateau1 = new THREE.Mesh(plateauGeo1, plateauMat);
plateau1.position.set(-14, 2, -10);
plateau1.castShadow = true;
plateau1.receiveShadow = true;
islandGroup.add(plateau1);

const plateauGeo2 = new THREE.BoxGeometry(8, 8, 8);
const plateau2 = new THREE.Mesh(plateauGeo2, plateauMat);
plateau2.position.set(16, 4, -12);
plateau2.castShadow = true;
plateau2.receiveShadow = true;
islandGroup.add(plateau2);

scene.add(islandGroup);

// Plano de Agua de la Laguna Estacional
const waterGeo = new THREE.CylinderGeometry(14, 14, 1, 32);
const waterMat = new THREE.MeshStandardMaterial({
  color: new THREE.Color('hsl(180, 80%, 40%)'),
  transparent: true,
  opacity: 0.65,
  roughness: 0.1,
  metalness: 0.2
});
const waterMesh = new THREE.Mesh(waterGeo, waterMat);
waterMesh.position.set(0, -0.2, 10);
scene.add(waterMesh);

// Sistema de Temporadas (Seca vs Lluvias)
let isRainSeason = false;
let targetWaterY = -0.2;
const seasonBtn = document.getElementById('season-toggle-btn');
const seasonName = document.getElementById('season-name');
const seasonIcon = document.getElementById('season-icon');

function toggleSeason() {
  isRainSeason = !isRainSeason;
  audioManager.playSeasonChangeSound(isRainSeason);

  if (isRainSeason) {
    targetWaterY = 2.8; // Sube el agua inundando senderos bajos
    seasonName.textContent = 'Estación Lluviosa';
    seasonIcon.textContent = '🌧️';
    scene.fog.color.set('hsl(210, 35%, 22%)');
    renderer.setClearColor('hsl(210, 35%, 22%)');
  } else {
    targetWaterY = -0.2;
    seasonName.textContent = 'Estación Seca';
    seasonIcon.textContent = '☀️';
    scene.fog.color.set('hsl(238, 45%, 16%)');
    renderer.setClearColor('hsl(238, 45%, 16%)');
  }
}
seasonBtn.addEventListener('click', toggleSeason);

// Construcción del Modelo Procedural de QUINDI (Colibrí Antropomorfo)
const quindiGroup = new THREE.Group();

// Cuerpo (Gota invertida suave)
const bodyGeo = new THREE.ConeGeometry(0.55, 1.3, 16);
bodyGeo.rotateX(Math.PI);
const bodyMat = new THREE.MeshStandardMaterial({
  color: new THREE.Color('hsl(172, 65%, 45%)'), // Verde turquesa iridiscente
  roughness: 0.35,
  metalness: 0.3
});
const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
bodyMesh.castShadow = true;
quindiGroup.add(bodyMesh);

// Gorguera Luminosa (Garganta coral / medidor diegético de néctar)
const throatGeo = new THREE.SphereGeometry(0.3, 16, 16);
const throatMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('hsl(8, 85%, 64%)') });
const throatMesh = new THREE.Mesh(throatGeo, throatMat);
throatMesh.position.set(0, 0.25, 0.32);
quindiGroup.add(throatMesh);

// Pico de Aguja Curvo
const beakGeo = new THREE.CylinderGeometry(0.02, 0.08, 1.1, 8);
beakGeo.rotateX(Math.PI / 2);
const beakMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.2 });
const beakMesh = new THREE.Mesh(beakGeo, beakMat);
beakMesh.position.set(0, 0.3, 0.85);
quindiGroup.add(beakMesh);

// Alas
const wingGeo = new THREE.BoxGeometry(1.2, 0.06, 0.4);
const wingMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('hsl(172, 75%, 35%)'), roughness: 0.4 });
const leftWing = new THREE.Mesh(wingGeo, wingMat);
leftWing.position.set(-0.7, 0.2, -0.1);
const rightWing = new THREE.Mesh(wingGeo, wingMat);
rightWing.position.set(0.7, 0.2, -0.1);
quindiGroup.add(leftWing);
quindiGroup.add(rightWing);

// Plumas Caudales Dobles (Silfo coludo)
const tailGeo = new THREE.CylinderGeometry(0.04, 0.01, 1.8, 6);
tailGeo.rotateX(-0.4);
const tailMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('hsl(172, 85%, 40%)') });
const leftTail = new THREE.Mesh(tailGeo, tailMat);
leftTail.position.set(-0.15, -0.8, -0.4);
const rightTail = new THREE.Mesh(tailGeo, tailMat);
rightTail.position.set(0.15, -0.8, -0.4);
quindiGroup.add(leftTail);
quindiGroup.add(rightTail);

quindiGroup.position.set(0, 3, 0);
scene.add(quindiGroup);

// Estado de Quindi
const state = {
  pos: quindiGroup.position,
  vel: new THREE.Vector3(0, 0, 0),
  speed: 12,
  nectar: 100,
  maxNectar: 100,
  isGrounded: false,
  isHovering: false,
  dashCooldown: 0,
  reverseCooldown: 0,
  amberCount: 0,
  chaquiraCount: 0
};

// Gotas de Ámbar Coleccionables (3 repartidas en la isla)
const ambers = [];
const amberLocations = [
  new THREE.Vector3(-14, 5.5, -10),
  new THREE.Vector3(16, 9.5, -12),
  new THREE.Vector3(0, 3.5, 12)
];

const amberGeo = new THREE.OctahedronGeometry(0.7, 1);
const amberMat = new THREE.MeshStandardMaterial({
  color: new THREE.Color('hsl(42, 95%, 58%)'),
  emissive: new THREE.Color('hsl(42, 95%, 45%)'),
  emissiveIntensity: 0.6,
  roughness: 0.1,
  metalness: 0.5
});

amberLocations.forEach((loc) => {
  const m = new THREE.Mesh(amberGeo, amberMat);
  m.position.copy(loc);
  m.castShadow = true;
  scene.add(m);
  ambers.push(m);
});

// Sistema de Estela de Polen (Trepadora Ámbar)
const trailPoints = [];
const trailMaxPoints = 120;
const trailMat = new THREE.MeshStandardMaterial({
  color: new THREE.Color('hsl(42, 95%, 58%)'),
  roughness: 0.4,
  metalness: 0.1
});
const trailBoxes = [];

// Subzona de Totumo con puzle lineal
const totumoChallenge = createTotumoChallenge(scene);
const staticColliders = [plateau1, plateau2, ...totumoChallenge.colliders];
const _box = new THREE.Box3();
let chaquiraCount = 0;

function getGroundHeightAt(pos) {
  let groundY = 1.0; // Suelo base de Isla Retoño
  const allColliders = [...staticColliders, ...trailBoxes.map((t) => t.mesh)];
  for (const mesh of allColliders) {
    _box.setFromObject(mesh);
    if (
      pos.x >= _box.min.x - 0.35 &&
      pos.x <= _box.max.x + 0.35 &&
      pos.z >= _box.min.z - 0.35 &&
      pos.z <= _box.max.z + 0.35 &&
      pos.y >= _box.max.y - 0.4
    ) {
      groundY = Math.max(groundY, _box.max.y + 0.65);
    }
  }
  return groundY;
}

// Cargar progreso guardado
loadProgress().then((saved) => {
  if (!saved) return;
  if (typeof saved.chaquiraCount === 'number') {
    chaquiraCount = saved.chaquiraCount;
    const el = document.getElementById('chaquira-count');
    if (el) el.textContent = String(chaquiraCount);
  }
  if (saved.totumoCompleted) {
    totumoChallenge.setCompleted();
  }
});

// Bucle de Animación y Física
let clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);

  // Entrada de movimiento
  const move = input.getMovementVector();
  const forward = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), camera.rotation.y);
  const right = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), camera.rotation.y);
  const dir = new THREE.Vector3()
    .addScaledVector(right, move.x)
    .addScaledVector(forward, -move.z);

  // Fricción horizontal
  state.vel.x *= 0.88;
  state.vel.z *= 0.88;

  if (dir.lengthSq() > 0.01) {
    state.vel.x += dir.x * state.speed * dt * 4;
    state.vel.z += dir.z * state.speed * dt * 4;
    quindiGroup.rotation.y = Math.atan2(state.vel.x, state.vel.z);
  }

  // Gravedad y Salto / Planeo con colisiones poligonales/Box3
  const groundY = getGroundHeightAt(state.pos);
  const onGround = state.pos.y <= groundY + 0.05 && state.vel.y <= 0;
  state.isGrounded = onGround;

  if (onGround) {
    state.pos.y = groundY;
    state.vel.y = Math.max(0, state.vel.y);
    state.nectar = Math.min(state.maxNectar, state.nectar + 60 * dt); // Recarga en tierra
  } else {
    // Si mantiene espacio en el aire -> Vuelo estacionario / Planeo
    if (input.isDown('Space') && state.nectar > 0) {
      state.isHovering = true;
      state.vel.y = -1.2; // Caída planeada suave
      state.nectar = Math.max(0, state.nectar - 28 * dt);
    } else {
      state.isHovering = false;
      state.vel.y -= 26 * dt; // Gravedad
    }
  }

  // Salto inicial
  if (input.isJustPressed('Space') && onGround) {
    state.vel.y = 11;
  }

  // Dardo Aéreo (Shift)
  state.dashCooldown = Math.max(0, state.dashCooldown - dt);
  if (input.isJustPressed('ShiftLeft') && state.dashCooldown === 0) {
    audioManager.playDartSound();
    state.vel.x *= 2.4;
    state.vel.z *= 2.4;
    if (!onGround) state.vel.y = 4.5;
    state.dashCooldown = 0.8;
  }

  // REVERSA (Tecla Q: Inversión instantánea del vector de velocidad sin anular magnitud)
  state.reverseCooldown = Math.max(0, state.reverseCooldown - dt);
  if (input.isJustPressed('KeyQ') && state.reverseCooldown === 0) {
    audioManager.playReverseSound();
    state.vel.x = -state.vel.x * 1.1;
    state.vel.z = -state.vel.z * 1.1;
    state.vel.y = Math.max(2, -state.vel.y * 0.8);
    quindiGroup.rotation.y += Math.PI;
    state.reverseCooldown = 0.5;
  }

  // Tecla C: Alternar Temporada
  if (input.isJustPressed('KeyC')) {
    toggleSeason();
  }

  // Aplicar posición
  state.pos.x += state.vel.x * dt;
  state.pos.y += state.vel.y * dt;
  state.pos.z += state.vel.z * dt;

  // Aleteo rápido de alas
  const wingSpeed = state.isHovering ? 50 : 25;
  leftWing.rotation.z = Math.sin(clock.getElapsedTime() * wingSpeed) * 0.5;
  rightWing.rotation.z = -Math.sin(clock.getElapsedTime() * wingSpeed) * 0.5;

  // Actualizar zumbido de audio
  const horizSpeed = Math.hypot(state.vel.x, state.vel.z);
  audioManager.updateWingsHum(Math.min(1, horizSpeed / 15));

  // Animación suave de agua estacional
  waterMesh.position.y += (targetWaterY - waterMesh.position.y) * 2 * dt;

  // Animación y recolección de Gotas de Ámbar
  ambers.forEach((amber, idx) => {
    if (!amber.visible) return;
    amber.rotation.y += 1.8 * dt;
    amber.rotation.x += 0.8 * dt;

    if (state.pos.distanceTo(amber.position) < 1.6) {
      amber.visible = false;
      state.amberCount++;
      audioManager.playAmberCollectedSound();
      document.getElementById('amber-count').textContent = `${state.amberCount} / 3`;
      saveProgress({
        amberCount: state.amberCount,
        chaquiraCount,
        totumoCompleted: totumoChallenge.isCompleted(),
        isRainSeason
      });
    }
  });

  // Actualizar subzona de Totumo
  totumoChallenge.update(
    dt,
    state.pos,
    () => audioManager.playAmberCollectedSound(),
    () => {
      chaquiraCount += 10;
      const el = document.getElementById('chaquira-count');
      if (el) el.textContent = String(chaquiraCount);
      audioManager.playAmberCollectedSound();
      saveProgress({
        amberCount: state.amberCount,
        chaquiraCount,
        totumoCompleted: true,
        isRainSeason
      });
    }
  );

  // Generación continua de Estela de Polen (Trepadora Ámbar)
  if (horizSpeed > 2 && trailBoxes.length < 40) {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.15, 0.7), trailMat);
    box.position.copy(state.pos).add(new THREE.Vector3(0, -0.5, 0));
    box.rotation.y = quindiGroup.rotation.y;
    scene.add(box);
    trailBoxes.push({ mesh: box, life: 6.0 });
  }

  for (let i = trailBoxes.length - 1; i >= 0; i--) {
    trailBoxes[i].life -= dt;
    if (trailBoxes[i].life <= 0) {
      scene.remove(trailBoxes[i].mesh);
      trailBoxes.splice(i, 1);
    }
  }

  // Cámara seguidora suave (Third-person camera)
  const camTarget = state.pos.clone().add(new THREE.Vector3(0, 1.2, 0));
  const camOffset = new THREE.Vector3(0, 4.5, 11);
  camera.position.lerp(state.pos.clone().add(camOffset), 0.08);
  camera.lookAt(camTarget);

  // Actualizar HUD
  document.getElementById('nectar-bar-fill').style.width = `${(state.nectar / state.maxNectar) * 100}%`;
  renderer.render(scene, camera);
}

// Redimensión
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Iniciar al primer clic para desbloquear Web Audio en navegadores
window.addEventListener('click', () => {
  audioManager.init();
}, { once: true });

animate();
