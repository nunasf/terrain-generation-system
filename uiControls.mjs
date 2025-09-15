// Imports
import { OrbitControls } from 'https://unpkg.com/three@0.124.0/examples/jsm/controls/OrbitControls.js';
import { GUI } from 'https://cdn.skypack.dev/dat.gui';
import { updateTerrainColor, updateTerrain, updateTerrainParameters, randomizeTerrain } from './terrainCustomization.mjs';
import { toggleSun } from './skySphere.mjs';
import { noise, noiseScale, noiseAmplitude } from './terrainGeneration.mjs'

// Function to initialize controls
export function initializeControls(camera, renderer) {
    // Creating new OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    
    // Setting max polar angle
    controls.maxPolarAngle = Math.PI / 2 - 0.05;

    // Return the created controls
    return controls;
}

// Function to initialize key press handlers
export function initializeKeyPressHandlers(sunParameters, yellowSun, terrainParameters, geometry, gui) {
    // Adding event listener for keydown event
    document.addEventListener('keydown', (event) => {
         // If 'a' or 'A' is pressed, randomize terrain
        if (event.key === 'a' || event.key === 'A') {
            randomizeTerrain(geometry, noise, terrainParameters, gui);
        }
        // If 'r' or 'R' is pressed, reset terrain parameters
        else if (event.key === 'r' || event.key === 'R') {
            updateTerrainParameters({ noiseScaleAndAmplitude: 0}, terrainParameters, noiseScale, noiseAmplitude, noise, geometry, gui);
        } 
        // If 's' or 'S' is pressed, toggle sun
        else if (event.key === 's' || event.key === 'S') {
            toggleSun(sunParameters, yellowSun);
        } 
    });
}

// Function to initialize GUI
export function initializeGui(terrainParameters, material, geometry) {
    const gui = new GUI();

    gui.add(terrainParameters, 'noiseScaleAndAmplitude', 0, 4).onChange(() => {
        updateTerrain(noiseScale, noiseAmplitude, noise, geometry, terrainParameters);
    });

    gui.addColor(terrainParameters, 'color').onChange((colorValue) => {
        updateTerrainColor(material, { color: colorValue });
    });

    return gui;
}
