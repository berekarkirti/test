(function () {
  const scene = document.getElementById('scene');
  const face = document.getElementById('face');
  const pupilL = document.getElementById('pupilL');
  const pupilR = document.getElementById('pupilR');
  const stageWrap = document.getElementById('stageWrap');

  if (!scene || !face || !pupilL || !pupilR) return;

  let mouseX = 0.5, mouseY = 0.5;
  let currentX = 0.5, currentY = 0.5;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
  });

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function animate() {
    currentX = lerp(currentX, mouseX, 0.08);
    currentY = lerp(currentY, mouseY, 0.08);

    var faceRect = face.getBoundingClientRect();
    var centerX = faceRect.left + faceRect.width / 2;
    var centerY = faceRect.top + faceRect.height / 2;
    var dx = (mouseX * window.innerWidth - centerX) / (faceRect.width * 0.5);
    var dy = (mouseY * window.innerHeight - centerY) / (faceRect.height * 0.5);
    dx = clamp(dx, -1, 1);
    dy = clamp(dy, -1, 1);

    var moveX = dx * 6;
    var moveY = dy * 6;
    pupilL.style.transform = 'translate(calc(-50% + ' + moveX + 'px), calc(-50% + ' + moveY + 'px))';
    pupilR.style.transform = 'translate(calc(-50% + ' + moveX + 'px), calc(-50% + ' + moveY + 'px))';

    if (stageWrap) {
      var rotY = (currentX - 0.5) * 20;
      var rotX = (currentY - 0.5) * -12;
      stageWrap.style.transform = 'translate(-50%, -50%) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg)';
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
