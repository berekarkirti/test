(function () {
  const scene = document.getElementById('scene');
  const coreMouse = document.getElementById('coreMouse');

  if (!scene) return;

  var mouseX = 0.5, mouseY = 0.5;
  var currentX = 0.5, currentY = 0.5;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
  });

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function animate() {
    currentX = lerp(currentX, mouseX, 0.05);
    currentY = lerp(currentY, mouseY, 0.05);

    var px = 50 + (currentX - 0.5) * 14;
    var py = 50 + (currentY - 0.5) * 14;
    scene.style.perspectiveOrigin = px + '% ' + py + '%';

    if (coreMouse) {
      var rx = (currentY - 0.5) * -18;
      var ry = (currentX - 0.5) * 22;
      coreMouse.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
