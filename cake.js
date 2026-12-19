import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const container = document.getElementById('cake-canvas-container');
const btnEnableMic = document.getElementById('btn-enable-mic');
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

// 4. Candles: 8 Hero Ring Candles + 1 Big Lit "9" Number Candle = 9 Candles Total!
const CANDLE_COUNT = 9;
const candles = [];
const smokeParticles = [];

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

// Big 3D "9" Number Lit Candle in the center
function addBig9Candle() {
  const nineGroup = new THREE.Group();
  nineGroup.position.set(0, 2.93, 0);

  // Candle peg
  const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 12), silverMat);
  peg.position.y = 0.11;
  nineGroup.add(peg);

  // 3D "9" body in Comic Gold with Hero Red outline accent
  const nineShape = new THREE.Group();
  nineShape.position.y = 0.56;

  // Top loop of "9"
  const topLoop = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.068, 16, 36), goldMat);
  topLoop.position.set(0, 0.16, 0);
  nineShape.add(topLoop);

  // Vertical curved tail of "9"
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.175, 0.16, 0),
    new THREE.Vector3(0.18, -0.06, 0),
    new THREE.Vector3(0.08, -0.24, 0),
    new THREE.Vector3(-0.12, -0.28, 0),
  ]);
  const tailGeo = new THREE.TubeGeometry(tailCurve, 24, 0.068, 14, false);
  const tailMesh = new THREE.Mesh(tailGeo, goldMat);
  nineShape.add(tailMesh);

  // End cap sphere on tail tip
  const tipCap = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 14), goldMat);
  tipCap.position.set(-0.12, -0.28, 0);
  nineShape.add(tipCap);

  // Red hero stripe ring on top of "9"
  const redAccent = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.025, 10, 32), heroRedMat);
  redAccent.position.set(0, 0.16, 0.055);
  nineShape.add(redAccent);

  nineGroup.add(nineShape);

  // Wick & Big Flame on top of the "9"
  const wick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.09, 8),
    new THREE.MeshBasicMaterial({ color: 0x111111 })
  );
  wick.position.set(0, 0.98, 0);
  nineGroup.add(wick);

  const flameGroup = createFlameGroup(1.45);
  flameGroup.position.set(0, 1.12, 0);
  nineGroup.add(flameGroup);

  cakeGroup.add(nineGroup);
  candles.push({
    lit: true,
    flameGroup,
    worldTip: new THREE.Vector3(0, 4.05, 0),
    phase: 0.3,
  });
}

addBig9Candle();

// 8 Hero Candles in a ring around the big "9" candle
const candlePalette = [0xe62429, 0x1e56d9, 0xffd166, 0x00d4ff];
const candleGeo = new THREE.CylinderGeometry(0.052, 0.054, 0.56, 14);
const wickGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.075, 6);

for (let i = 0; i < 8; i++) {
  const angle = (i / 8) * Math.PI * 2;
  const x = Math.cos(angle) * 1.12;
  const z = Math.sin(angle) * 1.12;

  const candleGroup = new THREE.Group();
  candleGroup.position.set(x, 2.93, z);

  const color = candlePalette[i % candlePalette.length];
  const bodyMat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.28,
    metalness: 0.25,
  });
  const body = new THREE.Mesh(candleGeo, bodyMat);
  body.position.y = 0.28;
  body.castShadow = true;
  candleGroup.add(body);

  const wick = new THREE.Mesh(wickGeo, new THREE.MeshBasicMaterial({ color: 0x111111 }));
  wick.position.y = 0.59;
  candleGroup.add(wick);

  const flameGroup = createFlameGroup(1.05);
  flameGroup.position.y = 0.7;
  candleGroup.add(flameGroup);

  cakeGroup.add(candleGroup);
  candles.push({
    lit: true,
    flameGroup,
    worldTip: new THREE.Vector3(x, 3.65, z),
    phase: (i + 1) * 0.75,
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

// Loud Mobile-Friendly Full "Happy Birthday to You" Arrangement
let musicCtx = null;

function ensureMusicCtx() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!musicCtx) {
    musicCtx = new AudioCtx();
  }
  if (musicCtx.state === 'suspended') {
    musicCtx.resume();
  }
  return musicCtx;
}

function playBirthdayChime() {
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
  candlesRemainingEl.textContent = `🕯️ ${litCount} / ${CANDLE_COUNT} candles lit`;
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
  blowGuide.classList.add('hidden');
  micStatusText.textContent = '🎉 All 9 candles blown out!';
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
  candles.forEach((c) => {
    c.lit = true;
    c.flameGroup.visible = true;
  });
  updateCandleCountUI();
  celebrationBanner.classList.add('hidden');
  if (micActive) {
    blowGuide.classList.remove('hidden');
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
    micStatusText.textContent = '🎙️ Mic: Requesting permission...';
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
    btnEnableMic.innerHTML = '<span class="btn-icon">🎙️</span> Calibrating...';
    micStatusText.textContent = '🎙️ Mic: Calibrating room noise...';
  } catch {
    micStatusText.textContent = '⚠️ Please allow microphone access to blow!';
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
        btnEnableMic.innerHTML = '<span class="btn-icon">🌬️</span> Blow Air Into Mic Now!';
        micStatusText.textContent = '🌬️ Air Power: Blow toward mic!';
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
