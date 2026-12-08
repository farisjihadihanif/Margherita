import * as THREE from 'three';
import { SCENES } from './scenes.js';

const FRAME_COUNT = SCENES.length;
const CHAPTERS = [
  { start: 0, end: 15, era: '~500 BCE', num: 'CHAPTER I', en: 'Long ago, people baked flatbreads with simple toppings.', idText: 'Dahulu kala, orang memanggang roti pipih dengan topping sederhana.' },
  { start: 16, end: 31, era: '1500s', num: 'CHAPTER II', en: 'Then tomatoes crossed the sea to Naples.', idText: 'Lalu buah tomat menyeberangi lautan menuju Naples.' },
  { start: 32, end: 47, era: 'NAPLES', num: 'CHAPTER III', en: 'In Naples, pizza became a serious craft.', idText: 'Di Naples, pizza menjadi sebuah seni yang serius.' },
  { start: 48, end: 68, era: '1889', num: 'CHAPTER IV', en: 'In 1889, the Margherita was made for a queen.', idText: 'Pada 1889, Pizza Margherita dibuat khusus untuk seorang ratu.' },
  { start: 69, end: 82, era: '1890s', num: 'CHAPTER V', en: 'Italian immigrants carried it to America.', idText: 'Para imigran Italia membawanya menyeberang ke Amerika.' },
  { start: 83, end: 97, era: '1905', num: 'CHAPTER VI', en: 'Coal-oven pizzerias lit up New York City.', idText: 'Oven batu bara menyala di jantung kota New York.' },
  { start: 98, end: 119, era: 'WORLDWIDE', num: 'CHAPTER VII', en: 'And the world fell in love, one slice at a time.', idText: 'Dan seluruh dunia pun jatuh cinta, sepotong demi sepotong.' },
];

let lang = 'en';
let currentFrame = 0;
let lastChapterIdx = -1;
let scrollVelocity = 0;

gsap.registerPlugin(ScrollTrigger);
const lenis = new Lenis({
  duration: 1.25,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});

lenis.on('scroll', (e) => {
  scrollVelocity = Math.min(3, Math.abs(e.velocity || 0) * 0.12);
  ScrollTrigger.update();
});

gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

const canvas = document.getElementById('story-canvas');
const ctx = canvas.getContext('2d');
const images = new Array(FRAME_COUNT);

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  renderFrame(currentFrame);
}

function renderFrame(index) {
  const idx = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(index)));
  const img = images[idx];
  if (!img || !img.complete || !img.naturalWidth) return;

  const cw = canvas.width;
  const ch = canvas.height;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const scale = Math.max(cw / iw, ch / ih);
  const dw = iw * scale;
  const dh = ih * scale;

  ctx.clearRect(0, 0, cw, ch);
  ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
}

const preloader = document.getElementById('preloader');
const preloaderFill = document.getElementById('preloader-fill');
const preloaderPct = document.getElementById('preloader-pct');

function preloadFrames() {
  return new Promise((resolve) => {
    let loaded = 0;
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = SCENES[i];
      img.onload = img.onerror = () => {
        loaded++;
        const pct = Math.round((loaded / FRAME_COUNT) * 100);
        preloaderFill.style.width = `${pct}%`;
        preloaderPct.textContent = `${pct}%`;
        if (i === 0) renderFrame(0);
        if (loaded >= FRAME_COUNT) resolve();
      };
      images[i] = img;
    }
  });
}

