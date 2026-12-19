import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const container = document.getElementById('cake-canvas-container');
const btnEnableMic = document.getElementById('btn-enable-mic');
const btnSoundToggle = document.getElementById('btn-sound-toggle');
const blowGuide = document.getElementById('blow-guide');
const micStatusText = document.getElementById('mic-status-text');
const candlesRemainingEl = document.getElementById('candles-remaining');
const blowMeterFill = document.getElementById('blow-meter-fill');
const celebrationBanner = document.getElementById('celebration-banner');
const btnNextStage = document.getElementById('btn-next-stage');
const btnBackCake = document.getElementById('btn-back-cake');
const stageCake = document.getElementById('stage-cake');
const stageCard = document.getElementById('stage-card');

// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  42,
  container.clientWidth / container.clientHeight,
  0.1,
  100
);
camera.position.set(0, 4.7, 8.6);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = false;
controls.enableZoom = false;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.9;
controls.minPolarAngle = Math.PI / 4.5;
controls.maxPolarAngle = Math.PI / 2.15;
controls.target.set(0, 1.65, 0);

// Avengers Hero Lighting
const hemiLight = new THREE.HemisphereLight(0xdff6ff, 0x121528, 0.95);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.0);
keyLight.position.set(4, 7, 5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
scene.add(keyLight);

const arcRimLeft = new THREE.PointLight(0x00d4ff, 2.8, 15);
arcRimLeft.position.set(-4.5, 3.6, -2.5);
scene.add(arcRimLeft);

const redRimRight = new THREE.PointLight(0xe62429, 2.8, 15);
redRimRight.position.set(4.5, 3.2, -3.0);
scene.add(redRimRight);

const candleGlowLight = new THREE.PointLight(0xffaa33, 3.4, 11);
candleGlowLight.position.set(0, 3.9, 0);
scene.add(candleGlowLight);

// Cake Group
const cakeGroup = new THREE.Group();
cakeGroup.scale.set(0.88, 0.88, 0.88);
scene.add(cakeGroup);

// Materials
const vibraniumMat = new THREE.MeshStandardMaterial({
  color: 0x182038,
  roughness: 0.25,
  metalness: 0.78,
});
const silverMat = new THREE.MeshStandardMaterial({
  color: 0xd9e4f5,
  roughness: 0.2,
  metalness: 0.88,
});
const goldMat = new THREE.MeshStandardMaterial({
  color: 0xffd166,
  roughness: 0.22,
  metalness: 0.82,
});
const heroBlueMat = new THREE.MeshStandardMaterial({
  color: 0x123b9e,
  roughness: 0.42,
  metalness: 0.1,
});
const heroRedMat = new THREE.MeshStandardMaterial({
  color: 0xc91822,
  roughness: 0.36,
  metalness: 0.14,
});
const arcGlowMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff });

// 1. Stark-Tech Pedestal Stand with Arc-Reactor Cyan Rim
const baseFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.35, 0.22, 48), vibraniumMat);
baseFoot.position.y = 0.11;
cakeGroup.add(baseFoot);

const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.58, 0.45, 36), silverMat);
stem.position.y = 0.42;
cakeGroup.add(stem);

const plate = new THREE.Mesh(new THREE.CylinderGeometry(2.72, 2.65, 0.16, 64), vibraniumMat);
plate.position.y = 0.7;
plate.receiveShadow = true;
cakeGroup.add(plate);

const plateTrim = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.032, 12, 64), arcGlowMat);
plateTrim.rotation.x = Math.PI / 2;
plateTrim.position.y = 0.72;
cakeGroup.add(plateTrim);

// 2. Bottom Tier — Captain America Royal Blue + Red/Silver Shield Bands + Stars
const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.18, 1.15, 64), heroBlueMat);
tier1.position.y = 1.35;
tier1.castShadow = true;
tier1.receiveShadow = true;
cakeGroup.add(tier1);

// Red & Silver hero belt bands around bottom tier
const redBelt = new THREE.Mesh(new THREE.CylinderGeometry(2.165, 2.165, 0.16, 64), heroRedMat);
redBelt.position.y = 1.24;
cakeGroup.add(redBelt);

const silverBelt = new THREE.Mesh(new THREE.CylinderGeometry(2.17, 2.17, 0.07, 64), silverMat);
silverBelt.position.y = 1.38;
cakeGroup.add(silverBelt);

// Captain America Mini Shield Medallions around bottom tier
for (let i = 0; i < 6; i++) {
  const angle = (i / 6) * Math.PI * 2;
  const shieldGroup = new THREE.Group();
  shieldGroup.position.set(Math.cos(angle) * 2.19, 1.32, Math.sin(angle) * 2.19);
  shieldGroup.lookAt(Math.cos(angle) * 4, 1.32, Math.sin(angle) * 4);

  const outerRed = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 24), heroRedMat);
  outerRed.rotation.x = Math.PI / 2;
  const midSilver = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.046, 24), silverMat);
  midSilver.rotation.x = Math.PI / 2;
  const centerBlue = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.052, 24), heroBlueMat);
  centerBlue.rotation.x = Math.PI / 2;

  shieldGroup.add(outerRed, midSilver, centerBlue);
  cakeGroup.add(shieldGroup);
}

