import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

// =====================================
// 1. SCENE SETUP
// =====================================

const canvas = document.querySelector("#perfumeCanvas");

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x090807, 0.035);

const camera = new THREE.PerspectiveCamera(
  35,
  canvas.clientWidth / canvas.clientHeight,
  0.1,
  100
);

camera.position.set(0, 0, 6.5);

const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(canvas.clientWidth, canvas.clientHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.35;

// =====================================
// 2. CINEMATIC LIGHTING
// =====================================

scene.add(new THREE.AmbientLight(0xffffff, 1.2));

const goldLight = new THREE.PointLight(0xe6b96f, 100, 12);
goldLight.position.set(2, 2, 3);
scene.add(goldLight);

const sideLight = new THREE.PointLight(0x9c5525, 75, 10);
sideLight.position.set(-3, 0, 2);
scene.add(sideLight);

const backLight = new THREE.PointLight(0xffdca0, 120, 10);
backLight.position.set(0, 2, -3);
scene.add(backLight);

const bottomLight = new THREE.PointLight(0x9b642c, 35, 8);
bottomLight.position.set(0, -2, 2);
scene.add(bottomLight);

// =====================================
// 3. PERFUME COMPONENTS
// =====================================

const perfume = new THREE.Group();
scene.add(perfume);

function createBox(width, height, depth, material, x, y, z) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    material
  );

  mesh.position.set(x, y, z);
  perfume.add(mesh);

  return mesh;
}

function createCylinder(radiusTop, radiusBottom, height, material, x, y, z) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop, radiusBottom, height, 48),
    material
  );

  mesh.position.set(x, y, z);
  perfume.add(mesh);

  return mesh;
}

// Glass material

const glassMaterial = new THREE.MeshPhysicalMaterial({
  color: 0xe3c99e,
  metalness: 0.05,
  roughness: 0.08,
  transmission: 0.9,
  transparent: true,
  opacity: 0.42,
  thickness: 1,
  clearcoat: 1,
  clearcoatRoughness: 0.05
});

// Perfume liquid

const liquidMaterial = new THREE.MeshPhysicalMaterial({
  color: 0x9b5520,
  metalness: 0.15,
  roughness: 0.2,
  transparent: true,
  opacity: 0.88,
  clearcoat: 1
});

const liquid = createBox(
  0.98, 1.12, 0.35,
  liquidMaterial,
  0, -0.23, 0
);

// Main glass bottle

const bottleBody = createBox(
  1.3, 1.5, 0.55,
  glassMaterial,
  0, -0.12, 0
);

// Bottom glass base

const bottleBase = createBox(
  1.18, 0.12, 0.48,
  new THREE.MeshPhysicalMaterial({
    color: 0xc8a36c,
    metalness: 0.45,
    roughness: 0.12,
    transparent: true,
    opacity: 0.8
  }),
  0, -0.91, 0
);

// Gold collar

const collar = createCylinder(
  0.28, 0.28, 0.13,
  new THREE.MeshStandardMaterial({
    color: 0xb58a4c,
    metalness: 0.95,
    roughness: 0.2
  }),
  0, 0.72, 0
);

// Pump mechanism

const pump = createCylinder(
  0.105, 0.105, 0.38,
  new THREE.MeshStandardMaterial({
    color: 0xc4a36d,
    metalness: 0.8,
    roughness: 0.25
  }),
  0, 1.02, 0
);

// Spray nozzle

const nozzle = createBox(
  0.25, 0.12, 0.18,
  new THREE.MeshStandardMaterial({
    color: 0xd4b77b,
    metalness: 0.9,
    roughness: 0.2
  }),
  0, 1.25, 0
);

// Nozzle opening

const nozzleHole = createCylinder(
  0.035, 0.035, 0.03,
  new THREE.MeshStandardMaterial({
    color: 0x292018,
    metalness: 0.5
  }),
  0.12, 1.25, 0.1
);

// Internal spray tube

const tube = createCylinder(
  0.018, 0.018, 0.95,
  new THREE.MeshStandardMaterial({
    color: 0xd5bd91,
    metalness: 0.4,
    roughness: 0.3
  }),
  0, 0.12, 0
);

// Luxury cap

const cap = createCylinder(
  0.29, 0.29, 0.43,
  new THREE.MeshStandardMaterial({
    color: 0xc29a58,
    metalness: 0.95,
    roughness: 0.17
  }),
  0, 1.53, 0
);

// Cap top

const capTop = createCylinder(
  0.25, 0.29, 0.045,
  new THREE.MeshStandardMaterial({
    color: 0xe4c48a,
    metalness: 0.95,
    roughness: 0.15
  }),
  0, 1.77, 0
);

// =====================================
// 4. LABEL WITH REAL TEXTURE
// =====================================

const labelCanvas = document.createElement("canvas");
labelCanvas.width = 512;
labelCanvas.height = 256;

