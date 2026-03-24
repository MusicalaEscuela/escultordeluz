import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// 1. ESCENA, CÁMARA Y RENDERIZADOR
const scene = new THREE.Scene();
scene.background = new THREE.Color('#050505');

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 2, 10);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true; // ¡Vital para nuestro juego de sombras!
renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Sombras suaves y elegantes
document.body.appendChild(renderer.domElement);

// Controles para poder mover la cámara con el ratón
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// 2. ILUMINACIÓN (El corazón del juego)
// Luz ambiental muy tenue para que las sombras no sean 100% negras
const ambientLight = new THREE.AmbientLight(0xffffff, 0.2); 
scene.add(ambientLight);

// Foco de luz principal que crea la sombra
const spotlight = new THREE.DirectionalLight(0xffffff, 2);
spotlight.position.set(5, 5, 5);
spotlight.castShadow = true; 
spotlight.shadow.mapSize.width = 1024; // Calidad de la sombra
spotlight.shadow.mapSize.height = 1024;
scene.add(spotlight);

// 3. LOS OBJETOS Y MATERIALES
// Material blanco mate y limpio para todos los objetos
const material = new THREE.MeshStandardMaterial({ 
    color: 0xdddddd,
    roughness: 0.8, // Aspecto de arcilla o papel
    metalness: 0.1
});

// La "Pared" o lienzo de fondo donde se proyecta la sombra
const wallGeometry = new THREE.PlaneGeometry(20, 20);
const wall = new THREE.Mesh(wallGeometry, material);
wall.position.set(0, 0, -3);
wall.receiveShadow = true; // La pared recibe la sombra
scene.add(wall);

// La pieza de arte abstracto (Un nudo toroidal)
const shapeGeometry = new THREE.TorusKnotGeometry(0.8, 0.2, 100, 16);
const shape = new THREE.Mesh(shapeGeometry, material);
shape.position.set(0, 0, 1);
shape.castShadow = true; // La figura proyecta la sombra
scene.add(shape);

// 4. ADAPTAR A LA PANTALLA
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// 5. BUCLE DE ANIMACIÓN
function animate() {
    requestAnimationFrame(animate);
    
    // Hacemos que la figura rote lentamente para ver cómo cambia la sombra
    shape.rotation.x += 0.005;
    shape.rotation.y += 0.005;
    
    controls.update();
    renderer.render(scene, camera);
}

animate();