// Bottom Tier Red Ganache Cap + Drips
const ganacheCap1 = new THREE.Mesh(new THREE.CylinderGeometry(2.17, 2.17, 0.14, 64), heroRedMat);
ganacheCap1.position.y = 1.9;
cakeGroup.add(ganacheCap1);

function addFrostingDrips(radius, topY, count, mat) {
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (i % 2) * 0.08;
    const len = 0.22 + ((i * 37) % 10) * 0.032;
    const dripRadius = 0.072 + ((i * 13) % 5) * 0.008;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    const drip = new THREE.Mesh(
      new THREE.CylinderGeometry(dripRadius, dripRadius * 0.85, len, 12),
      mat
    );
    drip.position.set(x, topY - len / 2, z);
    cakeGroup.add(drip);

    const drop = new THREE.Mesh(new THREE.SphereGeometry(dripRadius * 0.9, 12, 12), mat);
    drop.position.set(x, topY - len, z);
    cakeGroup.add(drop);
  }
}

addFrostingDrips(2.16, 1.88, 26, heroRedMat);

function addPipedDollops(radius, y, count, mat) {
  const dollopGeo = new THREE.SphereGeometry(0.105, 14, 12);
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const d = new THREE.Mesh(dollopGeo, mat);
    d.scale.set(1.1, 0.85, 1.1);
    d.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    cakeGroup.add(d);
  }
}
addPipedDollops(2.18, 0.84, 34, silverMat);

// 3. Top Tier — Iron Man Crimson Red + Comic Gold Armor Drips + Arc Reactor Accents
const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.55, 0.95, 64), heroRedMat);
tier2.position.y = 2.42;
tier2.castShadow = true;
tier2.receiveShadow = true;
cakeGroup.add(tier2);

const ganacheCap2 = new THREE.Mesh(new THREE.CylinderGeometry(1.54, 1.54, 0.14, 64), goldMat);
ganacheCap2.position.y = 2.86;
cakeGroup.add(ganacheCap2);

addFrostingDrips(1.53, 2.84, 20, goldMat);
addPipedDollops(1.55, 2.0, 26, goldMat);

// Arc-Reactor Glowing Core Ring on top center
const arcRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.032, 12, 40), arcGlowMat);
arcRing.rotation.x = Math.PI / 2;
arcRing.position.y = 2.94;
cakeGroup.add(arcRing);

// Avengers Sprinkles on top
const sprinkleColors = [0xe62429, 0x00d4ff, 0xffd166, 0x1e56d9, 0xffffff];
const sprinkleGeo = new THREE.CapsuleGeometry(0.024, 0.06, 4, 8);
for (let i = 0; i < 48; i++) {
  const angle = i * 2.39996;
  const r = 0.42 + Math.sqrt(i / 48) * 1.02;
  const mat = new THREE.MeshStandardMaterial({
    color: sprinkleColors[i % sprinkleColors.length],
    roughness: 0.3,
  });
  const s = new THREE.Mesh(sprinkleGeo, mat);
  s.position.set(Math.cos(angle) * r, 2.94, Math.sin(angle) * r);
  s.rotation.set(Math.PI / 2, 0, angle);
  cakeGroup.add(s);
}

// 4. Candles: 9 Toy Avenger 3D Cutout Candles + Center Big "9" Lit Candle
const CANDLE_COUNT = 9;
const candles = [];
const smokeParticles = [];
let big9FlameGroup = null;
const big9WorldTip = new THREE.Vector3(0, 4.05, 0);

function createFlameGroup(scale = 1) {
  const flameGroup = new THREE.Group();
  const outerFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.052 * scale, 0.18 * scale, 12),
    new THREE.MeshBasicMaterial({ color: 0xff8c00, transparent: true, opacity: 0.94 })
  );
  const innerFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.028 * scale, 0.105 * scale, 10),
    new THREE.MeshBasicMaterial({ color: 0xfff7cc })
  );
  innerFlame.position.y = -0.02 * scale;
  flameGroup.add(outerFlame, innerFlame);
  return flameGroup;
}

// Big 3D "9" Number Lit Candle in the center (extinguishes with the final toy candle)
function addBig9Candle() {
  const nineGroup = new THREE.Group();
  nineGroup.position.set(0, 2.93, 0);

  const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 12), silverMat);
  peg.position.y = 0.11;
  nineGroup.add(peg);

  const nineShape = new THREE.Group();
  nineShape.position.y = 0.56;

  const topLoop = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.068, 16, 36), goldMat);
  topLoop.position.set(0, 0.16, 0);
  nineShape.add(topLoop);

  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.175, 0.16, 0),
    new THREE.Vector3(0.18, -0.06, 0),
    new THREE.Vector3(0.08, -0.24, 0),
    new THREE.Vector3(-0.12, -0.28, 0),
  ]);
  const tailGeo = new THREE.TubeGeometry(tailCurve, 24, 0.068, 14, false);
  const tailMesh = new THREE.Mesh(tailGeo, goldMat);
  nineShape.add(tailMesh);

  const tipCap = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 14), goldMat);
  tipCap.position.set(-0.12, -0.28, 0);
  nineShape.add(tipCap);

  const redAccent = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.025, 10, 32), heroRedMat);
  redAccent.position.set(0, 0.16, 0.055);
  nineShape.add(redAccent);

  nineGroup.add(nineShape);

  const wick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.09, 8),
    new THREE.MeshBasicMaterial({ color: 0x111111 })
  );
  wick.position.set(0, 0.98, 0);
  nineGroup.add(wick);

  big9FlameGroup = createFlameGroup(1.45);
  big9FlameGroup.position.set(0, 1.12, 0);
  nineGroup.add(big9FlameGroup);

  cakeGroup.add(nineGroup);
}

