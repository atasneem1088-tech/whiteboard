const canvas = document.getElementById('whiteboard');
  const ctx = canvas.getContext('2d');

  let drawing = false;
  let color = document.getElementById('colorpicker').value;
  let brushsize = document.getElementById('brushsize').value;

  document.getElementById('colorpicker').addEventListener('change', (e) => {
    color = e.target.value;
  });

  document.getElementById('brushsize').addEventListener('input', (e) => {
    brushsize = e.target.value;
  });

  canvas.addEventListener('mousedown', () => drawing = true);
  canvas.addEventListener('mouseup', () => {
    drawing = false;
    ctx.beginPath();
  });
  canvas.addEventListener('mouseout', () => drawing = false);

  canvas.addEventListener('mousemove', draw);

  function draw(e) {
    if (!drawing) return;

    ctx.lineWidth = brushsize;
    ctx.lineCap = 'round';
    ctx.strokeStyle = color;

    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
  }

  function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }