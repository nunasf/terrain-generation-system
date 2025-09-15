// Imports 
import * as THREE from 'https://unpkg.com/three@0.124.0/build/three.module.js';
import { updateSunPosition, sunParameters } from './skySphere.mjs';

// Scene, camera, and renderer setup
export let scene = new THREE.Scene(); // Create a new scene
export let camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 1000); // Create a perspective camera
export let renderer = new THREE.WebGLRenderer({antialias: true}); // Create a WebGL renderer
renderer.setSize(window.innerWidth, window.innerHeight); // Set the size of the renderer
renderer.shadowMap.enabled = true; // Enable shadow mapping
renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Set the type of shadow mapping

// Set the camera position
camera.position.set(5, 10, 10);
camera.lookAt(0, 0, 0); // Make the camera look at the origin

// Append the renderer to the DOM
document.getElementById('container').appendChild(renderer.domElement);

// Function to handle window resize events
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight; // Update the camera aspect ratio
    camera.updateProjectionMatrix(); // Update the camera projection matrix
    renderer.setSize(window.innerWidth, window.innerHeight); // Resize the renderer
}

// Add an event listener for window resize events
window.addEventListener('resize', onWindowResize);

// Function to animate the scene
export function animate(yellowSun) {
    requestAnimationFrame(() => animate(yellowSun)); // Request the next animation frame

    if (sunParameters.rotateSun) {
        sunParameters.currentAngle += 0.01; // Increment the current angle
        updateSunPosition(sunParameters.currentAngle, yellowSun); // Update the sun position
    }

    renderer.render(scene, camera); // Render the scene
}