addBig9Candle();

// Build 9 Full-Body 3D Action-Figure Toy Candles (like real cake-topper toys!)
function createToyFigureCandle(hero) {
  const fig = new THREE.Group();

  const mat = (color, metal = 0.25, rough = 0.35) =>
    new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: rough });

  const skinMat = mat(0xffcfa8, 0.05, 0.55);
  const suitMat = mat(hero.suit, hero.metal || 0.25, 0.35);
  const accentMat = mat(hero.accent, hero.metal || 0.35, 0.3);
  const bootMat = mat(hero.boots || hero.accent, 0.2, 0.4);
  const headMat = mat(hero.headColor || hero.suit, hero.metal || 0.25, 0.35);

  // Scale Hulk slightly bulkier & taller
  const bulk = hero.id === 'hulk' ? 1.24 : 1.0;

  // 1. Legs & Boots
  const legGeo = new THREE.CapsuleGeometry(0.042 * bulk, 0.14, 6, 10);
  const bootGeo = new THREE.CylinderGeometry(0.044 * bulk, 0.05 * bulk, 0.1, 10);

  [-0.055 * bulk, 0.055 * bulk].forEach((lx) => {
    const leg = new THREE.Mesh(legGeo, hero.id === 'hulk' ? accentMat : suitMat);
    leg.position.set(lx, 0.16, 0);
    leg.castShadow = true;
    fig.add(leg);

    const boot = new THREE.Mesh(bootGeo, hero.id === 'hulk' ? suitMat : bootMat);
    boot.position.set(lx, 0.05, 0.01);
    boot.castShadow = true;
    fig.add(boot);
  });

  // 2. Muscular Torso
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.115 * bulk, 0.082 * bulk, 0.24, 14),
    suitMat
  );
  torso.position.y = 0.37;
  torso.scale.set(1, 1, 0.68);
  torso.castShadow = true;
  fig.add(torso);

  // Chest / Costume Signature Details
  if (hero.id === 'ironman') {
    // Glowing Arc Reactor on chest
    const arc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.026, 0.02, 14),
      new THREE.MeshBasicMaterial({ color: 0x00f0ff })
    );
    arc.rotation.x = Math.PI / 2;
    arc.position.set(0, 0.4, 0.075);
    fig.add(arc);
  } else if (hero.id === 'cap') {
    // White chest star
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.032, 0),
      mat(0xffffff, 0.1, 0.3)
    );
    star.scale.set(1, 1, 0.3);
    star.position.set(0, 0.4, 0.075);
    fig.add(star);
  } else if (hero.id === 'thor') {
    // 6 silver armor discs + flowing red cape
    const discGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.015, 10);
    const silverDiscMat = mat(0xd9e4f5, 0.85, 0.2);
    [[-0.04, 0.43], [0.04, 0.43], [-0.04, 0.37], [0.04, 0.37], [-0.035, 0.31], [0.035, 0.31]].forEach(([dx, dy]) => {
      const d = new THREE.Mesh(discGeo, silverDiscMat);
      d.rotation.x = Math.PI / 2;
      d.position.set(dx, dy, 0.072);
      fig.add(d);
    });
    const cape = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.38, 0.02),
      mat(0xb8141a, 0.1, 0.55)
    );
    cape.position.set(0, 0.27, -0.078);
    cape.rotation.x = 0.14;
    fig.add(cape);
  } else if (hero.id === 'panther') {
    // Silver Vibranium necklace
    const neck = new THREE.Mesh(
      new THREE.TorusGeometry(0.065, 0.012, 8, 20),
      mat(0xd9e4f5, 0.9, 0.2)
    );
    neck.rotation.x = Math.PI / 2.3;
    neck.position.set(0, 0.46, 0.02);
    fig.add(neck);
  } else if (hero.id === 'strange') {
    // Red Cloak of Levitation + green Eye of Agamotto
    const cape = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.38, 0.02),
      mat(0xc91822, 0.1, 0.5)
    );
    cape.position.set(0, 0.27, -0.078);
    cape.rotation.x = 0.12;
    fig.add(cape);
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0x00f59b })
    );
    eye.position.set(0, 0.4, 0.075);
    fig.add(eye);
  } else if (hero.id === 'marvel') {
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.032, 0),
      mat(0xffd166, 0.6, 0.25)
    );
    star.scale.set(1, 1, 0.3);
    star.position.set(0, 0.4, 0.075);
    fig.add(star);
  }

  // 3. Arms & Iconic Props
  const armGeo = new THREE.CapsuleGeometry(0.034 * bulk, 0.15, 6, 10);
  const leftArm = new THREE.Mesh(armGeo, hero.id === 'thor' ? mat(0xcbd5e1, 0.5, 0.35) : suitMat);
  leftArm.position.set(-0.145 * bulk, 0.36, 0);
  leftArm.rotation.z = 0.18;
  fig.add(leftArm);

  const rightArm = new THREE.Mesh(armGeo, hero.id === 'thor' ? mat(0xcbd5e1, 0.5, 0.35) : suitMat);
  rightArm.position.set(0.145 * bulk, 0.36, 0);
  rightArm.rotation.z = -0.18;
  if (hero.id === 'ironman') {
    // Repulsor raised arm pose
    rightArm.rotation.x = -0.9;
    rightArm.position.set(0.135, 0.41, 0.07);
    const palmGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.024, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0x00f0ff })
    );
    palmGlow.position.set(0.135, 0.43, 0.16);
    fig.add(palmGlow);
  }
  fig.add(rightArm);

  // Thor's Mjolnir Hammer in right hand
  if (hero.id === 'thor') {
    const handle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.01, 0.1, 8),
      mat(0x5c3a21, 0.1, 0.6)
    );
    handle.position.set(0.17, 0.25, 0.06);
    handle.rotation.x = Math.PI / 2.5;
    fig.add(handle);

    const hammerHead = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.065, 0.065),
      mat(0xcbd5e1, 0.85, 0.25)
    );
    hammerHead.position.set(0.17, 0.23, 0.11);
    fig.add(hammerHead);
  }

  // Captain America's Round Shield on left arm
  if (hero.id === 'cap') {
    const shieldGroup = new THREE.Group();
    shieldGroup.position.set(-0.175, 0.34, 0.04);
    shieldGroup.rotation.y = -Math.PI / 2.4;

    const rRing = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.022, 24), mat(0xc91822, 0.35, 0.3));
    rRing.rotation.x = Math.PI / 2;
    const wRing = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.026, 24), mat(0xffffff, 0.2, 0.3));
    wRing.rotation.x = Math.PI / 2;
    const bCenter = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.03, 24), mat(0x123b9e, 0.3, 0.3));
    bCenter.rotation.x = Math.PI / 2;

    shieldGroup.add(rRing, wRing, bCenter);
    fig.add(shieldGroup);
  }

  // 4. Head / Helmet / Mask
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.088 * bulk, 16, 16), headMat);
  head.position.y = 0.56;
  head.castShadow = true;
  fig.add(head);

  if (hero.id === 'ironman') {
    const faceplate = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.11, 0.05),
      accentMat
    );
    faceplate.position.set(0, 0.555, 0.058);
    fig.add(faceplate);
    const eyes = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.018, 0.02),
      new THREE.MeshBasicMaterial({ color: 0x00f0ff })
    );
    eyes.position.set(0, 0.57, 0.082);
    fig.add(eyes);
  } else if (hero.id === 'thor') {
    // Silver winged helmet + face
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 12), skinMat);
    face.position.set(0, 0.545, 0.025);
    fig.add(face);
    [-0.085, 0.085].forEach((wx) => {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.08, 0.02), mat(0xe2e8f0, 0.8, 0.2));
      wing.position.set(wx, 0.61, 0);
      wing.rotation.z = wx < 0 ? 0.35 : -0.35;
      fig.add(wing);
    });
  } else if (hero.id === 'cap') {
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), skinMat);
    face.position.set(0, 0.535, 0.028);
    fig.add(face);
  } else if (hero.id === 'hulk') {
    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.092 * bulk, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2),
      mat(0x111111, 0.05, 0.8)
    );
    hair.position.y = 0.57;
    fig.add(hair);
  } else if (hero.id === 'panther') {
    [-0.048, 0.048].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.055, 8), headMat);
      ear.position.set(ex, 0.65, 0);
      fig.add(ear);
    });
  } else if (hero.id === 'spidey') {
    [-0.035, 0.035].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), mat(0xffffff, 0.1, 0.2));
      eye.scale.set(1.2, 0.7, 0.5);
      eye.position.set(ex, 0.57, 0.075);
      fig.add(eye);
    });
  } else if (hero.id === 'strange') {
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.078, 12, 12), skinMat);
    face.position.set(0, 0.55, 0.02);
    fig.add(face);
  } else if (hero.id === 'antman') {
    const lenses = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.03, 0.02),
      new THREE.MeshBasicMaterial({ color: 0xff2a2a })
    );
    lenses.position.set(0, 0.56, 0.08);
    fig.add(lenses);
  }

  return fig;
}

