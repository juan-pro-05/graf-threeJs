import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// ===== Escena, cámara y render =====
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0d0f13); // fondo sobrio

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 0.6, 6);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// ===== Luces =====
const ambient = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambient);

const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 5, 5);
scene.add(dirLight);

// ===== Geometría base =====
const geometry = new THREE.BoxGeometry(1, 1, 1);

// Materiales (colores distintos)
const mat1 = new THREE.MeshStandardMaterial({ color: 0xffffff }); // verde (tu original)
const mat2 = new THREE.MeshStandardMaterial({ color: 0xd3d3d3 }); // naranja
const mat3 = new THREE.MeshStandardMaterial({ color: 0x333333 }); // azul

// ===== Cubos =====
const cube1 = new THREE.Mesh(geometry, mat1);
const cube2 = new THREE.Mesh(geometry, mat2);
const cube3 = new THREE.Mesh(geometry, mat3);

// Separarlos un poco en X
cube1.position.x = -2.2;
cube2.position.x = 0;
cube3.position.x = 2.2;

scene.add(cube1, cube2, cube3);

// ===== Velocidades y ejes =====
// Cambia estos valores si quieres otros ejes/velocidades.
// c1: rota en X e Y
// c2: rota en Y y Z
// c3: rota en X y Z (con signo diferente para variar el sentido)
const speed = {
  c1: { x: 0.010, y: 0.005 },
  c2: { y: 0.020, z: 0.0030 },
  c3: { x: -0.015, z: 0.070 }
};

// ===== Animación =====
renderer.setAnimationLoop(animate);

function animate() {
  // Cubo 1: X + Y
  cube1.rotation.x += speed.c1.x;
  cube1.rotation.y += speed.c1.y;

  // Cubo 2: Y + Z
  cube2.rotation.y += speed.c2.y;
  cube2.rotation.z += speed.c2.z;

  // Cubo 3: X + Z
  cube3.rotation.x += speed.c3.x;
  cube3.rotation.z += speed.c3.z;

  renderer.render(scene, camera);
}

// ===== Responsivo =====
window.addEventListener('resize', onResize, false);
function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
