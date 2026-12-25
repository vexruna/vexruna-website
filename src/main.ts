import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const root = document.querySelector("#model");

// Renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize(500, 500);
root.appendChild(renderer.domElement);

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

// Camera
const camera = new THREE.PerspectiveCamera( 75, 500/500 , 0.1, 1000 );
camera.aspect = 1/1;
camera.position.z = 3;

function resizeRendererToDisplaySize(renderer) {
  const canvas = renderer.domElement;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const needResize = canvas.width !== width || canvas.height !== height;
  if (needResize) {
    renderer.setSize(width, height, false);
  }
  return needResize;
}

function render(time) {
	time *= 0.001;
	if (resizeRendererToDisplaySize(renderer)) {
		const canvas = renderer.domElement;
		camera.aspect = canvas.clientWidth / canvas.clientHeight;
		camera.updateProjectionMatrix();
	}
}

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);

// Load GLB model
const loader = new GLTFLoader();
const card_url = '/assets/BusinessCard.glb';
let card;
loader.load(card_url, (gltf) => {
	card = gltf.scene;
	scene.add(card);
    card.scale.set(4, 4, 4);
	card.rotation.z = -90;

	card.traverse((child) => {
  if (child.isMesh) {
    child.material.metalness = 0;
    child.material.needsUpdate = true;
  }
});
},
undefined,
(error) => {
		console.error('BusinessCard did not load:', error);
	}
);

// Rotate card on World axis
const axis = new THREE.Vector3(0, 1, 0);
const angle = Math.PI / 2 * 0.005;

function animate() {
  requestAnimationFrame(animate);

  if (card) {
	card.rotateOnWorldAxis(axis, angle);
  }
  renderer.render(scene, camera);
}

animate();
