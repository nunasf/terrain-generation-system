// Imports
import * as THREE from 'https://unpkg.com/three@0.124.0/build/three.module.js';

// Object to hold sun parameters
export let sunParameters = {
    rotateSun: true, // Flag to control sun rotation
    currentAngle: 0 // Current angle of the sun
};

// Function to create the sun
export function createYellowSun() {
    // Creating a sphere geometry for the sun
    const SunGeometry = new THREE.SphereGeometry(1, 32, 32);
    // Creating a yellow material for the sun
    const SunMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
    // Creating the sun mesh
    const yellowSun = new THREE.Mesh(SunGeometry, SunMaterial);
    // Setting the initial position of the sun
    yellowSun.position.set(0, 10, 10);
    // Creating a point light at the sun's position
    const SunLight = new THREE.PointLight(0xFBFF00, 5, 12);
    // Adding the light to the sun mesh
    yellowSun.add(SunLight);
    // Setting the position of the light
    SunLight.position.set(0, 0, 0);
    // Returning the sun mesh
    return yellowSun;
}

// Function to update the sun's position
export function updateSunPosition(currentAngle, yellowSun) {
    // Defining the center of the sun's orbit
    const center = new THREE.Vector3(0, 0, 0);
    // Defining the radius of the sun's orbit
    const radius = 10;
    // Incrementing the current angle
    currentAngle += 0.009;
    // Calculating the new x and z positions of the sun
    const SunX = center.x + radius * Math.cos(currentAngle);
    const SunZ = center.z + radius * Math.sin(currentAngle);
    // Setting the new position of the sun
    yellowSun.position.set(SunX, 5, SunZ);

    // Returning the updated angle
    return currentAngle;
}

// Function to toggle the sun's rotation
export function toggleSun(sunParameters, yellowSun) {
    // Toggling the rotateSun flag
    sunParameters.rotateSun = !sunParameters.rotateSun;
    // If the sun is not rotating
    if (!sunParameters.rotateSun) {
        // Defining the center of the sun's orbit
        const center = new THREE.Vector3(0, 0, 0);
        // Getting the current position of the sun
        const currentPosition = yellowSun.position.clone();
        // Calculating the current angle of the sun
        sunParameters.currentAngle = Math.atan2(currentPosition.z - center.z, currentPosition.x - center.x);
    }
    // Returning the updated sun parameters
    return sunParameters;
}