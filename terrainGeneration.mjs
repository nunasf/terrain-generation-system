// Imports 
import * as THREE from 'https://unpkg.com/three@0.124.0/build/three.module.js';
import { Noise } from 'noisejs';

// Setting the size of the terrain
let TERRAIN_SIZE = 10;

// Exporting the resolution of the terrain
export let TERRAIN_RESOLUTION = 100;

// Creating a new noise object with a random seed
export let noise = new Noise(Math.random());

// Exporting the noise scale and amplitude
export let noiseScale = 1;
export let noiseAmplitude = 1;

// Function to create a material for the terrain
export function createTerrainMaterial() {
    return new THREE.MeshPhongMaterial({ color : 0x71b8e6, shininess: 10, side: THREE.DoubleSide });
}

// Function to create a mesh for the terrain
export function createTerrainMesh(geometry, material) {
    const terrainMesh = new THREE.Mesh(geometry, material);
    terrainMesh.rotation.x = -Math.PI / 2;
    return terrainMesh;
}

// Function to create the geometry of the terrain
export function createTerrainGeometry() {
    return new THREE.PlaneGeometry(TERRAIN_SIZE, TERRAIN_SIZE, TERRAIN_RESOLUTION, TERRAIN_RESOLUTION);
}


// Function to generate the terrain using Perlin noise
export function generateTerrain(geometry, noise, noisescale, noiseAmplitude) {
    for (let i = 0; i <= TERRAIN_RESOLUTION; i++) {
        for (let j = 0; j <= TERRAIN_RESOLUTION; j++) {
            const vertex = geometry.vertices[i * (TERRAIN_RESOLUTION + 1) + j];
            const x = (i / TERRAIN_RESOLUTION) * noisescale;
            const y = (j / TERRAIN_RESOLUTION) * noisescale;
            const elevation = noise.perlin2(x, y) * noiseAmplitude;
            vertex.z = elevation;
        }
    }
}

// Function to smooth the terrain by averaging the height of each vertex with its neighbors
export function smoothTerrain(geometry) {
    for (let i = 1; i < TERRAIN_RESOLUTION; i++) {
        for (let j = 1; j < TERRAIN_RESOLUTION; j++) {
            const vertex = geometry.vertices[i * (TERRAIN_RESOLUTION + 1) + j];
            const vertexLeft = geometry.vertices[i * (TERRAIN_RESOLUTION + 1) + (j - 1)];
            const vertexRight = geometry.vertices[i * (TERRAIN_RESOLUTION + 1) + (j + 1)];
            const vertexAbove = geometry.vertices[(i - 1) * (TERRAIN_RESOLUTION + 1) + j];
            const vertexBelow = geometry.vertices[(i + 1) * (TERRAIN_RESOLUTION + 1) + j];
            vertex.z = (vertex.z + vertexLeft.z + vertexRight.z + vertexAbove.z + vertexBelow.z) / 5;
        }
    }
    // Indicating that the vertices of the geometry need to be updated
    geometry.verticesNeedUpdate = true;
}
