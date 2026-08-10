import * as THREE from 'three';

export function initHeroThreeScene() {
  const container = document.getElementById('hero-canvas-container');
  if (!container) return;

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) {
      showCSSFallback(container);
      return;
    }
  } catch (e) {
    showCSSFallback(container);
    return;
  }

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x07090D, 0.025);

  const camera = new THREE.PerspectiveCamera(
    42,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );
  camera.position.set(0, 1.6, 7.2);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  container.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
  scene.add(ambientLight);

  const mainLight = new THREE.DirectionalLight(0xffffff, 3.0);
  mainLight.position.set(0, 12, 8);
  mainLight.castShadow = true;
  mainLight.shadow.mapSize.width = 2048;
  mainLight.shadow.mapSize.height = 2048;
  scene.add(mainLight);

  const redAccentLeft = new THREE.PointLight(0xe63946, 3, 15);
  redAccentLeft.position.set(-4, 2, 2);
  scene.add(redAccentLeft);

  const redAccentRight = new THREE.PointLight(0xe63946, 3, 15);
  redAccentRight.position.set(4, 2, 2);
  scene.add(redAccentRight);

  const headlightLeft = new THREE.SpotLight(0xffffff, 8, 25, Math.PI / 5, 0.4);
  headlightLeft.position.set(-0.75, 0.55, 1.8);
  headlightLeft.target.position.set(-0.75, 0, 15);
  scene.add(headlightLeft);
  scene.add(headlightLeft.target);

  const headlightRight = new THREE.SpotLight(0xffffff, 8, 25, Math.PI / 5, 0.4);
  headlightRight.position.set(0.75, 0.55, 1.8);
  headlightRight.target.position.set(0.75, 0, 15);
  scene.add(headlightRight);
  scene.add(headlightRight.target);

  const carGroup = new THREE.Group();

  const paintMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xc52a36,
    metalness: 0.85,
    roughness: 0.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    reflectivity: 0.9
  });

  const darkTrimMaterial = new THREE.MeshStandardMaterial({
    color: 0x171c24,
    metalness: 0.9,
    roughness: 0.3
  });

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    metalness: 0.1,
    roughness: 0.05,
    transmission: 0.7,
    transparent: true,
    opacity: 0.85
  });

  const chromeMaterial = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.95,
    roughness: 0.08
  });

  const wheelMaterial = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.6,
    roughness: 0.5
  });

  const ledMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const tailLedMaterial = new THREE.MeshBasicMaterial({ color: 0xff1e27 });

  const bodyGeo = new THREE.BoxGeometry(1.85, 0.45, 4.3);
  const bodyMesh = new THREE.Mesh(bodyGeo, paintMaterial);
  bodyMesh.position.y = 0.45;
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  carGroup.add(bodyMesh);

  const skirtGeo = new THREE.BoxGeometry(1.95, 0.1, 3.8);
  const skirtMesh = new THREE.Mesh(skirtGeo, darkTrimMaterial);
  skirtMesh.position.y = 0.22;
  carGroup.add(skirtMesh);

  const hoodShape = new THREE.Shape();
  hoodShape.moveTo(0, 0);
  hoodShape.lineTo(1.8, 0);
  hoodShape.lineTo(1.65, 0.3);
  hoodShape.lineTo(0, 0.3);
  const hoodExtrude = { depth: 1.5, bevelEnabled: true, bevelSegments: 4, steps: 1, bevelSize: 0.08, bevelThickness: 0.08 };
  const hoodGeo = new THREE.ExtrudeGeometry(hoodShape, hoodExtrude);
  const hoodMesh = new THREE.Mesh(hoodGeo, paintMaterial);
  hoodMesh.rotation.y = Math.PI / 2;
  hoodMesh.position.set(-0.75, 0.6, 0.5);
  hoodMesh.castShadow = true;
  carGroup.add(hoodMesh);

  const grilleGeo = new THREE.BoxGeometry(1.5, 0.22, 0.1);
  const grilleMesh = new THREE.Mesh(grilleGeo, darkTrimMaterial);
  grilleMesh.position.set(0, 0.4, 2.16);
  carGroup.add(grilleMesh);

  const cabinShape = new THREE.Shape();
  cabinShape.moveTo(0, 0);
  cabinShape.lineTo(2.0, 0);
  cabinShape.lineTo(1.5, 0.55);
  cabinShape.lineTo(0.3, 0.55);
  const cabinExtrude = { depth: 1.4, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.06, bevelThickness: 0.06 };
  const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, cabinExtrude);
  const cabinMesh = new THREE.Mesh(cabinGeo, glassMaterial);
  cabinMesh.rotation.y = Math.PI / 2;
  cabinMesh.position.set(-0.7, 0.68, -1.0);
  cabinMesh.castShadow = true;
  carGroup.add(cabinMesh);

  const mirrorGeo = new THREE.BoxGeometry(0.25, 0.12, 0.15);
  const mirrorLeft = new THREE.Mesh(mirrorGeo, paintMaterial);
  mirrorLeft.position.set(-1.0, 0.9, 0.4);
  const mirrorRight = new THREE.Mesh(mirrorGeo, paintMaterial);
  mirrorRight.position.set(1.0, 0.9, 0.4);
  carGroup.add(mirrorLeft);
  carGroup.add(mirrorRight);

  const spoilerWingGeo = new THREE.BoxGeometry(1.85, 0.06, 0.38);
  const spoilerWing = new THREE.Mesh(spoilerWingGeo, paintMaterial);
  spoilerWing.position.set(0, 1.15, -1.95);
  spoilerWing.castShadow = true;
  carGroup.add(spoilerWing);

  const pillarGeo = new THREE.BoxGeometry(0.08, 0.35, 0.15);
  const pillarLeft = new THREE.Mesh(pillarGeo, chromeMaterial);
  pillarLeft.position.set(-0.65, 0.98, -1.95);
  const pillarRight = new THREE.Mesh(pillarGeo, chromeMaterial);
  pillarRight.position.set(0.65, 0.98, -1.95);
  carGroup.add(pillarLeft);
  carGroup.add(pillarRight);

  const headlightGeo = new THREE.BoxGeometry(0.4, 0.08, 0.12);
  const hlLeft = new THREE.Mesh(headlightGeo, ledMaterial);
  hlLeft.position.set(-0.65, 0.6, 2.12);
  const hlRight = new THREE.Mesh(headlightGeo, ledMaterial);
  hlRight.position.set(0.65, 0.6, 2.12);
  carGroup.add(hlLeft);
  carGroup.add(hlRight);

  const tailGeo = new THREE.BoxGeometry(1.75, 0.08, 0.1);
  const tailMesh = new THREE.Mesh(tailGeo, tailLedMaterial);
  tailMesh.position.set(0, 0.65, -2.16);
  carGroup.add(tailMesh);

  const wheelMeshes = [];
  function createWheel(x, z) {
    const wheelGroup = new THREE.Group();
    
    const tireGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.32, 32);
    const tire = new THREE.Mesh(tireGeo, wheelMaterial);
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;
    wheelGroup.add(tire);

    const rimGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.33, 16);
    const rim = new THREE.Mesh(rimGeo, chromeMaterial);
    rim.rotation.z = Math.PI / 2;
    wheelGroup.add(rim);

    const brakeGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.08, 12);
    const brake = new THREE.Mesh(brakeGeo, tailLedMaterial);
    brake.rotation.z = Math.PI / 2;
    wheelGroup.add(brake);

    wheelGroup.position.set(x, 0.38, z);
    carGroup.add(wheelGroup);
    wheelMeshes.push(wheelGroup);
  }

  createWheel(-0.96, 1.25);
  createWheel(0.96, 1.25);
  createWheel(-0.96, -1.25);
  createWheel(0.96, -1.25);

  carGroup.rotation.y = 0;
  carGroup.rotation.x = 0;
  carGroup.rotation.z = 0;
  scene.add(carGroup);

  const gridHelper = new THREE.GridHelper(70, 70, 0xe63946, 0x1f2633);
  gridHelper.position.y = 0;
  scene.add(gridHelper);

  const particleCount = 300;
  const particleGeo = new THREE.BufferGeometry();
  const particleCoords = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i += 3) {
    particleCoords[i] = (Math.random() - 0.5) * 25;
    particleCoords[i + 1] = Math.random() * 6;
    particleCoords[i + 2] = (Math.random() - 0.5) * 35;
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(particleCoords, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xb8c1cc,
    size: 0.07,
    transparent: true,
    opacity: 0.7
  });
  const particleSystem = new THREE.Points(particleGeo, particleMat);
  scene.add(particleSystem);

  let mouseX = 0;
  let mouseY = 0;
  let targetRotationX = 0;
  let targetRotationY = 0;
  let scrollProgress = 0;
  let isVisible = true;

  function onMouseMove(event) {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
  }
  window.addEventListener('mousemove', onMouseMove);

  function onScroll() {
    const heroHeight = container.clientHeight || window.innerHeight;
    scrollProgress = Math.min(window.scrollY / heroHeight, 1.5);
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  document.addEventListener('visibilitychange', () => {
    isVisible = !document.hidden;
  });

  function onResize() {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  }
  window.addEventListener('resize', onResize);

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;

    const delta = clock.getDelta();
    const elapsedTime = clock.getElapsedTime();

    targetRotationY += (mouseX * 0.15 - targetRotationY) * 0.05;
    targetRotationX += (mouseY * 0.1 - targetRotationX) * 0.05;

    const scrollZOffset = scrollProgress * 5.0;
    const wheelSpeed = (18 + scrollProgress * 45) * delta;

    wheelMeshes.forEach(w => {
      w.children[0].rotation.x += wheelSpeed;
    });

    gridHelper.position.z = (elapsedTime * (6 + scrollProgress * 25)) % 2;

    const positions = particleSystem.geometry.attributes.position.array;
    for (let i = 2; i < particleCount * 3; i += 3) {
      positions[i] += (0.12 + scrollProgress * 0.6);
      if (positions[i] > 18) positions[i] = -18;
    }
    particleSystem.geometry.attributes.position.needsUpdate = true;

    carGroup.rotation.y = targetRotationY * 0.2;
    carGroup.rotation.x = targetRotationX * 0.1;
    carGroup.rotation.z = 0;
    carGroup.position.x = 0;
    carGroup.position.z = -scrollZOffset * 0.9;
    carGroup.position.y = Math.sin(elapsedTime * 2.5) * 0.015 + 0.03;

    camera.position.x = targetRotationY * 0.4;
    camera.position.y = 1.6 + targetRotationX * 0.3 - scrollProgress * 0.3;
    camera.lookAt(0, 0.5, -scrollZOffset * 0.4);

    renderer.render(scene, camera);
  }

  animate();
}

function showCSSFallback(container) {
  container.innerHTML = `
    <div class="w-full h-full flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-black">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(230,57,70,0.15)_0%,transparent_70%)]"></div>
      <div class="animate-pulse text-center z-10 px-4">
        <div class="w-48 h-20 mx-auto border-t-2 border-red-500 rounded-t-full opacity-60"></div>
        <p class="text-slate-400 font-heading text-lg tracking-widest mt-4">WORLD OF CAR 3D ENGINE</p>
      </div>
    </div>
  `;
}
