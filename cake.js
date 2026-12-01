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
camera.position.set(0, 4.6, 8.4);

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
controls.autoRotateSpeed = 0.85;
controls.minPolarAngle = Math.PI / 4.5;
controls.maxPolarAngle = Math.PI / 2.15;
controls.target.set(0, 1.55, 0);

// Classy Gold & Black Lighting
const hemiLight = new THREE.HemisphereLight(0xfff1d0, 0x121016, 0.95);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfff4d6, 2.0);
keyLight.position.set(4, 7, 5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
scene.add(keyLight);

const goldRimLeft = new THREE.PointLight(0xffd166, 2.5, 14);
goldRimLeft.position.set(-4.5, 3.5, -2.5);
scene.add(goldRimLeft);

const warmRimRight = new THREE.PointLight(0xffb703, 2.2, 14);
warmRimRight.position.set(4.5, 3.0, -3.0);
scene.add(warmRimRight);

const candleGlowLight = new THREE.PointLight(0xffaa33, 3.5, 11);
candleGlowLight.position.set(0, 3.7, 0);
scene.add(candleGlowLight);

// Cake Group (starts slightly lowered for smooth entrance animation)
const cakeGroup = new THREE.Group();
cakeGroup.scale.set(0.88, 0.88, 0.88);
scene.add(cakeGroup);

// 1. Matte Black & Brushed Gold Pedestal Cake Stand
const blackStandMat = new THREE.MeshStandardMaterial({
  color: 0x111115,
  roughness: 0.25,
  metalness: 0.65,
});
const goldMat = new THREE.MeshStandardMaterial({
  color: 0xe6be53,
  metalness: 0.9,
  roughness: 0.2,
});

const baseFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.35, 0.22, 48), blackStandMat);
baseFoot.position.y = 0.11;
cakeGroup.add(baseFoot);

const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.58, 0.45, 36), goldMat);
stem.position.y = 0.42;
cakeGroup.add(stem);

const plate = new THREE.Mesh(new THREE.CylinderGeometry(2.72, 2.65, 0.16, 64), blackStandMat);
plate.position.y = 0.7;
plate.receiveShadow = true;
cakeGroup.add(plate);

const plateTrim = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.03, 12, 64), goldMat);
plateTrim.rotation.x = Math.PI / 2;
plateTrim.position.y = 0.72;
cakeGroup.add(plateTrim);

// 2. Bottom Tier — Deep Obsidian Chocolate + Champagne Cream Filling + Molten Gold Ganache
const darkChocolateMat = new THREE.MeshStandardMaterial({
  color: 0x1a120e,
  roughness: 0.58,
  metalness: 0.06,
});
const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.18, 1.15, 64), darkChocolateMat);
tier1.position.y = 1.35;
tier1.castShadow = true;
tier1.receiveShadow = true;
cakeGroup.add(tier1);

const champagneCreamMat = new THREE.MeshStandardMaterial({
  color: 0xf7e7ce,
  roughness: 0.38,
  metalness: 0.06,
});
const fillingBand = new THREE.Mesh(new THREE.CylinderGeometry(2.165, 2.165, 0.12, 64), champagneCreamMat);
fillingBand.position.y = 1.35;
cakeGroup.add(fillingBand);

const moltenGoldMat = new THREE.MeshStandardMaterial({
  color: 0xd4af37,
  roughness: 0.22,
  metalness: 0.75,
});
const ganacheCap1 = new THREE.Mesh(new THREE.CylinderGeometry(2.17, 2.17, 0.14, 64), moltenGoldMat);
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

addFrostingDrips(2.16, 1.88, 26, moltenGoldMat);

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
addPipedDollops(2.18, 0.84, 34, champagneCreamMat);

// 3. Top Tier — Velvet Black Fondant + Gold Leaf Drips
const velvetBlackMat = new THREE.MeshStandardMaterial({
  color: 0x16141a,
  roughness: 0.42,
  metalness: 0.14,
});
const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.55, 0.95, 64), velvetBlackMat);
tier2.position.y = 2.42;
tier2.castShadow = true;
tier2.receiveShadow = true;
cakeGroup.add(tier2);