const ctx = labelCanvas.getContext("2d");

ctx.fillStyle = "#17110b";
ctx.fillRect(0, 0, 512, 256);

ctx.strokeStyle = "#c6a36a";
ctx.lineWidth = 4;
ctx.strokeRect(15, 15, 482, 226);

ctx.fillStyle = "#dfc18a";
ctx.font = "bold 66px Georgia";
ctx.textAlign = "center";
ctx.fillText("NOIRÉ", 256, 130);

ctx.fillStyle = "#c6a36a";
ctx.font = "20px Arial";
ctx.fillText("EAU DE PARFUM", 256, 180);

const labelTexture = new THREE.CanvasTexture(labelCanvas);

const label = new THREE.Mesh(
  new THREE.PlaneGeometry(0.95, 0.47),
  new THREE.MeshBasicMaterial({
    map: labelTexture,
    transparent: true
  })
);

label.position.set(0, -0.1, 0.29);
perfume.add(label);

// =====================================
// 5. GOLDEN PARTICLES
// =====================================

const particleCount = 650;
const positions = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 7;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
}

const particleGeometry = new THREE.BufferGeometry();

particleGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(positions, 3)
);

const particleMaterial = new THREE.PointsMaterial({
  color: 0xd4aa67,
  size: 0.022,
  transparent: true,
  opacity: 0.75
});

const particles = new THREE.Points(
  particleGeometry,
  particleMaterial
);

scene.add(particles);

// =====================================
// 6. EXPLODED VIEW ANIMATION
// =====================================

const original = {
  cap: cap.position.clone(),
  capTop: capTop.position.clone(),
  nozzle: nozzle.position.clone(),
  nozzleHole: nozzleHole.position.clone(),
  pump: pump.position.clone(),
  collar: collar.position.clone(),
  tube: tube.position.clone(),
  body: bottleBody.position.clone(),
  base: bottleBase.position.clone(),
  liquid: liquid.position.clone(),
  label: label.position.clone()
};

const cinematic = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "+=2200",
    scrub: 1,
    pin: true,
    anticipatePin: 1
  }
});

// PHASE 1: DISASSEMBLY

cinematic.to(cap.position, {
  y: original.cap.y + 1.05,
  duration: 1
}, 0.15);

cinematic.to(capTop.position, {
  y: original.capTop.y + 1.1,
  duration: 1
}, 0.15);

cinematic.to(nozzle.position, {
  x: 0.65,
  y: original.nozzle.y + 0.8,
  rotationZ: 0.3,
  duration: 1
}, 0.22);

cinematic.to(nozzleHole.position, {
  x: 0.95,
  y: original.nozzleHole.y + 0.85,
  duration: 1
}, 0.22);

cinematic.to(pump.position, {
  y: original.pump.y + 0.9,
  duration: 1
}, 0.28);

cinematic.to(collar.position, {
  y: original.collar.y + 0.55,
  duration: 1
}, 0.32);

cinematic.to(tube.position, {
  y: original.tube.y - 1.15,
  duration: 1
}, 0.38);

cinematic.to(bottleBody.position, {
  y: original.body.y - 0.25,
  x: -0.15,
  duration: 1
}, 0.42);

cinematic.to(bottleBase.position, {
  y: original.base.y - 0.8,
  duration: 1
}, 0.42);

cinematic.to(liquid.position, {
  y: original.liquid.y - 0.55,
  scaleY: 0.85,
  duration: 1
}, 0.45);

cinematic.to(label.position, {
  z: original.label.z + 0.65,
  duration: 1
}, 0.48);

// Camera moves closer during disassembly

cinematic.to(camera.position, {
  z: 5.2,
  duration: 1
}, 0.35);

// PHASE 2: REASSEMBLY

const assembleAt = 0.68;

cinematic.to(cap.position, {
  x: original.cap.x,
  y: original.cap.y,
  z: original.cap.z,
  duration: 1.1,
  ease: "power2.inOut"
}, assembleAt);

cinematic.to(capTop.position, {
  x: original.capTop.x,
  y: original.capTop.y,
  z: original.capTop.z,
  duration: 1.1,
  ease: "power2.inOut"
}, assembleAt);

cinematic.to(nozzle.position, {
  x: original.nozzle.x,
  y: original.nozzle.y,
  z: original.nozzle.z,
  rotationZ: 0,
  duration: 1.1,
  ease: "power2.inOut"
}, assembleAt);

cinematic.to(nozzleHole.position, {
  x: original.nozzleHole.x,
  y: original.nozzleHole.y,
  z: original.nozzleHole.z,
  duration: 1.1,
  ease: "power2.inOut"
}, assembleAt);

cinematic.to(pump.position, {
  x: original.pump.x,
  y: original.pump.y,
  z: original.pump.z,
  duration: 1.1,
  ease: "power2.inOut"
}, assembleAt);