const avengersRoster = [
  { id: 'thor', suit: 0x1e202b, accent: 0xcbd5e1, boots: 0x111115, headColor: 0xcbd5e1, metal: 0.45 },
  { id: 'ironman', suit: 0xc91822, accent: 0xffd166, boots: 0xc91822, headColor: 0xc91822, metal: 0.8 },
  { id: 'hulk', suit: 0x38b000, accent: 0x5a189a, boots: 0x38b000, headColor: 0x38b000, metal: 0.05 },
  { id: 'cap', suit: 0x123b9e, accent: 0xc91822, boots: 0xc91822, headColor: 0x123b9e, metal: 0.2 },
  { id: 'panther', suit: 0x14141d, accent: 0xd9e4f5, boots: 0x14141d, headColor: 0x14141d, metal: 0.6 },
  { id: 'spidey', suit: 0xe62429, accent: 0x1e56d9, boots: 0xe62429, headColor: 0xe62429, metal: 0.15 },
  { id: 'strange', suit: 0x1d3557, accent: 0xc91822, boots: 0x14141d, headColor: 0x1b1b26, metal: 0.2 },
  { id: 'marvel', suit: 0xc91822, accent: 0x123b9e, boots: 0xc91822, headColor: 0xffd166, metal: 0.35 },
  { id: 'antman', suit: 0x9e1b24, accent: 0x1e202b, boots: 0x1e202b, headColor: 0xcbd5e1, metal: 0.55 },
];

const wickGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.075, 6);

for (let i = 0; i < CANDLE_COUNT; i++) {
  const hero = avengersRoster[i];
  const angle = (i / CANDLE_COUNT) * Math.PI * 2;
  const x = Math.cos(angle) * 1.18;
  const z = Math.sin(angle) * 1.18;

  const candleGroup = new THREE.Group();
  candleGroup.position.set(x, 2.93, z);
  candleGroup.lookAt(Math.cos(angle) * 4, 2.93, Math.sin(angle) * 4);

  const toyFigure = createToyFigureCandle(hero);
  candleGroup.add(toyFigure);

  const wick = new THREE.Mesh(wickGeo, new THREE.MeshBasicMaterial({ color: 0x111111 }));
  wick.position.y = 0.68;
  candleGroup.add(wick);

  const flameGroup = createFlameGroup(1.0);
  flameGroup.position.y = 0.79;
  candleGroup.add(flameGroup);

  cakeGroup.add(candleGroup);
  candles.push({
    lit: true,
    flameGroup,
    worldTip: new THREE.Vector3(x, 3.74, z),
    phase: (i + 1) * 0.7,
  });
}

function spawnSmoke(pos) {
  const geo = new THREE.SphereGeometry(0.048, 7, 7);
  for (let i = 0; i < 5; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xdbe6f6,
      transparent: true,
      opacity: 0.55,
    });
    const puff = new THREE.Mesh(geo, mat);
    puff.position.copy(pos);
    puff.position.x += (Math.random() - 0.5) * 0.07;
    puff.position.z += (Math.random() - 0.5) * 0.07;
    cakeGroup.add(puff);
    smokeParticles.push({
      mesh: puff,
      vy: 0.015 + Math.random() * 0.012,
      vx: (Math.random() - 0.5) * 0.007,
      vz: (Math.random() - 0.5) * 0.007,
      life: 1.0,
    });
  }
}

// Loud Mobile-Friendly Audio Engine: Avengers Heroic Entry Loop + Happy Birthday Tune
let musicCtx = null;
let heroLoopTimer = null;
let heroMasterGain = null;
let isHeroMusicPlaying = false;
let isMuted = false;

function ensureMusicCtx() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!musicCtx) {
    musicCtx = new AudioCtx();
  }
  if (musicCtx.state === 'suspended') {
    musicCtx.resume().catch(() => {});
  }
  return musicCtx;
}

function scheduleHeroPhrase() {
  if (!isHeroMusicPlaying || isMuted || !musicCtx || musicCtx.state !== 'running') return;

  const ctx = musicCtx;
  if (!heroMasterGain) {
    heroMasterGain = ctx.createGain();
    heroMasterGain.gain.setValueAtTime(0.55, ctx.currentTime);
    heroMasterGain.connect(ctx.destination);
  }

  // Warm brass low-pass filter for cinematic Avengers-style fanfare
  const brassFilter = ctx.createBiquadFilter();
  brassFilter.type = 'lowpass';
  brassFilter.frequency.setValueAtTime(1450, ctx.currentTime);
  brassFilter.connect(heroMasterGain);

  // Heroic E-minor cinematic fanfare motif: [leadHz, startBeat, durBeats, bassHz]
  const beat = 0.34;
  const motif = [
    [164.81, 0.0, 1.5, 82.41],   // E3 heroic call
    [164.81, 1.5, 0.5, 0],       // E3
    [246.94, 2.0, 1.0, 82.41],   // B3 fifth leap
    [220.00, 3.0, 0.5, 0],       // A3
    [196.00, 3.5, 0.5, 0],       // G3
    [185.00, 4.0, 1.5, 65.41],   // F#3 (over C2 bass)
    [164.81, 5.5, 0.5, 0],       // E3
    [246.94, 6.0, 1.0, 98.00],   // B3 (over G2 bass)
    [293.66, 7.0, 1.0, 73.42],   // D4 heroic lift (over D2 bass)
    [329.63, 8.0, 2.0, 82.41],   // E4 soaring peak
    [293.66, 10.0, 0.75, 0],     // D4
    [246.94, 10.75, 1.25, 61.74],// B3 resolve
  ];

  const t0 = ctx.currentTime + 0.05;
  motif.forEach(([freq, startB, durB, bass]) => {
    const start = t0 + startB * beat;
    const dur = durB * beat;

    // Dual detuned sawtooth/triangle brass stack
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const env = ctx.createGain();

    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, start);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 1.004, start);

    env.gain.setValueAtTime(0.001, start);
    env.gain.linearRampToValueAtTime(0.32, start + 0.04);
    env.gain.exponentialRampToValueAtTime(0.001, start + dur * 0.96);

    osc1.connect(env);
    osc2.connect(env);
    env.connect(brassFilter);

    osc1.start(start);
    osc2.start(start);
    osc1.stop(start + dur + 0.02);
    osc2.stop(start + dur + 0.02);

    if (bass > 0) {
      const bOsc = ctx.createOscillator();
      const bEnv = ctx.createGain();
      bOsc.type = 'triangle';
      bOsc.frequency.setValueAtTime(bass, start);
      bEnv.gain.setValueAtTime(0.001, start);
      bEnv.gain.linearRampToValueAtTime(0.38, start + 0.03);
      bEnv.gain.exponentialRampToValueAtTime(0.001, start + dur * 1.1);
      bOsc.connect(bEnv);
      bEnv.connect(heroMasterGain);
      bOsc.start(start);
      bOsc.stop(start + dur + 0.04);
    }
  });
}

