(() => {
  const canvas = document.getElementById('scratch-canvas');
  const mysteryCard = canvas.closest('.mystery-card');
  const progressText = document.getElementById('scratch-progress-text');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  let isDrawing = false;
  let lastPoint = null;
  let isRevealed = false;
  let moveCounter = 0;
  let logicalWidth = 0;
  let logicalHeight = 0;

  function drawFoilCover() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    logicalWidth = rect.width;
    logicalHeight = rect.height;

    canvas.width = Math.floor(logicalWidth * dpr);
    canvas.height = Math.floor(logicalHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Avengers Hero Red, Royal Blue & Stark Dark Navy foil gradient
    const grad = ctx.createLinearGradient(0, 0, logicalWidth, logicalHeight);
    grad.addColorStop(0, '#101b3d');
    grad.addColorStop(0.35, '#8f131b');
    grad.addColorStop(0.65, '#1945ad');
    grad.addColorStop(1, '#091126');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, logicalWidth, logicalHeight);

    // Diagonal Arc-Reactor Cyan shimmer stripes
    ctx.save();
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.14)';
    ctx.lineWidth = 10;
    for (let x = -logicalHeight; x < logicalWidth + logicalHeight; x += 34) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + logicalHeight, logicalHeight);
      ctx.stroke();
    }
    ctx.restore();

    // Inner Comic Gold border
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.65)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(12, 12, logicalWidth - 24, logicalHeight - 24);

    // Foil label text (responsive & clamped to inner frame)
    const maxTextWidth = Math.max(140, logicalWidth - 52);
    const titleSize = Math.min(28, Math.max(18, Math.floor(logicalWidth * 0.06)));
    const subSize = Math.min(14, Math.max(11, Math.floor(logicalWidth * 0.032)));

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.font = `700 ${subSize}px Outfit, sans-serif`;
    ctx.fillStyle = '#00d4ff';
    ctx.fillText('⚡ AVENGERS HERO CARD ⚡', logicalWidth / 2, logicalHeight / 2 - 32, maxTextWidth);

    ctx.font = `400 ${titleSize}px Bangers, Outfit, sans-serif`;
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
    ctx.shadowBlur = 10;
    ctx.fillText('SCRATCH TO REVEAL', logicalWidth / 2, logicalHeight / 2 + 4, maxTextWidth);

    ctx.shadowBlur = 0;
    ctx.font = `600 ${subSize}px Outfit, sans-serif`;
    ctx.fillStyle = '#ffd166';
    ctx.fillText("🎁 Super Dhairya's gift awaits inside 🦸‍♂️", logicalWidth / 2, logicalHeight / 2 + 38, maxTextWidth);
  }

  function getPointerPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }

  function scratchAt(pos) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 48;

    ctx.beginPath();
    if (lastPoint) {
      ctx.moveTo(lastPoint.x, lastPoint.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else {
      ctx.arc(pos.x, pos.y, 24, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPoint = pos;
  }

  function checkProgress() {
    if (isRevealed || !canvas.width || !canvas.height) return;
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const step = 16;
    const totalSamples = Math.floor(pixels.length / (4 * step));

    for (let i = 3; i < pixels.length; i += 4 * step) {
      if (pixels[i] < 128) transparent++;
    }

    const percent = Math.min(100, Math.round((transparent / totalSamples) * 100));
    progressText.textContent = `⚡ Scratched: ${percent}%`;

    if (percent >= 55) {
      revealCard();
    }
  }

  function revealCard() {
    if (isRevealed) return;
    isRevealed = true;
    canvas.classList.add('revealed');
    mysteryCard.classList.add('is-revealed');
    progressText.textContent = '🎉 Revealed! 🦸‍♂️';

    if (typeof window.confetti === 'function') {
      const colors = ['#e62429', '#00d4ff', '#ffd166', '#1e56d9', '#ffffff'];
      window.confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 }, colors });
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (isRevealed) return;
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    isDrawing = true;
    lastPoint = null;
    scratchAt(getPointerPos(e));
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isDrawing || isRevealed) return;
    e.preventDefault();
    scratchAt(getPointerPos(e));
    moveCounter++;
    if (moveCounter % 6 === 0) {
      checkProgress();
    }
  });

  const endStroke = () => {
    if (!isDrawing) return;
    isDrawing = false;
    lastPoint = null;
    checkProgress();
  };

  canvas.addEventListener('pointerup', endStroke);
  canvas.addEventListener('pointercancel', endStroke);

  window.initScratchCard = () => {
    isRevealed = false;
    moveCounter = 0;
    canvas.classList.remove('revealed');
    mysteryCard.classList.remove('is-revealed');
    progressText.textContent = '⚡ Scratched: 0%';
    requestAnimationFrame(drawFoilCover);
  };
})();
