const banner = document.querySelector('#dna-nordestino');
const poster = banner.querySelector('.culture-banner');
const stage = document.createElement('div');
stage.style.position = 'relative';
poster.before(stage);
stage.append(poster);
poster.style.animation = 'none';

const preference = matchMedia('(prefers-reduced-motion: reduce)');
const source = new URL('assets/dna-motion/scene.svg', document.baseURI);
let visible = false;
let loading = false;
let userPaused = false;
let scene;
let control;

function syncPlayback() {
  if (!scene) return;
  const reduced = preference.matches;
  scene.style.visibility = reduced ? 'hidden' : 'visible';
  control.hidden = reduced;
  if (reduced || !visible || userPaused || document.hidden) scene.pauseAnimations();
  else scene.unpauseAnimations();
}

async function prepareScene() {
  if (loading || scene || preference.matches || !visible || document.hidden) return;
  loading = true;
  try {
    const { sceneMarkup } = await import('./assets/dna-motion/scene.js');
    const xml = new DOMParser().parseFromString(sceneMarkup, 'image/svg+xml');
    const svg = xml.documentElement;
    if (svg.localName !== 'svg') throw new Error('SVG inválido');
    const images = new Set();
    for (const node of svg.querySelectorAll('[href]')) {
      const href = node.getAttribute('href');
      if (href.startsWith('#')) continue;
      const url = new URL(href, source).href;
      images.add(url);
      node.setAttribute('href', url);
    }
    await Promise.all(Array.from(images, async (url) => {
      const bitmap = new Image();
      bitmap.src = url;
      await bitmap.decode();
    }));
    scene = document.importNode(svg, true);
    scene.setAttribute('aria-hidden', 'true');
    scene.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    stage.append(scene);
    scene.pauseAnimations();
    scene.setCurrentTime(0);
    control = document.createElement('button');
    control.type = 'button';
    control.className = 'button button-outline-light';
    control.textContent = 'Pausar animação';
    control.addEventListener('click', () => {
      userPaused = !userPaused;
      control.textContent = userPaused ? 'Retomar animação' : 'Pausar animação';
      syncPlayback();
    });
    const actions = banner.querySelector('.culture-banner-action');
    actions.style.gap = '12px';
    actions.style.flexWrap = 'wrap';
    actions.append(control);
    syncPlayback();
  } catch {
    scene?.remove();
    scene = null;
  } finally {
    loading = false;
  }
}

function update() {
  syncPlayback();
  prepareScene();
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  update();
}).observe(stage);
preference.addEventListener('change', update);
document.addEventListener('visibilitychange', update);