const ganacheCap2 = new THREE.Mesh(new THREE.CylinderGeometry(1.54, 1.54, 0.14, 64), moltenGoldMat);
ganacheCap2.position.y = 2.86;
cakeGroup.add(ganacheCap2);

addFrostingDrips(1.53, 2.84, 20, moltenGoldMat);
addPipedDollops(1.55, 2.0, 26, goldMat);

// Gold & pearl dragees scattered on top
const pearlGeo = new THREE.SphereGeometry(0.032, 10, 10);
for (let i = 0; i < 48; i++) {
  const angle = i * 2.39996;
  const r = 0.28 + Math.sqrt(i / 48) * 1.15;
  const mat = i % 2 === 0 ? goldMat : champagneCreamMat;
  const p = new THREE.Mesh(pearlGeo, mat);
  p.position.set(Math.cos(angle) * r, 2.94, Math.sin(angle) * r);
  cakeGroup.add(p);
}

// 4. Center Luxury Gold "32" Topper
function create32Topper() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = '900 112px Cinzel, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.shadowColor = '#d4af37';
  ctx.shadowBlur = 20;
  const grad = ctx.createLinearGradient(60, 20, 196, 140);
  grad.addColorStop(0, '#fff1b8');
  grad.addColorStop(0.5, '#d4af37');
  grad.addColorStop(1, '#ffe699');
  ctx.fillStyle = grad;
  ctx.fillText('32', 128, 82);

  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.strokeText('32', 128, 82);

  const tex = new THREE.CanvasTexture(canvas);
  const topperGroup = new THREE.Group();

  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 0.6),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
  );
  sign.position.y = 3.72;
  topperGroup.add(sign);

  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.58, 10), goldMat);
  stick.position.y = 3.18;
  topperGroup.add(stick);

  return topperGroup;
}
cakeGroup.add(create32Topper());

// 5. 32 Blowable Candles (20 outer ring + 12 inner ring = 32!)
const CANDLE_COUNT = 32;
const candles = [];
const smokeParticles = [];

const candlePalette = [0xd4af37, 0xf7e7ce, 0x222028, 0xffe699];
const candleGeo = new THREE.CylinderGeometry(0.04, 0.042, 0.52, 12);
const wickGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.07, 6);
const outerFlameGeo = new THREE.ConeGeometry(0.05, 0.17, 12);
const innerFlameGeo = new THREE.ConeGeometry(0.026, 0.1, 10);

function addCandleAt(x, z, index) {
  const candleGroup = new THREE.Group();
  candleGroup.position.set(x, 2.93, z);

  const color = candlePalette[index % candlePalette.length];
  const bodyMat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.28,
    metalness: color === 0xd4af37 || color === 0xffe699 ? 0.75 : 0.15,
  });
  const body = new THREE.Mesh(candleGeo, bodyMat);
  body.position.y = 0.26;
  body.castShadow = true;
  candleGroup.add(body);

  const wick = new THREE.Mesh(wickGeo, new THREE.MeshBasicMaterial({ color: 0x111111 }));
  wick.position.y = 0.55;
  candleGroup.add(wick);

  const flameGroup = new THREE.Group();
  flameGroup.position.y = 0.65;

  const outerFlame = new THREE.Mesh(
    outerFlameGeo,
    new THREE.MeshBasicMaterial({ color: 0xff8c00, transparent: true, opacity: 0.92 })
  );
  const innerFlame = new THREE.Mesh(
    innerFlameGeo,
    new THREE.MeshBasicMaterial({ color: 0xfff6c4 })
  );
  innerFlame.position.y = -0.02;

  flameGroup.add(outerFlame);
  flameGroup.add(innerFlame);
  candleGroup.add(flameGroup);

  cakeGroup.add(candleGroup);
  candles.push({
    lit: true,
    flameGroup,
    worldTip: new THREE.Vector3(x, 3.6, z),
    phase: index * 0.65,
  });
}

// Outer ring: 20 candles
for (let i = 0; i < 20; i++) {
  const angle = (i / 20) * Math.PI * 2;
  addCandleAt(Math.cos(angle) * 1.25, Math.sin(angle) * 1.25, i);
}
// Inner ring: 12 candles
for (let i = 0; i < 12; i++) {
  const angle = (i / 12) * Math.PI * 2 + 0.25;
  addCandleAt(Math.cos(angle) * 0.72, Math.sin(angle) * 0.72, i + 20);
}

