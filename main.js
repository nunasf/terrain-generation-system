/*
** UC: 21020 - Computacao Grafica
** E-folio B 2023-24
**
** Aluno: 1903109 - Nuno Figueiredo
*/

// Imports
import * as THREE from 'https://unpkg.com/three@0.124.0/build/three.module.js';
import { scene, camera, renderer, animate } from './rendering.mjs';
import { createTerrainGeometry, createTerrainMaterial, createTerrainMesh } from './terrainGeneration.mjs';
import { initializeKeyPressHandlers, initializeGui, initializeControls } from './uiControls.mjs';
import { createYellowSun, sunParameters } from './skySphere.mjs';
import { terrainParameters } from './terrainCustomization.mjs';

// Setting up the terrain by creating geometry, material and mesh, then adding it to the scene
const geometry = createTerrainGeometry();
const material = createTerrainMaterial();
const terrainMesh = createTerrainMesh(geometry, material);
scene.add(terrainMesh);

// Initializing controls for camera and renderer
initializeControls(camera, renderer);

// Creating a yellow sun and adding it to the scene
const yellowSun = createYellowSun();
scene.add(yellowSun);

// Setting up ambient light and adding it to the scene
const ambientLight = new THREE.AmbientLight(0xF8F8F5);
scene.add(ambientLight);

// Starting the animation
animate(yellowSun);

// Initializing GUI with terrain parameters, material, and geometry
let gui = initializeGui(terrainParameters, material, geometry);

// Initializing key press handlers and toggling sun
initializeKeyPressHandlers(sunParameters, yellowSun, terrainParameters, geometry, gui);
