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

    // Luxury brushed gold & obsidian foil gradient
    const grad = ctx.createLinearGradient(0, 0, logicalWidth, logicalHeight);
    grad.addColorStop(0, '#2a210f');
    grad.addColorStop(0.35, '#8c6d1f');
    grad.addColorStop(0.55, '#d4af37');
    grad.addColorStop(0.75, '#6e5415');
    grad.addColorStop(1, '#1c160b');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, logicalWidth, logicalHeight);

    // Diagonal champagne shimmer stripes
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 241, 184, 0.14)';
    ctx.lineWidth = 10;
    for (let x = -logicalHeight; x < logicalWidth + logicalHeight; x += 34) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + logicalHeight, logicalHeight);
      ctx.stroke();
    }
    ctx.restore();

    // Inner gold frame
    ctx.strokeStyle = 'rgba(255, 230, 153, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 12, logicalWidth - 24, logicalHeight - 24);

    // Foil label text (responsive & clamped to inner frame)
    const maxTextWidth = Math.max(140, logicalWidth - 52);
    const titleSize = Math.min(24, Math.max(16, Math.floor(logicalWidth * 0.052)));
    const subSize = Math.min(13, Math.max(11, Math.floor(logicalWidth * 0.032)));

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.font = `700 ${subSize}px Outfit, sans-serif`;
    ctx.fillStyle = '#fff1b8';
    ctx.fillText('✨ GOLDEN MYSTERY CARD ✨', logicalWidth / 2, logicalHeight / 2 - 30, maxTextWidth);

    ctx.font = `900 ${titleSize}px Cinzel, serif`;
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
    ctx.shadowBlur = 10;
    ctx.fillText('SCRATCH TO REVEAL', logicalWidth / 2, logicalHeight / 2 + 4, maxTextWidth);

    ctx.shadowBlur = 0;
    ctx.font = `500 ${subSize}px Outfit, sans-serif`;
    ctx.fillStyle = '#ffe699';
    ctx.fillText('🎁 Your message & gift await inside 🥂', logicalWidth / 2, logicalHeight / 2 + 38, maxTextWidth);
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
    progressText.textContent = `✨ Scratched: ${percent}%`;

    if (percent >= 55) {
      revealCard();
    }
  }

  function revealCard() {
    if (isRevealed) return;
    isRevealed = true;
    canvas.classList.add('revealed');
    mysteryCard.classList.add('is-revealed');
    progressText.textContent = '🎉 Revealed! 🥂';

    if (typeof window.confetti === 'function') {
      const colors = ['#d4af37', '#ffe699', '#fff1b8', '#ffffff'];
      window.confetti({ particleCount: 85, spread: 75, origin: { y: 0.6 }, colors });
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
    progressText.textContent = '✨ Scratched: 0%';
    requestAnimationFrame(drawFoilCover);
  };
})();
