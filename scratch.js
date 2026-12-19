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

  // Preload Avengers poster image for the scratch foil
  const foilImg = new Image();
  foilImg.src = './assets/avengers-card.jpg';
  foilImg.onload = () => {
    if (!isRevealed && logicalWidth > 0 && logicalHeight > 0 && moveCounter === 0) {
      drawFoilCover();
    }
  };

  function drawCoverImage(img, w, h) {
    const imgRatio = img.width / img.height;
    const boxRatio = w / h;
    let drawW, drawH, offsetX, offsetY;

    if (imgRatio > boxRatio) {
      drawH = h;
      drawW = h * imgRatio;
      offsetX = (w - drawW) / 2;
      offsetY = 0;
    } else {
      drawW = w;
      drawH = w / imgRatio;
      offsetX = 0;
      offsetY = (h - drawH) / 2;
    }
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  }

  function drawFoilCover() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    logicalWidth = rect.width;
    logicalHeight = rect.height;

    canvas.width = Math.floor(logicalWidth * dpr);
    canvas.height = Math.floor(logicalHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    if (foilImg.complete && foilImg.naturalWidth > 0) {
      drawCoverImage(foilImg, logicalWidth, logicalHeight);
      // Subtle dark overlay so scratch prompt is crisp
      ctx.fillStyle = 'rgba(6, 10, 26, 0.34)';
      ctx.fillRect(0, 0, logicalWidth, logicalHeight);
    } else {
      const grad = ctx.createLinearGradient(0, 0, logicalWidth, logicalHeight);
      grad.addColorStop(0, '#101b3d');
      grad.addColorStop(0.5, '#8f131b');
      grad.addColorStop(1, '#091126');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, logicalWidth, logicalHeight);
    }

    // Inner Comic Gold border
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.85)';
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, logicalWidth - 20, logicalHeight - 20);

    // Center dark pill behind prompt text for high readability
    const pillW = Math.min(logicalWidth - 36, 330);
    const pillH = 104;
    const pillX = (logicalWidth - pillW) / 2;
    const pillY = (logicalHeight - pillH) / 2;
    ctx.fillStyle = 'rgba(6, 9, 24, 0.82)';
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, 18);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.75)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Foil label text (responsive & clamped to pill)
    const maxTextWidth = Math.max(140, pillW - 24);
    const titleSize = Math.min(24, Math.max(17, Math.floor(logicalWidth * 0.052)));
    const subSize = Math.min(13, Math.max(11, Math.floor(logicalWidth * 0.032)));

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.font = `700 ${subSize}px "Noto Sans Gujarati", Outfit, sans-serif`;
    ctx.fillStyle = '#00d4ff';
    ctx.fillText('⚡ એવેન્જર્સ હીરો કાર્ડ ⚡', logicalWidth / 2, logicalHeight / 2 - 28, maxTextWidth);

    ctx.font = `800 ${titleSize}px "Noto Sans Gujarati", Outfit, sans-serif`;
    ctx.fillStyle = '#ffffff';
    ctx.fillText('અહીં સ્ક્રેચ કરો', logicalWidth / 2, logicalHeight / 2 + 2, maxTextWidth);

    ctx.font = `600 ${subSize}px "Noto Sans Gujarati", Outfit, sans-serif`;
    ctx.fillStyle = '#ffd166';
    ctx.fillText('🎁 સુપર ધૈર્યની ગિફ્ટ અંદર છે 🦸‍♂️', logicalWidth / 2, logicalHeight / 2 + 32, maxTextWidth);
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
    progressText.textContent = `⚡ સ્ક્રેચ: ${percent}%`;

    if (percent >= 55) {
      revealCard();
    }
  }

  function revealCard() {
    if (isRevealed) return;
    isRevealed = true;
    canvas.classList.add('revealed');
    mysteryCard.classList.add('is-revealed');
    progressText.textContent = '🎉 સરપ્રાઈઝ ખુલી ગઈ! 🦸‍♂️';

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
    progressText.textContent = '⚡ સ્ક્રેચ: 0%';
    requestAnimationFrame(drawFoilCover);
  };
})();