cinematic.to(collar.position, {
  x: original.collar.x,
  y: original.collar.y,
  z: original.collar.z,
  duration: 1.1,
  ease: "power2.inOut"
}, assembleAt);

cinematic.to(tube.position, {
  x: original.tube.x,
  y: original.tube.y,
  z: original.tube.z,
  duration: 1.1,
  ease: "power2.inOut"
}, assembleAt);

cinematic.to(bottleBody.position, {
  x: original.body.x,
  y: original.body.y,
  z: original.body.z,
  duration: 1.1,
  ease: "power2.inOut"
}, assembleAt);

cinematic.to(bottleBase.position, {
  x: original.base.x,
  y: original.base.y,
  z: original.base.z,
  duration: 1.1,
  ease: "power2.inOut"
}, assembleAt);

cinematic.to(liquid.position, {
  x: original.liquid.x,
  y: original.liquid.y,
  z: original.liquid.z,
  scaleY: 1,
  duration: 1.1,
  ease: "power2.inOut"
}, assembleAt);

cinematic.to(label.position, {
  x: original.label.x,
  y: original.label.y,
  z: original.label.z,
  duration: 1.1,
  ease: "power2.inOut"
}, assembleAt);

cinematic.to(camera.position, {
  z: 6.5,
  duration: 1.2
}, assembleAt);

// FINAL HERO ROTATION

cinematic.to(perfume.rotation, {
  y: Math.PI * 0.3,
  x: 0.08,
  duration: 1
}, 0.85);

// =====================================
// 7. MOUSE INTERACTION
// =====================================

let mouseX = 0;
let mouseY = 0;

window.addEventListener("mousemove", (event) => {
  mouseX = (event.clientX / window.innerWidth - 0.5) * 0.35;
  mouseY = (event.clientY / window.innerHeight - 0.5) * 0.2;
});

// =====================================
// 8. RENDER LOOP
// =====================================

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const time = clock.getElapsedTime();

  perfume.position.y = Math.sin(time * 0.8) * 0.035;

  // Subtle movement without overriding scroll rotation
  perfume.rotation.x +=
    (mouseY * 0.12 - perfume.rotation.x) * 0.003;

  perfume.rotation.y += mouseX * 0.001;

  const particlePositions =
    particleGeometry.attributes.position.array;

  for (let i = 0; i < particleCount; i++) {
    particlePositions[i * 3 + 1] += 0.0015;

    if (particlePositions[i * 3 + 1] > 3) {
      particlePositions[i * 3 + 1] = -3;
    }
  }

  particleGeometry.attributes.position.needsUpdate = true;

  goldLight.intensity = 100 + Math.sin(time * 1.5) * 12;

  renderer.render(scene, camera);
}

animate();

// =====================================
// 9. RESPONSIVE RESIZE
// =====================================

function resizeScene() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;

  if (!width || !height) return;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  ScrollTrigger.refresh();
}

window.addEventListener("resize", resizeScene);

// =====================================
// 10. INTRO ANIMATION
// =====================================

const loader = document.querySelector(".loader");

const intro = gsap.timeline();

intro
  .to(loader, {
    yPercent: -100,
    duration: 1.2,
    ease: "power4.inOut",
    delay: 0.5,
    onComplete: () => {
      loader.style.display = "none";
    }
  })
  .from(".navbar", {
    y: -30,
    opacity: 0,
    duration: 0.8
  }, "-=0.4")
  .from(".hero-copy .eyebrow", {
    y: 25,
    opacity: 0,
    duration: 0.7
  }, "-=0.3")
  .from(".hero h1", {
    y: 80,
    opacity: 0,
    duration: 1.2
  }, "-=0.3")
  .from(".hero-description, .hero-copy .gold-button", {
    y: 25,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8
  }, "-=0.5");

// =====================================
// 11. OTHER PAGE ANIMATIONS
// =====================================

gsap.from(".intro h2", {
  scrollTrigger: {
    trigger: ".intro",
    start: "top 75%"
  },
  y: 60,
  opacity: 0,
  duration: 1.2
});

gsap.from(".intro > p:last-of-type", {
  scrollTrigger: {
    trigger: ".intro",
    start: "top 65%"
  },
  y: 30,
  opacity: 0,
  duration: 1
});

gsap.from(".section-heading", {
  scrollTrigger: {
    trigger: ".collection",
    start: "top 75%"
  },
  y: 40,
  opacity: 0,
  duration: 1
});

gsap.from(".product-card", {
  scrollTrigger: {
    trigger: ".product-grid",
    start: "top 80%"
  },
  y: 65,
  opacity: 0,
  stagger: 0.2,
  duration: 1
});

gsap.from(".statement h2", {
  scrollTrigger: {
    trigger: ".statement",
    start: "top 75%"
  },
  y: 70,
  opacity: 0,
  duration: 1.2
});

window.addEventListener("load", () => {
  resizeScene();
  ScrollTrigger.refresh();
});