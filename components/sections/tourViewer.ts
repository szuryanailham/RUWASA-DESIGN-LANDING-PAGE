import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export async function createViewer(canvas: HTMLCanvasElement, progress: (percent: number) => void) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setClearColor(0xe5ebee);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.02, 120);
  const sun = new THREE.DirectionalLight(0xfff4dd, 2);
  sun.position.set(4, 8, 6);
  scene.add(sun, new THREE.HemisphereLight(0xffffff, 0xfff3e8, 2.2));
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  const render = () => renderer.render(scene, camera);
  const observer = new ResizeObserver(resize);
  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  }

  function show(index: number) {
    const inside = index !== 0;
    camera.fov = inside ? 78 : 50;
    camera.updateProjectionMatrix();
    controls.minDistance = inside ? 0.01 : 4;
    controls.maxDistance = inside ? 0.01 : 23;
    controls.maxPolarAngle = inside ? Math.PI : Math.PI / 2;
    controls.rotateSpeed = inside ? -0.45 : 0.6;
    controls.enableZoom = !inside;
    // Orbit around the eye point for interior views, keeping the viewer in the room.
    if (index === 1) {
      controls.target.set(6.3, 1.5, -63.2);
      camera.position.set(6.298, 1.502, -63.19);
    } else if (index === 2) {
      controls.target.set(5.25, 1.5, -64.9);
      camera.position.set(5.256, 1.503, -64.892);
    } else if (index === 3) {
      controls.target.set(6.2, 1.5, -68);
      camera.position.set(6.205, 1.502, -67.99);
    } else {
      controls.target.set(5.7, 2.8, -63);
      camera.position.set(7.8, 4.1, -51);
    }
    controls.update();
  }

  function dispose() {
    observer.disconnect();
    controls.dispose();
    scene.traverse((mesh) => {
      if (!(mesh instanceof THREE.Mesh)) return;
      mesh.geometry.dispose();
      const material = mesh.material;
      material.map?.dispose();
      material.dispose();
    });
    renderer.dispose();
  }

  try {
    const model = await new GLTFLoader().loadAsync("/assets/tasikmadu.glb", (event) => {
      if (event.total) progress(Math.min(100, Math.floor(event.loaded / event.total * 100)));
    });
    scene.add(model.scene);
    show(0);
    resize();
    controls.addEventListener("change", render);
    observer.observe(canvas);
    return { show, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
