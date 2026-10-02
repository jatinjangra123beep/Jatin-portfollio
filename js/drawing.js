/**
 * Algorithmic Whiteboard / Drawing Board Module
 * High-performance, touch & mouse friendly, with DSA graph stamping and export
 */
(function() {
  const canvas = document.getElementById('whiteboard-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const wrapper = canvas.parentElement;

  let isDrawing = false;
  let currentTool = 'pen'; // 'pen', 'glow', 'eraser', 'line', 'node'
  let currentColor = '#b4f728'; // neon lime default
  let currentSize = 4;
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastY = 0;
  let nodeCount = 1;

  // History stack for Undo
  const undoStack = [];
  const MAX_UNDO = 15;

  function saveState() {
    try {
      if (undoStack.length >= MAX_UNDO) undoStack.shift();
      undoStack.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    } catch (e) {}
  }

  function resizeCanvas() {
    const rect = wrapper.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    
    // Save existing drawing if any
    let tempImage = null;
    if (canvas.width > 0 && canvas.height > 0) {
      tempImage = document.createElement('canvas');
      tempImage.width = canvas.width;
      tempImage.height = canvas.height;
      tempImage.getContext('2d').drawImage(canvas, 0, 0);
    }

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    if (tempImage) {
      ctx.drawImage(tempImage, 0, 0, rect.width, rect.height);
    } else {
      saveState();
    }
  }

  window.addEventListener('resize', () => {
    resizeCanvas();
  });

  // Position relative to canvas
  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function updateTelemetry(x, y) {
    const coordsEl = document.getElementById('draw-coords');
    if (coordsEl) {
      coordsEl.textContent = `X: ${Math.round(x)} | Y: ${Math.round(y)}`;
    }
  }

  function startAction(e) {
    isDrawing = true;
    const { x, y } = getCanvasCoords(e);
    startX = x;
    startY = y;
    lastX = x;
    lastY = y;

    if (currentTool === 'node') {
      drawNode(x, y, nodeCount++);
      saveState();
      isDrawing = false;
      if (window.cyberAudio) window.cyberAudio.playBlip(520, 0.04);
      return;
    }

    saveState();
    if (currentTool === 'pen' || currentTool === 'glow' || currentTool === 'eraser') {
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
  }

  function moveAction(e) {
    const { x, y } = getCanvasCoords(e);
    updateTelemetry(x, y);

    if (!isDrawing) return;
    if (e.cancelable && e.touches) e.preventDefault();

    if (currentTool === 'pen') {
      ctx.strokeStyle = currentColor;
      ctx.lineWidth = currentSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowBlur = 0;
      
      ctx.quadraticCurveTo(lastX, lastY, (lastX + x) / 2, (lastY + y) / 2);
      ctx.stroke();
      lastX = x;
      lastY = y;
    } else if (currentTool === 'glow') {
      ctx.strokeStyle = currentColor;
      ctx.lineWidth = currentSize + 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowBlur = 12;
      ctx.shadowColor = currentColor;

      ctx.quadraticCurveTo(lastX, lastY, (lastX + x) / 2, (lastY + y) / 2);
      ctx.stroke();
      lastX = x;
      lastY = y;
    } else if (currentTool === 'eraser') {
      // Check active background class
      ctx.shadowBlur = 0;
      let eraserColor = '#0f141f';
      if (wrapper.classList.contains('bg-graph-paper')) eraserColor = '#ffffff';
      else if (wrapper.classList.contains('bg-dark-grid')) eraserColor = '#0d1117';
      else if (wrapper.classList.contains('bg-dot-matrix')) eraserColor = '#0b0f19';

      ctx.strokeStyle = eraserColor;
      ctx.lineWidth = currentSize * 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.lineTo(x, y);
      ctx.stroke();
      lastX = x;
      lastY = y;
    }
  }

  function stopAction(e) {
    if (!isDrawing) return;
    isDrawing = false;

    if (currentTool === 'line') {
      const { x, y } = getCanvasCoords(e);
      ctx.strokeStyle = currentColor;
      ctx.lineWidth = currentSize;
      ctx.lineCap = 'round';
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  }

  // Draw DSA Node Stamp (Circle with label)
  function drawNode(x, y, label) {
    ctx.shadowBlur = 8;
    ctx.shadowColor = currentColor;
    
    // Circle
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = currentColor;
    ctx.stroke();

    // Text Label
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x, y);
  }

  // Draw sample DSA Tree algorithm diagram
  function drawSampleTree() {
    clearCanvas();
    const w = canvas.getBoundingClientRect().width;
    const rootX = w / 2;
    const rootY = 80;

    // Edges
    function drawEdge(x1, y1, x2, y2) {
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // Root (50)
    const leftX = rootX - 120, leftY = rootY + 90;
    const rightX = rootX + 120, rightY = rootY + 90;
    const l1X = leftX - 60, l1Y = leftY + 80;
    const l2X = leftX + 60, l2Y = leftY + 80;
    const r1X = rightX - 60, r1Y = rightY + 80;
    const r2X = rightX + 60, r2Y = rightY + 80;

    drawEdge(rootX, rootY, leftX, leftY);
    drawEdge(rootX, rootY, rightX, rightY);
    drawEdge(leftX, leftY, l1X, l1Y);
    drawEdge(leftX, leftY, l2X, l2Y);
    drawEdge(rightX, rightY, r1X, r1Y);
    drawEdge(rightX, rightY, r2X, r2Y);

    currentColor = '#00f0ff';
    drawNode(rootX, rootY, '50');
    currentColor = '#b4f728';
    drawNode(leftX, leftY, '30');
    drawNode(rightX, rightY, '70');
    currentColor = '#ffbe1a';
    drawNode(l1X, l1Y, '20');
    drawNode(l2X, l2Y, '40');
    drawNode(r1X, r1Y, '60');
    drawNode(r2X, r2Y, '80');

    // Title label
    ctx.fillStyle = '#b4f728';
    ctx.font = 'bold 15px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('// BINARY SEARCH TREE (BST) - SKETCH', 24, 36);

    saveState();
    if (window.cyberAudio) window.cyberAudio.playSuccess();
    if (window.toast) window.toast('Binary Search Tree loaded onto canvas!', '🌳');
  }

  function undo() {
    if (undoStack.length > 1) {
      undoStack.pop(); // remove current
      const prevState = undoStack[undoStack.length - 1];
      ctx.putImageData(prevState, 0, 0);
      if (window.cyberAudio) window.cyberAudio.playClick();
    }
  }

  function clearCanvas() {
    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
    saveState();
    nodeCount = 1;
    if (window.cyberAudio) window.cyberAudio.playBlip(250, 0.05);
  }

  function downloadCanvas() {
    const link = document.createElement('a');
    link.download = `jatin-whiteboard-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    if (window.cyberAudio) window.cyberAudio.playSuccess();
    if (window.toast) window.toast('Drawing saved as PNG!', '💾');
  }

  // Event Listeners for Canvas
  canvas.addEventListener('mousedown', startAction);
  canvas.addEventListener('mousemove', moveAction);
  window.addEventListener('mouseup', stopAction);

  canvas.addEventListener('touchstart', startAction, { passive: false });
  canvas.addEventListener('touchmove', moveAction, { passive: false });
  window.addEventListener('touchend', stopAction);

  // Tool buttons
  document.querySelectorAll('.draw-tool-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.draw-tool-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTool = btn.getAttribute('data-tool');
      if (window.cyberAudio) window.cyberAudio.playClick();
    });
  });

  // Color Swatches
  document.querySelectorAll('.draw-color-swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
      document.querySelectorAll('.draw-color-swatch').forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');
      currentColor = swatch.getAttribute('data-color');
      if (window.cyberAudio) window.cyberAudio.playClick();
    });
  });

  // Brush Sizes
  document.querySelectorAll('.draw-size-btn').forEach(sizeBtn => {
    sizeBtn.addEventListener('click', () => {
      document.querySelectorAll('.draw-size-btn').forEach(s => s.classList.remove('active'));
      sizeBtn.classList.add('active');
      currentSize = parseInt(sizeBtn.getAttribute('data-size'), 10);
      if (window.cyberAudio) window.cyberAudio.playClick();
    });
  });

  // Grid/Background Selector
  const gridSelect = document.getElementById('draw-grid-select');
  if (gridSelect) {
    gridSelect.addEventListener('change', (e) => {
      wrapper.className = `canvas-wrapper ${e.target.value}`;
      if (window.cyberAudio) window.cyberAudio.playClick();
    });
  }

  // Action buttons
  const undoBtn = document.getElementById('draw-undo-btn');
  if (undoBtn) undoBtn.addEventListener('click', undo);

  const clearBtn = document.getElementById('draw-clear-btn');
  if (clearBtn) clearBtn.addEventListener('click', clearCanvas);

  const saveBtn = document.getElementById('draw-save-btn');
  if (saveBtn) saveBtn.addEventListener('click', downloadCanvas);

  const treeBtn = document.getElementById('draw-tree-template-btn');
  if (treeBtn) treeBtn.addEventListener('click', drawSampleTree);

  // Initialize
  setTimeout(() => {
    resizeCanvas();
  }, 100);

  window.whiteboard = {
    clear: clearCanvas,
    undo: undo,
    download: downloadCanvas,
    sampleTree: drawSampleTree,
    resize: resizeCanvas
  };
})();
