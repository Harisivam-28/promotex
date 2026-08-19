/* ============================================================
   promote.x — Three.js Hero Scene
   Animated torus knot + particle field with mouse reactivity
   ============================================================ */

(function () {
  'use strict';

  // Skip Three.js on mobile or if reduced motion is preferred for performance
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isMobile || prefersReducedMotion) return;

  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  // ---- Scene Setup ----
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x000000, 0.035);

  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.set(0, 0, 5);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  // ---- Lighting ----
  const ambientLight = new THREE.AmbientLight(0x222222, 0.5);
  scene.add(ambientLight);

  // Gray point light
  const blueLight = new THREE.PointLight(0x9ca3af, 2.5, 20);
  blueLight.position.set(-3, 2, 3);
  scene.add(blueLight);

  // Silver point light
  const violetLight = new THREE.PointLight(0xd1d5db, 2.5, 20);
  violetLight.position.set(3, -2, 2);
  scene.add(violetLight);

  // White accent light
  const cyanLight = new THREE.PointLight(0xffffff, 1, 15);
  cyanLight.position.set(0, 3, -2);
  scene.add(cyanLight);

  // ---- Particle Field ----
  const particleCount = 600;
  const particleGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const velocities = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    // Spread particles in a large sphere
    const radius = 4 + Math.random() * 8;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = radius * Math.cos(phi) - 2;

    velocities[i3] = (Math.random() - 0.5) * 0.002;
    velocities[i3 + 1] = (Math.random() - 0.5) * 0.002;
    velocities[i3 + 2] = (Math.random() - 0.5) * 0.002;

    sizes[i] = Math.random() * 2.5 + 0.5;
  }

  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  // Custom shader for soft glowing particles
  const particleMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor1: { value: new THREE.Color(0xb5b7b9) },
      uColor2: { value: new THREE.Color(0xf3f4f6) },
      uPixelRatio: { value: renderer.getPixelRatio() },
    },
    vertexShader: `
      attribute float size;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vAlpha;
      
      void main() {
        vec3 pos = position;
        pos.y += sin(uTime * 0.5 + position.x * 0.5) * 0.1;
        pos.x += cos(uTime * 0.3 + position.z * 0.5) * 0.1;
        
        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        
        float sizeAttenuation = (200.0 / -mvPosition.z);
        gl_PointSize = size * sizeAttenuation * uPixelRatio;
        
        vAlpha = smoothstep(0.0, 5.0, -mvPosition.z) * (1.0 - smoothstep(5.0, 15.0, -mvPosition.z));
      }
    `,
    fragmentShader: `
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      uniform float uTime;
      varying float vAlpha;
      
      void main() {
        float dist = length(gl_PointCoord - vec2(0.5));
        if (dist > 0.5) discard;
        
        float glow = 1.0 - smoothstep(0.0, 0.5, dist);
        glow = pow(glow, 2.0);
        
        vec3 color = mix(uColor1, uColor2, gl_PointCoord.x);
        gl_FragColor = vec4(color, glow * vAlpha * 0.6);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const particles = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particles);

  // ---- Floating Geometric Accents ----
  const accentGroup = new THREE.Group();

  // Small floating icosahedrons
  const icoGeom = new THREE.IcosahedronGeometry(0.12, 0);
  const icoMat = new THREE.MeshPhysicalMaterial({
    color: 0x6366f1,
    metalness: 0.8,
    roughness: 0.2,
    emissive: 0x4f46e5,
    emissiveIntensity: 0.3,
    transparent: true,
    opacity: 0.7,
  });

  for (let i = 0; i < 8; i++) {
    const ico = new THREE.Mesh(icoGeom, icoMat.clone());
    ico.position.set(
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 6,
      (Math.random() - 0.5) * 4 - 1
    );
    ico.userData = {
      speed: 0.2 + Math.random() * 0.5,
      offset: Math.random() * Math.PI * 2,
      rotSpeed: 0.005 + Math.random() * 0.01,
    };
    accentGroup.add(ico);
  }

  // Small octahedrons
  const octGeom = new THREE.OctahedronGeometry(0.08, 0);
  const octMat = new THREE.MeshPhysicalMaterial({
    color: 0xa855f7,
    metalness: 0.8,
    roughness: 0.2,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.3,
    transparent: true,
    opacity: 0.6,
  });

  for (let i = 0; i < 6; i++) {
    const oct = new THREE.Mesh(octGeom, octMat.clone());
    oct.position.set(
      (Math.random() - 0.5) * 7,
      (Math.random() - 0.5) * 5,
      (Math.random() - 0.5) * 3 - 1
    );
    oct.userData = {
      speed: 0.3 + Math.random() * 0.4,
      offset: Math.random() * Math.PI * 2,
      rotSpeed: 0.008 + Math.random() * 0.012,
    };
    accentGroup.add(oct);
  }

  scene.add(accentGroup);

  // ---- Mouse Tracking ----
  const mouse = { x: 0, y: 0 };
  const targetRotation = { x: 0, y: 0 };

  document.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  // ---- Scroll Tracking ----
  let scrollProgress = 0;
  const heroSection = document.getElementById('hero');

  if (heroSection) {
    window.addEventListener('scroll', () => {
      const rect = heroSection.getBoundingClientRect();
      const heroHeight = heroSection.offsetHeight;
      scrollProgress = Math.max(0, Math.min(1, -rect.top / heroHeight));
    }, { passive: true });
  }

  // ---- Intersection Observer (pause when off-screen) ----
  let isVisible = true;
  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0].isIntersecting;
    },
    { threshold: 0.1 }
  );

  if (heroSection) {
    observer.observe(heroSection);
  }

  // ---- Resize Handler ----
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      particleMaterial.uniforms.uPixelRatio.value = renderer.getPixelRatio();
    }, 150);
  });

  // ---- Animation Loop ----
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    if (!isVisible) return;

    const elapsed = clock.getElapsedTime();
    const delta = clock.getDelta();

    // Update particle shader time
    particleMaterial.uniforms.uTime.value = elapsed;

    // Smooth mouse following for scene
    targetRotation.x += (mouse.y * 0.1 - targetRotation.x) * 0.04;
    targetRotation.y += (mouse.x * 0.1 - targetRotation.y) * 0.04;

    // Animate floating accents
    accentGroup.children.forEach((mesh) => {
      const { speed, offset, rotSpeed } = mesh.userData;
      mesh.position.y += Math.sin(elapsed * speed + offset) * 0.002;
      mesh.position.x += Math.cos(elapsed * speed * 0.7 + offset) * 0.001;
      mesh.rotation.x += rotSpeed;
      mesh.rotation.y += rotSpeed * 0.7;
    });

    // Animate particle positions subtly
    const posArray = particleGeometry.attributes.position.array;
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      posArray[i3] += velocities[i3];
      posArray[i3 + 1] += velocities[i3 + 1];
      posArray[i3 + 2] += velocities[i3 + 2];

      // Boundary check - wrap around
      if (Math.abs(posArray[i3]) > 12) velocities[i3] *= -1;
      if (Math.abs(posArray[i3 + 1]) > 10) velocities[i3 + 1] *= -1;
      if (Math.abs(posArray[i3 + 2]) > 8) velocities[i3 + 2] *= -1;
    }
    particleGeometry.attributes.position.needsUpdate = true;

    // Scroll parallax effect
    camera.position.z = 5 + scrollProgress * 3;
    camera.position.y = scrollProgress * -1;

    // Slight camera movement with mouse
    camera.position.x += (mouse.x * 0.3 - camera.position.x) * 0.02;
    camera.position.y += (mouse.y * 0.2 - camera.position.y + scrollProgress * -1) * 0.02;

    // Animate lights
    blueLight.position.x = Math.sin(elapsed * 0.7) * 3;
    blueLight.position.y = Math.cos(elapsed * 0.5) * 2;
    violetLight.position.x = Math.cos(elapsed * 0.6) * 3;
    violetLight.position.y = Math.sin(elapsed * 0.4) * 2;

    // Fade particles with scroll
    const fadeOpacity = 1 - scrollProgress * 0.5;
    particleMaterial.uniforms.uTime.value = elapsed;

    renderer.render(scene, camera);
  }

  animate();
})();