function initParticles() {
  const fxCanvas = document.getElementById('fx-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas: fxCanvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 8;

  const count = 140;
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 16;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    speeds[i] = 0.004 + Math.random() * 0.01;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xf4c869,
    size: 0.075,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const points = new THREE.Points(geo, mat);
  scene.add(points);

  let mx = 0;
  let my = 0;
  window.addEventListener('pointermove', (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 0.6;
    my = (e.clientY / window.innerHeight - 0.5) * 0.4;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function loop() {
    requestAnimationFrame(loop);
    const pos = geo.attributes.position.array;
    const boost = 1 + scrollVelocity * 3.5;
    scrollVelocity *= 0.92;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += speeds[i] * boost;
      if (pos[i * 3 + 1] > 5.5) pos[i * 3 + 1] = -5.5;
    }
    geo.attributes.position.needsUpdate = true;
    points.rotation.y += (mx - points.rotation.y) * 0.03;
    points.rotation.x += (my - points.rotation.x) * 0.03;
    renderer.render(scene, camera);
  }
  loop();
}

const hudSubEl = document.getElementById('hud-subtitle');
const storyHudEl = document.getElementById('story-hud');
const introOverlayEl = document.getElementById('intro-overlay');

let cinemaProgress = 0;

function updateHUD(frameIdx, progress) {
  cinemaProgress = progress;

  const introOpacity = Math.max(0, 1 - progress / 0.06);
  introOverlayEl.style.opacity = introOpacity;
  storyHudEl.style.opacity = Math.min(1, Math.max(0, (progress - 0.025) / 0.05));

  const chIdx = CHAPTERS.findIndex((c) => frameIdx >= c.start && frameIdx <= c.end);
  if (chIdx !== -1 && chIdx !== lastChapterIdx) {
    lastChapterIdx = chIdx;
    const ch = CHAPTERS[chIdx];
    hudSubEl.textContent = lang === 'id' ? ch.idText : ch.en;

    gsap.fromTo(
      hudSubEl,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', overwrite: true }
    );
  }
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    lang = btn.dataset.lang;
    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    document.getElementById('intro-sub').textContent =
      lang === 'id'
        ? 'Gulir ke bawah untuk menyusuri kisah pizza paling ikonik di dunia.'
        : "Scroll down to unfold the story of the world's most iconic slice.";
    document.getElementById('scroll-label').textContent = lang === 'id' ? 'Gulir ke bawah' : 'Scroll to explore';
    document.getElementById('ep-title').textContent = lang === 'id' ? 'Tiga Warna. Satu Tradisi Abadi.' : 'Three Colors. One Timeless Craft.';
    document.getElementById('ep-desc').textContent =
      lang === 'id'
        ? 'Kenali bahan autentik racikan Raffaele Esposito untuk Ratu Margherita dari Savoy.'
        : 'Inspect the authentic ingredients crafted by Raffaele Esposito for Queen Margherita of Savoy.';
    document.getElementById('replay-label').textContent = lang === 'id' ? 'Kembali ke Atas' : 'Back to Top';
    lastChapterIdx = -1;
    updateHUD(currentFrame, cinemaProgress);
  });
});

document.querySelectorAll('.recipe-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.recipe-card').forEach((c) => c.classList.toggle('is-active', c === card));
  });
});

document.getElementById('btn-replay').addEventListener('click', () => {
  lenis.scrollTo(0, { duration: 1.4 });
});

const quickX = gsap.quickTo(canvas, 'x', { duration: 0.7, ease: 'power3.out' });
const quickY = gsap.quickTo(canvas, 'y', { duration: 0.7, ease: 'power3.out' });
window.addEventListener('pointermove', (e) => {
  quickX((e.clientX / window.innerWidth - 0.5) * -14);
  quickY((e.clientY / window.innerHeight - 0.5) * -10);
});
gsap.set(canvas, { scale: 1.03 });

resizeCanvas();
window.addEventListener('resize', resizeCanvas);
initParticles();

preloadFrames().then(() => {
  const playhead = { frame: 0 };
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#cinema-track',
      pin: '#cinema-pin',
      start: 'top top',
      end: '+=6800',
      scrub: 0.65,
      onUpdate: (self) => {
        const idx = Math.round(playhead.frame);
        if (idx !== currentFrame) {
          currentFrame = idx;
          renderFrame(currentFrame);
        }
        updateHUD(currentFrame, self.progress);
      },
    },
  });
  tl.to(playhead, { frame: FRAME_COUNT - 1, ease: 'none', duration: 1 });

  gsap.from('.recipe-card', {
    y: 45,
    opacity: 0,
    duration: 0.75,
    stagger: 0.12,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.recipe-grid',
      start: 'top 80%',
    },
  });

  gsap.to(preloader, {
    yPercent: -100,
    duration: 0.85,
    ease: 'power4.inOut',
    onComplete: () => preloader.remove(),
  });
});
