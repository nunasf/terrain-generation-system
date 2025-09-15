// Imports
import { generateTerrain, smoothTerrain, TERRAIN_RESOLUTION } from './terrainGeneration.mjs';

// Exporting an object that holds parameters for terrain customization
export let terrainParameters = { 
    noiseScaleAndAmplitude: 0, // Parameter for noise scale and amplitude
    color: 0x71b8e6              // Parameter for color
};

// Function to update the color of the terrain
export function updateTerrainColor(material, terrainColor) {
    material.color.set(terrainColor.color); // Set the color of the material to the color in terrainColor
}

// Function to update the terrain
export function updateTerrain(noiseScale, noiseAmplitude, noise, geometry, terrainParameters) {
    const combinedValue = terrainParameters.noiseScaleAndAmplitude; // Get the combined value of noise scale and amplitude
    noiseScale = combinedValue; // Set noise scale to the combined value
    noiseAmplitude = combinedValue; // Set noise amplitude to the combined value
    generateTerrain(geometry, noise, noiseScale, noiseAmplitude); // Generate the terrain
    smoothTerrain(geometry); // Smooth the terrain
}

// Function to update the terrain parameters
export function updateTerrainParameters(params, terrainParameters, noiseScale, noiseAmplitude, noise, geometry, gui) {
    terrainParameters.noiseScaleAndAmplitude = params.noiseScaleAndAmplitude; // Update the noise scale and amplitude
    updateTerrain(noiseScale, noiseAmplitude, noise, geometry, terrainParameters); // Update the terrain
    gui.updateDisplay(); // Update the GUI display

    return terrainParameters; // Return the updated terrain parameters
}

// Function to randomize the terrain
export function randomizeTerrain(geometry, noise, terrainParameters, gui) {
    const minScaleAndAmplitude = 0; // Minimum scale and amplitude
    const maxScaleAndAmplitude = 4; // Maximum scale and amplitude
    // Generate a random scale and amplitude within the range
    const randomScaleAndAmplitude = Math.random() * (maxScaleAndAmplitude - minScaleAndAmplitude) + minScaleAndAmplitude;
    // Loop through each vertex of the geometry
    for (let i = 0; i <= TERRAIN_RESOLUTION; i++) {
        for (let j = 0; j <= TERRAIN_RESOLUTION; j++) {
            const vertex = geometry.vertices[i * (TERRAIN_RESOLUTION + 1) + j]; // Get the current vertex
            const x = (i / TERRAIN_RESOLUTION) * 3; // Calculate x coordinate
            const y = (j / TERRAIN_RESOLUTION) * 3; // Calculate y coordinate
            vertex.z = noise.perlin2(x, y) * randomScaleAndAmplitude; // Update the z coordinate of the vertex based on the noise function
        }
    }
    smoothTerrain(geometry); // Smooth the terrain
    geometry.verticesNeedUpdate = true; // Indicate that the vertices of the geometry need to be updated
    terrainParameters.noiseScaleAndAmplitude = randomScaleAndAmplitude; // Update the noise scale and amplitude in the terrain parameters
    gui.updateDisplay(); // Update the GUI display
}