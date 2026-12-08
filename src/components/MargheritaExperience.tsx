'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import * as THREE from 'three';
import { SCENES } from '@/data/scenes';
import { RECIPE_ELEMENTS, STORY_CHAPTERS, type Locale } from '@/data/story';
import { Navbar } from './Navbar';

gsap.registerPlugin(ScrollTrigger);

export function MargheritaExperience() {
  const [locale, setLocale] = useState<Locale>('en');
  const [loadPct, setLoadPct] = useState(0);
  const [ready, setReady] = useState(false);
  const [activeIng, setActiveIng] = useState('tomato');
  const [chapterIdx, setChapterIdx] = useState(0);

  const localeRef = useRef<Locale>(locale);
  const lenisRef = useRef<Lenis | null>(null);
  const trackRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const preloaderRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  localeRef.current = locale;

  useEffect(() => {
    const canvas = canvasRef.current;
    const fxCanvas = fxCanvasRef.current;
    if (!canvas || !fxCanvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const frameCount = SCENES.length;
    const images: HTMLImageElement[] = new Array(frameCount);
    let currentFrame = 0;
    let lastChapter = -1;
    let scrollVelocity = 0;
    let rafId = 0;
    let disposed = false;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { velocity?: number }) => {
      scrollVelocity = Math.min(3, Math.abs(e.velocity || 0) * 0.12);
      ScrollTrigger.update();
    });

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const renderFrame = (index: number) => {
      const idx = Math.max(0, Math.min(frameCount - 1, Math.round(index)));
      const img = images[idx];
      if (!img || !img.complete || !img.naturalWidth) return;
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      if (cw < ch) {
        // Warm parchment canvas so the full uncropped 16:9 collage blends seamlessly on mobile
        ctx.fillStyle = '#efe3ca';
        ctx.fillRect(0, 0, cw, ch);
        const scale = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        const dx = (cw - dw) / 2;
        const dy = (ch - dh) / 2;
        ctx.drawImage(img, dx, dy, dw, dh);

        // Soft parchment edge feathering top & bottom so there is no hard frame border
        const feather = Math.max(24, dh * 0.12);
        const topGrad = ctx.createLinearGradient(0, dy, 0, dy + feather);
        topGrad.addColorStop(0, '#efe3ca');
        topGrad.addColorStop(1, 'rgba(239, 227, 202, 0)');
        ctx.fillStyle = topGrad;
        ctx.fillRect(0, dy - 2, cw, feather + 2);

        const botGrad = ctx.createLinearGradient(0, dy + dh - feather, 0, dy + dh);
        botGrad.addColorStop(0, 'rgba(239, 227, 202, 0)');
        botGrad.addColorStop(1, '#efe3ca');
        ctx.fillStyle = botGrad;
        ctx.fillRect(0, dy + dh - feather, cw, feather + 2);
      } else {
        const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      }
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      renderFrame(currentFrame);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Ambient Three.js particles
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
    const quickX = gsap.quickTo(canvas, 'x', { duration: 0.7, ease: 'power3.out' });
    const quickY = gsap.quickTo(canvas, 'y', { duration: 0.7, ease: 'power3.out' });
    gsap.set(canvas, { scale: 1.03 });

    const onPointerMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 0.6;
      my = (e.clientY / window.innerHeight - 0.5) * 0.4;
      quickX((e.clientX / window.innerWidth - 0.5) * -14);
      quickY((e.clientY / window.innerHeight - 0.5) * -10);
    };
    window.addEventListener('pointermove', onPointerMove);

    const onResizeThree = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResizeThree);

    const loopParticles = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(loopParticles);
      const pos = geo.attributes.position.array as Float32Array;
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
    };
    loopParticles();

    let ctxGsap: gsap.Context | null = null;
    let loaded = 0;
    SCENES.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      img.onload = img.onerror = () => {
        if (disposed) return;
        loaded++;
        setLoadPct(Math.round((loaded / frameCount) * 100));
        if (i === 0) renderFrame(0);
        if (loaded >= frameCount) {
          ctxGsap = gsap.context(() => {
            const playhead = { frame: 0 };
            gsap.to(playhead, {
              frame: frameCount - 1,
              ease: 'none',
              scrollTrigger: {
                trigger: trackRef.current,
                pin: pinRef.current,
                start: 'top top',
                end: '+=6800',
                scrub: 0.65,
                onUpdate: (self) => {
                  const idx = Math.round(playhead.frame);
                  if (idx !== currentFrame) {
                    currentFrame = idx;
                    renderFrame(currentFrame);
                  }
                  if (introRef.current) {
                    introRef.current.style.opacity = String(Math.max(0, 1 - self.progress / 0.06));
                  }
                  if (hudRef.current) {
                    hudRef.current.style.opacity = String(
                      Math.min(1, Math.max(0, (self.progress - 0.025) / 0.05))
                    );
                  }
                  const chIdx = STORY_CHAPTERS.findIndex((c) => idx >= c.start && idx <= c.end);
                  if (chIdx !== -1 && chIdx !== lastChapter) {
                    lastChapter = chIdx;
                    setChapterIdx(chIdx);
                    if (subtitleRef.current) {
                      gsap.fromTo(
                        subtitleRef.current,
                        { y: 18, opacity: 0 },
                        { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', overwrite: true }
                      );
                    }
                  }
                },
              },
            });

            gsap.from('.recipe-card', {
              y: 45,
              opacity: 0,
              duration: 0.75,
              stagger: 0.12,
              ease: 'power3.out',
              scrollTrigger: { trigger: '.recipe-grid', start: 'top 80%' },
            });

            if (preloaderRef.current) {
              gsap.to(preloaderRef.current, {
                yPercent: -100,
                duration: 0.85,
                ease: 'power4.inOut',
                onComplete: () => setReady(true),
              });
            }
          });
        }
      };
      images[i] = img;
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ctxGsap?.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('resize', onResizeThree);
      window.removeEventListener('pointermove', onPointerMove);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  const currentChapter = STORY_CHAPTERS[chapterIdx] ?? STORY_CHAPTERS[0];

  return (
    <>
      {!ready && (
        <div ref={preloaderRef} className="preloader" aria-live="polite">
          <div className="preloader-inner">
            <img src="/favicon.svg" alt="" className="preloader-logo" width={52} height={52} />
            <p className="preloader-brand">MARGHERITA · 1889</p>
            <div className="preloader-meter">
              <div className="preloader-fill" style={{ width: `${loadPct}%` }} />
            </div>
            <span className="preloader-pct">{loadPct}%</span>
          </div>
        </div>
      )}

      <Navbar locale={locale} onLocaleChange={setLocale} />

      <main>
        <section ref={trackRef} id="cinema-track" className="cinema-track">
          <div ref={pinRef} className="cinema-pin">
            <canvas ref={canvasRef} className="story-canvas" />
            <canvas ref={fxCanvasRef} className="fx-canvas" aria-hidden="true" />
            <div className="cinema-vignette" aria-hidden="true" />

            <div ref={introRef} className="intro-overlay">
              <span className="intro-stamp">NAPOLI · EST. 1889</span>
              <h1 className="intro-title">Margherita</h1>
              <p className="intro-sub">
                {locale === 'id'
                  ? 'Gulir ke bawah untuk menyusuri kisah pizza paling ikonik di dunia.'
                  : "Scroll down to unfold the story of the world's most iconic slice."}
              </p>
              <div className="scroll-hint">
                <span className="scroll-mouse"><i /></span>
                <span>{locale === 'id' ? 'Gulir ke bawah' : 'Scroll to explore'}</span>
              </div>
            </div>

            <div ref={hudRef} className="story-hud">
              <p ref={subtitleRef} className="hud-subtitle">
                {currentChapter.subtitle[locale]}
              </p>
            </div>
          </div>
        </section>

        <section id="epilogue" className="epilogue-section">
          <div className="epilogue-inner">
            <div className="epilogue-head">
              <span className="ep-tag">THE ROYAL FORMULA · 1889</span>
              <h2>
                {locale === 'id'
                  ? 'Tiga Warna. Satu Tradisi Abadi.'
                  : 'Three Colors. One Timeless Craft.'}
              </h2>
              <p>
                {locale === 'id'
                  ? 'Kenali bahan autentik racikan Raffaele Esposito untuk Ratu Margherita dari Savoy.'
                  : 'Inspect the authentic ingredients crafted by Raffaele Esposito for Queen Margherita of Savoy.'}
              </p>
            </div>

            <div className="recipe-grid">
              {RECIPE_ELEMENTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`recipe-card${activeIng === item.id ? ' is-active' : ''}`}
                  onClick={() => setActiveIng(item.id)}
                >
                  <span className={`rc-dot rc-${item.swatch}`} />
                  <span className="rc-num">{item.order}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description[locale]}</p>
                </button>
              ))}
            </div>

            <div className="epilogue-cta">
              <button
                type="button"
                className="btn-vintage"
                onClick={() => lenisRef.current?.scrollTo(0, { duration: 1.4 })}
              >
                <span>{locale === 'id' ? 'Kembali ke Atas' : 'Back to Top'}</span>
              </button>
              <Link href="/history" className="btn-vintage btn-vintage-outline">
                {locale === 'id' ? 'Lihat Garis Waktu' : 'Explore History'}
              </Link>
              <Link href="/recipe" className="btn-vintage btn-vintage-outline">
                {locale === 'id' ? 'Resep 1889' : '1889 Formula'}
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
