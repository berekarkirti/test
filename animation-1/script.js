(function () {
  const scene = document.querySelector('.scene');
  if (!scene) return;

  let mouseX = 0, mouseY = 0;
  let currentX = 0, currentY = 0;

  document.addEventListener('mousemove', function (e) {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function animate() {
    currentX += (mouseX - currentX) * 0.05;
    currentY += (mouseY - currentY) * 0.05;

    const rotateY = currentX * 25;
    const rotateX = -currentY * 25;

    scene.style.perspectiveOrigin = `${50 + currentX * 10}% ${50 + currentY * 10}%`;
    scene.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