function spawnSmoke(pos) {
  const geo = new THREE.SphereGeometry(0.045, 7, 7);
  for (let i = 0; i < 4; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xe6e0d4,
      transparent: true,
      opacity: 0.55,
    });
    const puff = new THREE.Mesh(geo, mat);
    puff.position.copy(pos);
    puff.position.x += (Math.random() - 0.5) * 0.06;
    puff.position.z += (Math.random() - 0.5) * 0.06;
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

// Improved Full "Happy Birthday to You" Music-Box / Electric-Piano Arrangement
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

    // Master compressor + boost so mobile speakers play loudly without clipping
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-14, ctx.currentTime);
    compressor.knee.setValueAtTime(12, ctx.currentTime);
    compressor.ratio.setValueAtTime(6, ctx.currentTime);
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.95, ctx.currentTime);
    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Full 4-phrase melody (C5-C6 range so mobile speakers project clearly): [freqHz, durationSec, bassFreqHz]
    const score = [
      // Phrase 1: Happy Birthday to you
      [523.25, 0.24, 261.63], [523.25, 0.18, 0], [587.33, 0.42, 261.63],
      [523.25, 0.42, 261.63], [698.46, 0.42, 349.23], [659.25, 0.78, 261.63],
      // Phrase 2: Happy Birthday to you
      [523.25, 0.24, 392.00], [523.25, 0.18, 0], [587.33, 0.42, 392.00],
      [523.25, 0.42, 392.00], [783.99, 0.42, 392.00], [698.46, 0.78, 349.23],
      // Phrase 3: Happy Birthday dear Rahul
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
  candleGlowLight.intensity = (litCount / CANDLE_COUNT) * 3.5;
}

function extinguishBatch(count = 2) {
  for (let n = 0; n < count; n++) {
    const litCandles = candles.filter((c) => c.lit);
    if (litCandles.length === 0) break;

    const target = litCandles[Math.floor(Math.random() * litCandles.length)];
    target.lit = false;
    target.flameGroup.visible = false;
    spawnSmoke(target.worldTip);
  }
  updateCandleCountUI();

  if (candles.every((c) => !c.lit) && !allOut) {
    allOut = true;
    onAllCandlesOut();
  }
}

function onAllCandlesOut() {
  blowGuide.classList.add('hidden');
  micStatusText.textContent = '🎉 All 32 candles blown out!';
  blowMeterFill.style.width = '100%';
  playBirthdayChime();

  if (typeof window.confetti === 'function') {
    const colors = ['#d4af37', '#ffe699', '#fff1b8', '#ffffff'];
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
  // Unlock playback audio context inside the user tap gesture for mobile browsers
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

    calibrationSkip = 12; // skip initial tap sound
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

  // Smooth cake entrance scale-up
  if (cakeGroup.scale.x < 0.999) {
    const nextScale = THREE.MathUtils.lerp(cakeGroup.scale.x, 1, 0.08);
    cakeGroup.scale.set(nextScale, nextScale, nextScale);
  }

  // Read mic blow energy (combines time-domain RMS + full-spectrum so all phone mics work)
  let micLevel = 0;
  if (micActive && analyser && !allOut) {
    analyser.getByteFrequencyData(freqData);
    analyser.getByteTimeDomainData(timeData);

    // Full-spectrum average (handles both low-end wind & high-end hiss on phones with wind filters)
    let freqSum = 0;
    const bins = Math.min(64, freqData.length);
    for (let i = 1; i < bins; i++) {
      freqSum += freqData[i];
    }
    const avgFreq = freqSum / (bins - 1);

    // Time-domain RMS amplitude (0..128 scale)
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
        // Use median of calibration samples so accidental taps don't skew baseline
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

  // Extinguish candles when blow strength crosses threshold
  if (blowStrength > 0.35 && !allOut) {
    extinguishCooldown -= dt;
    if (extinguishCooldown <= 0) {
      extinguishBatch(2);
      extinguishCooldown = 0.095;
    }
  } else {
    extinguishCooldown = 0;
  }

  // Animate lit flames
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

  // Update smoke particles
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

// Responsive resize
window.addEventListener('resize', () => {
  if (!container.clientWidth || !container.clientHeight) return;
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
});
