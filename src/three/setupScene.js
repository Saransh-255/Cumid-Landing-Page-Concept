import * as THREE from 'three';

/**
 * Initializes the Three.js scene, camera, renderer, lighting rig, and floor shadow.
 * Optimized for butter-smooth 60-120fps performance across Apple Silicon & mobile devices.
 */
export const calculateCameraZ = (aspect) => {
  if (aspect >= 1.25) return 8.0;
  return 8.0 * (1.25 / Math.max(aspect, 0.45));
};

export function setupScene(container) {
  const scene = new THREE.Scene();

  const width = container.clientWidth;
  const height = container.clientHeight;
  const aspect = width / Math.max(height, 1);

  const camera = new THREE.PerspectiveCamera(35, aspect, 0.1, 100);
  camera.position.set(0, 0, calculateCameraZ(aspect));

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
    stencil: false,
    depth: true,
  });
  renderer.setSize(width, height);
  // Cap at 1.5 to maintain retina crispness while saving ~44% fragment shader workload vs 2.0+
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap; // Clean, high-performance filtered shadows
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  // Prevent trackpad / touch gesture fighting with WebGL rendering
  renderer.domElement.style.touchAction = 'none';
  container.appendChild(renderer.domElement);

  // Minimal Lighting Rig
  const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
  scene.add(ambientLight);

  const cameraFill = new THREE.DirectionalLight(0xffffff, 0.4);
  cameraFill.position.set(0, 1, 8);
  scene.add(cameraFill);

  const keySpot = new THREE.SpotLight(0xffffff, 3.8);
  keySpot.position.set(3.5, 7, 7);
  keySpot.angle = Math.PI / 3.8;
  keySpot.penumbra = 0.55;
  keySpot.castShadow = true;
  keySpot.shadow.mapSize.width = 1024;
  keySpot.shadow.mapSize.height = 1024;
  keySpot.shadow.bias = -0.0001;
  scene.add(keySpot);

  const rimLight = new THREE.DirectionalLight(0xe8eef8, 1.2);
  rimLight.position.set(-5, 3, -3);
  scene.add(rimLight);

  const softFill = new THREE.DirectionalLight(0xffffff, 1.0);
  softFill.position.set(0, -3, 4);
  scene.add(softFill);

  // Floor shadow receiver on beige
  const floorGeo = new THREE.PlaneGeometry(35, 35);
  const floorMat = new THREE.ShadowMaterial({ opacity: 0.13 });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -2.3;
  floor.receiveShadow = true;
  scene.add(floor);

  const notepadsGroup = new THREE.Group();
  scene.add(notepadsGroup);

  const handleResize = () => {
    if (!container || !renderer || !camera) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    const asp = w / Math.max(h, 1);
    camera.aspect = asp;
    camera.position.z = calculateCameraZ(asp);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  };

  window.addEventListener('resize', handleResize);

  const dispose = () => {
    window.removeEventListener('resize', handleResize);
    if (renderer.domElement && renderer.domElement.parentNode) {
      renderer.domElement.parentNode.removeChild(renderer.domElement);
    }
    renderer.dispose();
  };

  return {
    scene,
    camera,
    renderer,
    notepadsGroup,
    dispose,
  };
}
