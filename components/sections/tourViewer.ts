import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export async function createViewer(canvas: HTMLCanvasElement, onStop: () => void, onProgress: (percent: number) => void) {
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

  let frame = 0;
  function stop() {
    if (!frame) return;
    cancelAnimationFrame(frame);
    frame = 0;
    onStop();
  }

  function zoom(factor: number) {
    stop();
    camera.position.sub(controls.target).multiplyScalar(factor).add(controls.target);
    controls.update();
  }

  function play() {
    const offset = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
    // Relative azimuth, distance and elevation around the house.
    const path = [
      [0, offset.radius, Math.PI / 2 - offset.phi],
      [0.8, 13, 0.2], [1.6, 17, 0.4], [Math.PI, 18, 0.55],
      [4.7, 16, 0.3], [5.7, 12, 0.1], [2 * Math.PI, 14, 0.18],
    ];
    const start = performance.now();
    function step(time: number) {
      const t = THREE.MathUtils.clamp((time - start) / 2600, 0, path.length - 1);
      const i = Math.min(Math.floor(t), path.length - 2);
      const ease = THREE.MathUtils.smoothstep(t - i, 0, 1);
      const [angle, radius, elevation] = path[i].map((value, j) =>
        THREE.MathUtils.lerp(value, path[i + 1][j], ease)
      );
      camera.position.setFromSphericalCoords(radius, Math.PI / 2 - elevation, offset.theta + angle)
        .add(controls.target);
      controls.update();
      if (t < path.length - 1) frame = requestAnimationFrame(step);
      else stop();
    }
    frame = requestAnimationFrame(step);
  }

  function dispose() {
    cancelAnimationFrame(frame);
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
    const model = await new GLTFLoader().loadAsync("/assets/tasikmadu.glb", ({ loaded, total }) => {
      // Reserve the last 5% for parsing and the first rendered frame.
      if (total) onProgress(Math.min(95, Math.floor(95 * loaded / total)));
    });
    scene.add(model.scene);
    show(0);
    resize();
    controls.addEventListener("change", render);
    observer.observe(canvas);
    controls.addEventListener("start", stop);
    return { show, dispose, play, stop, zoom };
  } catch (error) {
    dispose();
    throw error;
  }
}
