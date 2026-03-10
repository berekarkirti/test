(function () {
  const scene = document.getElementById('scene');
  const wireframe = document.getElementById('wireframe');
  const panels = document.querySelectorAll('.panel[data-tilt]');
  const particlesEl = document.getElementById('particles');
  if (!scene || !particlesEl) return;

  let mouseX = 0, mouseY = 0;
  let currentX = 0, currentY = 0;

  document.addEventListener('mousemove', function (e) {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function animate() {
    currentX = lerp(currentX, mouseX, 0.06);
    currentY = lerp(currentY, mouseY, 0.06);

    const perspectiveX = 50 + currentX * 12;
    const perspectiveY = 50 + currentY * 12;
    scene.style.perspectiveOrigin = perspectiveX + '% ' + perspectiveY + '%';

    if (wireframe) {
      const wx = currentY * 8;
      const wy = currentX * 8;
      wireframe.style.transform = 'translate(-50%, -50%) rotateX(' + wx + 'deg) rotateY(' + wy + 'deg)';
    }

    panels.forEach(function (panel, i) {
      const rect = panel.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (mouseX * 0.5 + 0.5) * window.innerWidth - cx;
      const dy = (mouseY * 0.5 + 0.5) * window.innerHeight - cy;
      const tiltX = (dy / window.innerHeight) * -12;
      const tiltY = (dx / window.innerWidth) * 12;
      const base = getPanelBaseTransform(i);
      panel.style.transform = base + ' rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg)';
    });

    requestAnimationFrame(animate);
  }

  function getPanelBaseTransform(index) {
    const bases = [
      'translate(-50%, -50%) translateZ(0) translateY(-180px) rotateX(15deg)',
      'translate(-50%, -50%) translateZ(0) translateY(-180px) translateX(155px) rotateX(10deg) rotateY(-25deg)',
      'translate(-50%, -50%) translateZ(0) translateY(-180px) translateX(-155px) rotateX(10deg) rotateY(25deg)',
      'translate(-50%, -50%) translateZ(0) translateY(120px) translateX(155px) rotateX(-10deg) rotateY(-25deg)',
      'translate(-50%, -50%) translateZ(0) translateY(120px) translateX(-155px) rotateX(-10deg) rotateY(25deg)',
      'translate(-50%, -50%) translateZ(0) translateY(120px) rotateX(-15deg)'
    ];
    return bases[index] || bases[0];
  }

  function createParticles() {
    const count = 55;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 120 + Math.random() * 220;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi) - 80;
      const duration = 4 + Math.random() * 5;
      const delay = Math.random() * 2;
      p.style.transform = 'translate(-50%, -50%) translate3d(' + x + 'px, ' + y + 'px, ' + z + 'px)';
      p.style.animation = 'particleDrift ' + duration + 's ease-in-out ' + delay + 's infinite';
      p.style.opacity = 0.3 + Math.random() * 0.5;
      fragment.appendChild(p);
    }
    particlesEl.appendChild(fragment);
  }

  createParticles();
  requestAnimationFrame(animate);
})();
