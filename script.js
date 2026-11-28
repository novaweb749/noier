import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

// ================================
// 1. THREE.JS CINEMATIC PERFUME
// ================================

const canvas = document.querySelector("#perfumeCanvas");

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x090807, 0.055);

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
renderer.toneMappingExposure = 1.2;

// Lights

const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
scene.add(ambientLight);

const goldLight = new THREE.PointLight(0xd9a653, 65, 12);
goldLight.position.set(2, 2, 3);
scene.add(goldLight);

const sideLight = new THREE.PointLight(0x9a5422, 35, 10);
sideLight.position.set(-3, 0, 2);
scene.add(sideLight);

const backLight = new THREE.PointLight(0xffdca0, 50, 10);
backLight.position.set(0, 2, -3);
scene.add(backLight);

// Main perfume group

const perfume = new THREE.Group();
scene.add(perfume);

// Bottle shape

const bottleShape = new THREE.Shape();

bottleShape.moveTo(-0.48, -0.75);
bottleShape.lineTo(0.48, -0.75);
bottleShape.quadraticCurveTo(0.58, -0.75, 0.58, -0.62);
bottleShape.lineTo(0.58, 0.52);
bottleShape.quadraticCurveTo(0.58, 0.68, 0.43, 0.68);
bottleShape.lineTo(-0.43, 0.68);
bottleShape.quadraticCurveTo(-0.58, 0.68, -0.58, 0.52);
bottleShape.lineTo(-0.58, -0.62);
bottleShape.quadraticCurveTo(-0.58, -0.75, -0.48, -0.75);

const bottleGeometry = new THREE.ExtrudeGeometry(bottleShape, {
  depth: 0.32,
  bevelEnabled: true,
  bevelSegments: 5,
  steps: 1,
  bevelSize: 0.055,
  bevelThickness: 0.055,
  curveSegments: 12
});

bottleGeometry.center();

const bottleMaterial = new THREE.MeshPhysicalMaterial({
  color: 0x9b632d,
  metalness: 0.35,
  roughness: 0.13,
  transmission: 0.25,
  transparent: true,
  opacity: 0.94,
  thickness: 1,
  clearcoat: 1,
  clearcoatRoughness: 0.08
});

const bottle = new THREE.Mesh(bottleGeometry, bottleMaterial);
bottle.position.y = -0.05;
perfume.add(bottle);

// Bottle neck

const neck = new THREE.Mesh(
  new THREE.CylinderGeometry(0.22, 0.22, 0.22, 48),
  new THREE.MeshPhysicalMaterial({
    color: 0xb68b4c,
    metalness: 0.8,
    roughness: 0.2
  })
);

neck.position.y = 0.84;
perfume.add(neck);

// Golden cap

const cap = new THREE.Mesh(
  new THREE.CylinderGeometry(0.27, 0.27, 0.4, 48, 1),
  new THREE.MeshStandardMaterial({
    color: 0xc4a064,
    metalness: 0.9,
    roughness: 0.19
  })
);

cap.position.y = 1.13;
perfume.add(cap);

// Cap top detail

const capTop = new THREE.Mesh(
  new THREE.CylinderGeometry(0.22, 0.27, 0.035, 48),
  new THREE.MeshStandardMaterial({
    color: 0xe1c18a,
    metalness: 0.9,
    roughness: 0.18
  })
);

capTop.position.y = 1.35;
perfume.add(capTop);

// Front label

const label = new THREE.Mesh(
  new THREE.PlaneGeometry(0.82, 0.43),
  new THREE.MeshBasicMaterial({
    color: 0x17110b
  })
);

label.position.set(0, -0.05, 0.225);
perfume.add(label);

// Decorative gold frame

const frame = new THREE.Mesh(
  new THREE.PlaneGeometry(0.76, 0.37),
  new THREE.MeshBasicMaterial({
    color: 0xc6a36a,
    wireframe: true
  })
);

frame.position.set(0, -0.05, 0.229);
perfume.add(frame);

// Orbit rings

const rings = [];

for (let i = 0; i < 3; i++) {
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.25 + i * 0.16, 0.003, 8, 150),
    new THREE.MeshBasicMaterial({
      color: 0xb48a4e,
      transparent: true,
      opacity: 0.35 - i * 0.08
    })
  );

  ring.rotation.x = 1.1 + i * 0.3;
  ring.rotation.y = i * 0.5;
  perfume.add(ring);
  rings.push(ring);
}

// Floating particles

const particleCount = 450;
const particlePositions = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {
  particlePositions[i * 3] = (Math.random() - 0.5) * 7;
  particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 7;
  particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
}

const particleGeometry = new THREE.BufferGeometry();

particleGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(particlePositions, 3)
);

