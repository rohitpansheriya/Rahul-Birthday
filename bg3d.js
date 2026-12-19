import * as THREE from 'three';

const canvas = document.getElementById('bg-3d-canvas');
if (canvas) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 12);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

  // 1. Moving 3D Avengers Photo Plane (with gentle 3D tilt & parallax)
  const bgGroup = new THREE.Group();
  scene.add(bgGroup);

  const loader = new THREE.TextureLoader();
  loader.load('./assets/avengers-card.jpg', (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    const planeGeo = new THREE.PlaneGeometry(18, 22, 16, 16);
    // Subtle 3D curve on the photo plane
    const pos = planeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setZ(i, -0.04 * (x * x * 0.25 + y * y * 0.1));
    }
    planeGeo.computeVertexNormals();

    const planeMat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const photoPlane = new THREE.Mesh(planeGeo, planeMat);
    photoPlane.position.set(0, 0, -9);
    bgGroup.add(photoPlane);
  });

  // 2. Moving 3D Cosmic Starfield Particles flying through space
  const starCount = 260;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const palette = [
    new THREE.Color(0x00d4ff),
    new THREE.Color(0xe62429),
    new THREE.Color(0xffd166),
    new THREE.Color(0xffffff),
  ];

  for (let i = 0; i < starCount; i++) {
    starPositions[i * 3] = (Math.random() - 0.5) * 28;
    starPositions[i * 3 + 1] = (Math.random() - 0.5) * 24;
    starPositions[i * 3 + 2] = (Math.random() - 0.5) * 24 - 2;
    const c = palette[i % palette.length];
    starColors[i * 3] = c.r;
    starColors[i * 3 + 1] = c.g;
    starColors[i * 3 + 2] = c.b;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

  const starMat = new THREE.PointsMaterial({
    size: 0.14,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // 3. Floating 3D Energy Shards & Rotating Arc Rings
  const shards = [];
  const shardGeo = new THREE.OctahedronGeometry(0.28, 0);
  const shardColors = [0x00d4ff, 0xe62429, 0xffd166, 0x1e56d9];

  for (let i = 0; i < 14; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: shardColors[i % shardColors.length],
      wireframe: i % 2 === 0,
      transparent: true,
      opacity: 0.35,
    });
    const mesh = new THREE.Mesh(shardGeo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 18,
      (Math.random() - 0.5) * 14,
      (Math.random() - 0.5) * 10 - 2
    );
    const s = 0.6 + Math.random() * 1.1;
    mesh.scale.set(s, s, s);
    scene.add(mesh);
    shards.push({
      mesh,
      rx: (Math.random() - 0.5) * 0.02,
      ry: (Math.random() - 0.5) * 0.02,
      baseY: mesh.position.y,
      phase: i * 0.8,
    });
  }

  // Pointer parallax target
  let targetX = 0;
  let targetY = 0;
  window.addEventListener('pointermove', (e) => {
    targetX = ((e.clientX / window.innerWidth) - 0.5) * 1.4;
    targetY = ((e.clientY / window.innerHeight) - 0.5) * 1.0;
  });

  const clock = new THREE.Clock();

  function animateBg() {
    requestAnimationFrame(animateBg);
    const t = clock.getElapsedTime();

    // Smooth 3D camera drift + pointer parallax
    camera.position.x += (Math.sin(t * 0.35) * 0.9 + targetX - camera.position.x) * 0.04;
    camera.position.y += (Math.cos(t * 0.28) * 0.6 - targetY - camera.position.y) * 0.04;
    camera.lookAt(0, 0, -4);

    // Subtle 3D breathing tilt on the Avengers photo plane
    bgGroup.rotation.y = Math.sin(t * 0.3) * 0.12;
    bgGroup.rotation.x = Math.cos(t * 0.25) * 0.06;

    // Move stars slowly toward camera
    const pos = starGeo.attributes.position.array;
    for (let i = 0; i < starCount; i++) {
      pos[i * 3 + 2] += 0.025;
      if (pos[i * 3 + 2] > 10) {
        pos[i * 3 + 2] = -14;
      }
    }
    starGeo.attributes.position.needsUpdate = true;

    // Float & spin 3D energy shards
    shards.forEach((s) => {
      s.mesh.rotation.x += s.rx;
      s.mesh.rotation.y += s.ry;
      s.mesh.position.y = s.baseY + Math.sin(t * 1.1 + s.phase) * 0.55;
    });

    renderer.render(scene, camera);
  }

  animateBg();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}
