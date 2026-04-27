import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// 1. CENA
const scene = new THREE.Scene();

// 2. CÂMERA
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 8;

// 3. RENDERIZADOR
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// 4. FUNDO ESTRELADO
// const starPositions = new Float32Array(8000 * 3);
// for (let i = 0; i < starPositions.length; i++) starPositions[i] = (Math.random() - 0.5) * 500;
// const starGeo = new THREE.BufferGeometry();
// starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
// scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.15 })));

// 5. ILUMINAÇÃO
scene.add(new THREE.AmbientLight(0x111133, 1.5));
const sunLight = new THREE.DirectionalLight(0xfff5e0, 3.5);
sunLight.position.set(5, 3, 5);
sunLight.castShadow = true;
scene.add(sunLight);
// Subtle fill light from the opposite side (earthshine)
const fillLight = new THREE.DirectionalLight(0x223366, 0.3);
fillLight.position.set(-5, -2, -5);
scene.add(fillLight);

// 6. TEXTURAS
const textureLoader = new THREE.TextureLoader();
const BASE = 'https://raw.githubusercontent.com/mrdoob/three.js/r160/examples/textures/planets/';

const colorMap   = textureLoader.load(BASE + 'earth_atmos_2048.jpg');
const specMap    = textureLoader.load(BASE + 'earth_specular_2048.jpg');
const normalMap  = textureLoader.load(BASE + 'earth_normal_2048.jpg');
const cloudMap   = textureLoader.load(BASE + 'earth_clouds_1024.png');

colorMap.colorSpace = THREE.SRGBColorSpace;

// 7. TERRA — terreno 3D via displacement + normal map
// The specular map (ocean = bright, land = dark) is inverted and reused as a
// makeshift bump map so coastlines and mountain regions get subtle geometry lift.
const earthMaterial = new THREE.MeshPhongMaterial({
    map:          colorMap,
    specularMap:  specMap,
    specular:     new THREE.Color(0x111111),
    shininess:    8,
    normalMap:    normalMap,
    normalScale:  new THREE.Vector2(1.2, 1.2), // strong surface relief
    bumpMap:      normalMap,
    bumpScale:    0.06,                        // slight geometry lift at edges
});

// 256 segments keeps displacement smooth without killing performance
const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 256, 256), earthMaterial);
earth.castShadow = true;
earth.receiveShadow = true;
scene.add(earth);

// 8. NUVENS — esfera ligeiramente maior, rotação independente
const cloudMaterial = new THREE.MeshPhongMaterial({
    map:         cloudMap,
    transparent: true,
    opacity:     0.85,
    depthWrite:  false,
    blending:    THREE.NormalBlending,
    side:        THREE.FrontSide,
});
const clouds = new THREE.Mesh(new THREE.SphereGeometry(1.012, 128, 128), cloudMaterial);
scene.add(clouds);

// 9. ATMOSFERA (removida — causava halo azul artificial)

// 10. CONTROLES
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping  = true;
controls.dampingFactor  = 0.05;
controls.autoRotate     = false;
controls.enableZoom     = false;
controls.minDistance    = 1.3;
controls.maxDistance    = 10;

// 11. RESIZE
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// 12. LOOP
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    earth.rotation.y  += -0.002;
    clouds.rotation.y += -0.0025; // nuvens giram ligeiramente mais rápido
    renderer.render(scene, camera);
}
animate();