const particles = new THREE.Points(
  particleGeometry,
  new THREE.PointsMaterial({
    color: 0xc69d60,
    size: 0.018,
    transparent: true,
    opacity: 0.7,
    sizeAttenuation: true
  })
);

scene.add(particles);

// ================================
// 2. CINEMATIC ANIMATION
// ================================

let mouseX = 0;
let mouseY = 0;

window.addEventListener("mousemove", (event) => {
  mouseX = (event.clientX / window.innerWidth - 0.5) * 0.5;
  mouseY = (event.clientY / window.innerHeight - 0.5) * 0.3;
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const time = clock.getElapsedTime();

  // Floating perfume motion
  perfume.position.y = Math.sin(time * 0.8) * 0.08;

  // Gentle rotation
  perfume.rotation.y += (mouseX * 0.5 - perfume.rotation.y) * 0.025;
  perfume.rotation.x += (-mouseY * 0.3 - perfume.rotation.x) * 0.025;

  // Ring movement
  rings.forEach((ring, index) => {
    ring.rotation.z = time * (0.12 + index * 0.04);
  });

  // Floating particles
  const positions = particleGeometry.attributes.position.array;

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3 + 1] += 0.002;

    if (positions[i * 3 + 1] > 3.5) {
      positions[i * 3 + 1] = -3.5;
    }

    positions[i * 3] += Math.sin(time + i) * 0.0008;
  }

  particleGeometry.attributes.position.needsUpdate = true;

  renderer.render(scene, camera);
}

animate();

// Responsive canvas

function resizeScene() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;

  if (!width || !height) return;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}

window.addEventListener("resize", resizeScene);

// ================================
// 3. GSAP INTRO ANIMATION
// ================================

const loader = document.querySelector(".loader");

const introAnimation = gsap.timeline({
  defaults: {
    ease: "power3.out"
  }
});

introAnimation
  .to(".loader-line::after", {
    scaleX: 1,
    duration: 1
  })
  .to(".loader", {
    yPercent: -100,
    duration: 1.1,
    ease: "power4.inOut",
    onComplete: () => {
      loader.style.display = "none";
    }
  })
  .from(".navbar", {
    y: -30,
    opacity: 0,
    duration: 0.8
  }, "-=0.5")
  .from(".hero-copy .eyebrow", {
    y: 25,
    opacity: 0,
    duration: 0.8
  }, "-=0.4")
  .from(".hero h1", {
    y: 90,
    opacity: 0,
    duration: 1.2,
    stagger: 0.15
  }, "-=0.5")
  .from(".hero-description, .hero-copy .gold-button", {
    y: 25,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2
  }, "-=0.6")
  .from(".visual-label, .visual-index", {
    opacity: 0,
    duration: 1
  }, "-=0.5");

// ================================
// 4. SCROLL ANIMATIONS
// ================================

gsap.from(".intro .eyebrow", {
  scrollTrigger: {
    trigger: ".intro",
    start: "top 75%"
  },
  y: 30,
  opacity: 0,
  duration: 1
});

gsap.from(".intro h2", {
  scrollTrigger: {
    trigger: ".intro",
    start: "top 70%"
  },
  y: 70,
  opacity: 0,
  duration: 1.2
});

gsap.from(".intro > p:last-of-type", {
  scrollTrigger: {
    trigger: ".intro",
    start: "top 60%"
  },
  y: 25,
  opacity: 0,
  duration: 1
});

// Product cards

gsap.from(".product-card", {
  scrollTrigger: {
    trigger: ".product-grid",
    start: "top 80%"
  },
  y: 80,
  opacity: 0,
  duration: 1,
  stagger: 0.2
});

// Section heading

gsap.from(".section-heading", {
  scrollTrigger: {
    trigger: ".collection",
    start: "top 75%"
  },
  y: 45,
  opacity: 0,
  duration: 1
});

// Statement

gsap.from(".statement h2", {
  scrollTrigger: {
    trigger: ".statement",
    start: "top 75%"
  },
  y: 80,
  opacity: 0,
  duration: 1.3
});

gsap.from(".statement .gold-button", {
  scrollTrigger: {
    trigger: ".statement",
    start: "top 65%"
  },
  y: 25,
  opacity: 0,
  duration: 1
});

// ================================
// 5. SCROLL-BASED 3D MOVEMENT
// ================================

gsap.to(perfume.rotation, {
  y: Math.PI * 0.45,
  x: 0.12,
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: 1.5
  }
});

gsap.to(perfume.position, {
  x: 0.65,
  y: -0.2,
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: 1.5
  }
});

gsap.to(camera.position, {
  z: 5.6,
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: 1.5
  }
});

// Refresh scroll measurements after loading

window.addEventListener("load", () => {
  resizeScene();
  ScrollTrigger.refresh();
});