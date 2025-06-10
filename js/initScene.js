import { createChair } from "./createProduct.js";
import { setupLighting } from "./addLighting.js";
import { setupInteraction } from "./userInteractions.js";
import { initAnimation } from "./cameraAnimation.js";

// Initialize scene, camera, and renderer
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf5f5f5);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 2, 5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// Create chair and add to scene
const chair = createChair(scene);

// Set up lighting
setupLighting(scene);

// Set up interaction
const controls = setupInteraction(camera, renderer.domElement, chair, scene);

// Initialize animation loop
initAnimation(renderer, scene, camera, controls);