function startAvengersThemeLoop() {
  if (isHeroMusicPlaying || allOut) return;
  const ctx = ensureMusicCtx();
  isHeroMusicPlaying = true;

  if (heroMasterGain) {
    heroMasterGain.gain.cancelScheduledValues(ctx.currentTime);
    heroMasterGain.gain.setValueAtTime(isMuted ? 0 : 0.55, ctx.currentTime);
  }

  scheduleHeroPhrase();
  // 12 beats * 0.34s = 4.08s per loop
  heroLoopTimer = setInterval(scheduleHeroPhrase, 4080);
}

function stopAvengersTheme() {
  isHeroMusicPlaying = false;
  if (heroLoopTimer) {
    clearInterval(heroLoopTimer);
    heroLoopTimer = null;
  }
  if (heroMasterGain && musicCtx) {
    heroMasterGain.gain.cancelScheduledValues(musicCtx.currentTime);
    heroMasterGain.gain.exponentialRampToValueAtTime(0.0001, musicCtx.currentTime + 0.18);
  }
}

// Attempt autoplay on open + unlock on first interaction if browser blocks autoplay
window.addEventListener('DOMContentLoaded', () => {
  startAvengersThemeLoop();
});

const unlockAudioOnce = () => {
  if (!allOut && !isMuted) {
    ensureMusicCtx();
    if (!isHeroMusicPlaying) {
      startAvengersThemeLoop();
    } else if (musicCtx && musicCtx.state === 'running') {
      scheduleHeroPhrase();
    }
  }
  window.removeEventListener('pointerdown', unlockAudioOnce);
  window.removeEventListener('keydown', unlockAudioOnce);
};
window.addEventListener('pointerdown', unlockAudioOnce);
window.addEventListener('keydown', unlockAudioOnce);

if (btnSoundToggle) {
  btnSoundToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    isMuted = !isMuted;
    btnSoundToggle.textContent = isMuted ? '🔇 મ્યુઝિક બંધ' : '🔊 મ્યુઝિક ચાલુ';
    ensureMusicCtx();
    if (heroMasterGain && musicCtx) {
      heroMasterGain.gain.setValueAtTime(isMuted ? 0 : 0.55, musicCtx.currentTime);
    }
    if (!isMuted && !allOut) {
      if (!isHeroMusicPlaying) startAvengersThemeLoop();
      else scheduleHeroPhrase();
    }
  });
}

function playBirthdayChime() {
  if (isMuted) return;
  try {
    const ctx = ensureMusicCtx();

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-14, ctx.currentTime);
    compressor.knee.setValueAtTime(12, ctx.currentTime);
    compressor.ratio.setValueAtTime(6, ctx.currentTime);
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.95, ctx.currentTime);
    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    const score = [
      // Phrase 1: Happy Birthday to you
      [523.25, 0.24, 261.63], [523.25, 0.18, 0], [587.33, 0.42, 261.63],
      [523.25, 0.42, 261.63], [698.46, 0.42, 349.23], [659.25, 0.78, 261.63],
      // Phrase 2: Happy Birthday to you
      [523.25, 0.24, 392.00], [523.25, 0.18, 0], [587.33, 0.42, 392.00],
      [523.25, 0.42, 392.00], [783.99, 0.42, 392.00], [698.46, 0.78, 349.23],
      // Phrase 3: Happy Birthday dear Dhairya
      [523.25, 0.24, 261.63], [523.25, 0.18, 0], [1046.50, 0.44, 261.63],
      [880.00, 0.42, 349.23], [698.46, 0.40, 349.23], [659.25, 0.40, 261.63], [587.33, 0.65, 392.00],
      // Phrase 4: Happy Birthday to you!
      [932.33, 0.24, 349.23], [932.33, 0.18, 0], [880.00, 0.44, 349.23],
      [698.46, 0.42, 261.63], [783.99, 0.44, 392.00], [698.46, 0.95, 261.63],
    ];

    let time = ctx.currentTime + 0.06;
    score.forEach(([freq, dur, bass]) => {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, time);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 2, time);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.32, time);

      noteGain.gain.setValueAtTime(0.001, time);
      noteGain.gain.linearRampToValueAtTime(0.55, time + 0.02);
      noteGain.gain.exponentialRampToValueAtTime(0.001, time + dur);

      osc1.connect(noteGain);
      osc2.connect(overtoneGain);
      overtoneGain.connect(noteGain);
      noteGain.connect(compressor);

      osc1.start(time);
      osc2.start(time);
      osc1.stop(time + dur + 0.03);
      osc2.stop(time + dur + 0.03);

      if (bass > 0) {
        const bassOsc = ctx.createOscillator();
        const bassGain = ctx.createGain();
        bassOsc.type = 'triangle';
        bassOsc.frequency.setValueAtTime(bass, time);
        bassGain.gain.setValueAtTime(0.001, time);
        bassGain.gain.linearRampToValueAtTime(0.24, time + 0.025);
        bassGain.gain.exponentialRampToValueAtTime(0.001, time + dur * 0.95);
        bassOsc.connect(bassGain);
        bassGain.connect(compressor);
        bassOsc.start(time);
        bassOsc.stop(time + dur + 0.03);
      }

      time += dur + 0.04;
    });
  } catch {
    // Ignore if audio playback is blocked
  }
}

