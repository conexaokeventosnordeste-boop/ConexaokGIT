(() => {
  const banner = document.querySelector('.tone-portfolio');
  const heading = banner.querySelector('#portfolio-title');
  const art = heading.querySelector('picture img');
  const portrait = heading.querySelector('.portfolio-mobile-portrait');
  const stage = document.createElement('div');
  stage.className = 'portfolio-bubble-field';
  stage.setAttribute('aria-hidden', 'true');
  const lenses = [...heading.querySelectorAll('canvas')];
  stage.append(...lenses);
  banner.append(stage);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let frame;
  let start;

  function draw(now) {
    frame = requestAnimationFrame(draw);
    if (!art.complete || !art.naturalWidth) return;
    start ??= now;
    const phase = (now - start) / 12400;
    const field = stage.getBoundingClientRect();
    const artBox = art.getBoundingClientRect();
    const portraitBox = portrait.getBoundingClientRect();
    const bottom = banner.querySelector('#portfolio-view').getBoundingClientRect().bottom;
    const fieldHeight = Math.round(bottom - field.top);
    if (stage.clientHeight !== fieldHeight) stage.style.height = fieldHeight + 'px';
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;

    lenses.forEach((canvas, index) => {
      const t = (phase + Math.floor(index / 2) / lenses.length + (index % 2) * 0.5) % 1;
      const alpha = Math.max(0, Math.min(1, t / 0.10, (0.64 - t) / 0.14));
      canvas.style.opacity = alpha;
      if (!alpha) return;
      const progress = Math.min(t / 0.64, 1);
      const small = index % 2 === 1;
      const u = small ? 1 - progress : progress;
      const lane = Math.floor(index / 2);
      const x = width * (.025 + .95 * u);
      const y = height * (.5 + .36 * Math.sin(u * Math.PI * 1.5 + lane * Math.PI * 2 / 3));
      const radius = artBox.height * (small ? 0.106 : 0.178);
      if (radius <= 1) return;
      const size = radius * 2;
      const pixels = Math.ceil(size * Math.min(devicePixelRatio || 1, 2));
      if (canvas.width !== pixels || canvas.height !== pixels) {
        canvas.width = canvas.height = pixels;
      }
      canvas.style.width = canvas.style.height = size + 'px';
      canvas.style.transform = 'translate(' + (x - radius) + 'px,' + (y - radius) + 'px)';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(pixels / size, 0, 0, pixels / size, 0, 0);
      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.beginPath();
      ctx.arc(radius, radius, radius - 0.6, 0, Math.PI * 2);
      ctx.clip();
      const zoom = 1.22;
      function magnify(image, box) {
        if (!box.width || !image.complete || !image.naturalWidth) return;
        ctx.drawImage(image, radius + (box.left - field.left - x) * zoom,
          radius + (box.top - field.top - y) * zoom, box.width * zoom, box.height * zoom);
      }
      magnify(art, artBox);
      magnify(portrait, portraitBox);
      const shine = ctx.createRadialGradient(radius * .8, radius * .7, 0, radius, radius, radius);
      shine.addColorStop(0, 'rgba(255,255,255,.12)');
      shine.addColorStop(.74, 'rgba(255,255,255,0)');
      shine.addColorStop(.94, 'rgba(135,154,183,.22)');
      shine.addColorStop(1, 'rgba(255,255,255,.85)');
      ctx.fillStyle = shine;
      ctx.fillRect(0, 0, size, size);
      ctx.restore();
    });
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(draw);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(heading);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
})();