// Blow & Candle Extinguishing Logic
let blowStrength = 0;
let allOut = false;
let extinguishCooldown = 0;

function updateCandleCountUI() {
  const litCount = candles.filter((c) => c.lit).length;
  candlesRemainingEl.textContent = `🕯️ ${litCount} / ${CANDLE_COUNT} મીણબત્તી ચાલુ છે`;
  candleGlowLight.intensity = (litCount / CANDLE_COUNT) * 3.4;
}

function extinguishNextCandle() {
  const litCandles = candles.filter((c) => c.lit);
  if (litCandles.length === 0) return;

  const target = litCandles[Math.floor(Math.random() * litCandles.length)];
  target.lit = false;
  target.flameGroup.visible = false;
  spawnSmoke(target.worldTip);
  updateCandleCountUI();

  if (candles.every((c) => !c.lit) && !allOut) {
    allOut = true;
    onAllCandlesOut();
  }
}

function onAllCandlesOut() {
  stopAvengersTheme();
  if (big9FlameGroup) {
    big9FlameGroup.visible = false;
    spawnSmoke(big9WorldTip);
  }
  blowGuide.classList.add('hidden');
  micStatusText.textContent = '🎉 બધી જ 9 મીણબત્તી ઓલવાઈ ગઈ!';
  blowMeterFill.style.width = '100%';
  playBirthdayChime();

  if (typeof window.confetti === 'function') {
    const colors = ['#e62429', '#00d4ff', '#ffd166', '#1e56d9', '#ffffff'];
    window.confetti({ particleCount: 100, spread: 80, origin: { y: 0.55 }, colors });
    setTimeout(() => {
      window.confetti({ particleCount: 65, angle: 60, spread: 55, origin: { x: 0 }, colors });
      window.confetti({ particleCount: 65, angle: 120, spread: 55, origin: { x: 1 }, colors });
    }, 300);
  }

  celebrationBanner.classList.remove('hidden');
}

function relightCandles() {
  allOut = false;
  blowStrength = 0;
  blowMeterFill.style.width = '0%';
  if (big9FlameGroup) {
    big9FlameGroup.visible = true;
  }
  if (big9FlameGroup && !allOut) {
    const f = Math.sin(elapsed * 15) * 0.12 + Math.cos(elapsed * 21) * 0.08;
    big9FlameGroup.scale.set(1 - blowStrength * 0.25, Math.max(0.45, 1 + f - blowStrength * 0.3), 1 - blowStrength * 0.25);
    big9FlameGroup.rotation.z = blowStrength * 0.75 + f * 0.35;
  }

  candles.forEach((c) => {
    c.lit = true;
    c.flameGroup.visible = true;
  });
  updateCandleCountUI();
  celebrationBanner.classList.add('hidden');
  if (micActive) {
    blowGuide.classList.remove('hidden');
  }
  if (!isMuted) {
    startAvengersThemeLoop();
  }
}

// Microphone Blow Detection with Auto-Calibration (Time-Domain RMS + Full-Spectrum)
let audioCtx = null;
let analyser = null;
let freqData = null;
let timeData = null;
let micActive = false;
let calibratingFrames = 0;
let calibrationSkip = 12;
let calFreqSamples = [];
let calRmsSamples = [];
let baselineFreq = 0;
let baselineRms = 0;

async function enableMicrophone() {
  if (micActive) return;
  ensureMusicCtx();
  try {
    micStatusText.textContent = '🎙️ માઈકની પરવાનગી આપો...';
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
    });
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') {
      await audioCtx.resume();
    }
    const source = audioCtx.createMediaStreamSource(stream);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.4;
    source.connect(analyser);
    freqData = new Uint8Array(analyser.frequencyBinCount);
    timeData = new Uint8Array(analyser.fftSize);

    calibrationSkip = 12;
    calibratingFrames = 30;
    calFreqSamples = [];
    calRmsSamples = [];
    baselineFreq = 0;
    baselineRms = 0;
    micActive = true;

    btnEnableMic.classList.add('listening');
    btnEnableMic.innerHTML = '<span class="btn-icon">🎙️</span> તૈયાર થઈ રહ્યું છે...';
    micStatusText.textContent = '🎙️ આજુબાજુનો અવાજ ચેક થાય છે...';
  } catch {
    micStatusText.textContent = '⚠️ ફૂંક મારવા માટે માઈકની પરવાનગી આપો!';
  }
}

btnEnableMic.addEventListener('click', enableMicrophone);

// Smooth Animated Stage Transitions
function switchStage(fromEl, toEl, onEnter) {
  fromEl.classList.add('leaving');
  setTimeout(() => {
    fromEl.classList.remove('active', 'leaving');
    toEl.classList.add('active');
    if (typeof onEnter === 'function') onEnter();
  }, 380);
}

btnNextStage.addEventListener('click', () => {
  switchStage(stageCake, stageCard, () => {
    if (typeof window.initScratchCard === 'function') {
      window.initScratchCard();
    }
  });
});

btnBackCake.addEventListener('click', () => {
  switchStage(stageCard, stageCake, relightCandles);
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();
  const elapsed = clock.getElapsedTime();

  if (cakeGroup.scale.x < 0.999) {
    const nextScale = THREE.MathUtils.lerp(cakeGroup.scale.x, 1, 0.08);
    cakeGroup.scale.set(nextScale, nextScale, nextScale);
  }

  let micLevel = 0;
  if (micActive && analyser && !allOut) {
    analyser.getByteFrequencyData(freqData);
    analyser.getByteTimeDomainData(timeData);

    let freqSum = 0;
    const bins = Math.min(64, freqData.length);
    for (let i = 1; i < bins; i++) {
      freqSum += freqData[i];
    }
    const avgFreq = freqSum / (bins - 1);

    let sqSum = 0;
    for (let i = 0; i < timeData.length; i++) {
      const centered = timeData[i] - 128;
      sqSum += centered * centered;
    }
    const rms = Math.sqrt(sqSum / timeData.length);

    if (calibrationSkip > 0) {
      calibrationSkip--;
    } else if (calibratingFrames > 0) {
      calFreqSamples.push(avgFreq);
      calRmsSamples.push(rms);
      calibratingFrames--;
      if (calibratingFrames === 0) {
        calFreqSamples.sort((a, b) => a - b);
        calRmsSamples.sort((a, b) => a - b);
        const mid = Math.floor(calFreqSamples.length / 2);
        baselineFreq = calFreqSamples[mid];
        baselineRms = calRmsSamples[mid];

        blowGuide.classList.remove('hidden');
        btnEnableMic.innerHTML = '<span class="btn-icon">🌬️</span> હવે માઈકમાં ફૂંક મારો!';
        micStatusText.textContent = '🌬️ હવાની તાકાત: માઈક તરફ ફૂંક મારો!';
      }
    } else {
      const freqDelta = Math.max(0, avgFreq - (baselineFreq + 10));
      const rmsDelta = Math.max(0, rms - (baselineRms + 3.5));
      const freqLevel = Math.min(1, freqDelta / 32);
      const rmsLevel = Math.min(1, rmsDelta / 16);
      micLevel = Math.max(freqLevel, rmsLevel);
    }
  }

  if (micActive && calibrationSkip === 0 && calibratingFrames === 0 && !allOut) {
    blowStrength = blowStrength * 0.65 + micLevel * 0.35;
  } else if (!allOut) {
    blowStrength = Math.max(0, blowStrength - dt * 1.8);
  }

  if (!allOut) {
    blowMeterFill.style.width = `${Math.round(blowStrength * 100)}%`;
  }

  if (blowStrength > 0.35 && !allOut) {
    extinguishCooldown -= dt;
    if (extinguishCooldown <= 0) {
      extinguishNextCandle();
      extinguishCooldown = 0.14;
    }
  } else {
    extinguishCooldown = 0;
  }

  if (big9FlameGroup && !allOut) {
    const f = Math.sin(elapsed * 15) * 0.12 + Math.cos(elapsed * 21) * 0.08;
    big9FlameGroup.scale.set(1 - blowStrength * 0.25, Math.max(0.45, 1 + f - blowStrength * 0.3), 1 - blowStrength * 0.25);
    big9FlameGroup.rotation.z = blowStrength * 0.75 + f * 0.35;
  }

  candles.forEach((c) => {
    if (!c.lit) return;
    const flicker = Math.sin(elapsed * 16 + c.phase) * 0.12 + Math.cos(elapsed * 23 + c.phase) * 0.08;
    const tilt = blowStrength * 0.75;
    c.flameGroup.scale.set(
      1 - blowStrength * 0.25,
      Math.max(0.45, 1 + flicker - blowStrength * 0.3),
      1 - blowStrength * 0.25
    );
    c.flameGroup.rotation.z = tilt + flicker * 0.35;
  });

  for (let i = smokeParticles.length - 1; i >= 0; i--) {
    const p = smokeParticles[i];
    p.mesh.position.y += p.vy;
    p.mesh.position.x += p.vx;
    p.mesh.position.z += p.vz;
    p.mesh.scale.multiplyScalar(1.025);
    p.life -= 0.02;
    p.mesh.material.opacity = Math.max(0, p.life * 0.55);
    if (p.life <= 0) {
      cakeGroup.remove(p.mesh);
      smokeParticles.splice(i, 1);
    }
  }

  controls.update();
  renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
  if (!container.clientWidth || !container.clientHeight) return;
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
});
