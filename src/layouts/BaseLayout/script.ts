import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let spotlightCleanup: (() => void) | null = null;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function destroyMotionRuntime(): void {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (activeLenis) {
    activeLenis.destroy();
    activeLenis = null;
  }
  if (spotlightCleanup) {
    spotlightCleanup();
    spotlightCleanup = null;
  }
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

function bindSpotlightSurfaces(): () => void {
  const surfaces = Array.from(document.querySelectorAll<HTMLElement>('.spotlight-surface'));
  const handlers = new Map<HTMLElement, (event: PointerEvent) => void>();

  surfaces.forEach((surface) => {
    const onMove = (event: PointerEvent) => {
      const rect = surface.getBoundingClientRect();
      surface.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      surface.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    };
    surface.addEventListener('pointermove', onMove, { passive: true });
    handlers.set(surface, onMove);
  });

  return () => {
    handlers.forEach((handler, surface) => {
      surface.removeEventListener('pointermove', handler);
    });
  };
}

function animateRevealNodes(): void {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (nodes.length === 0) return;

  if (prefersReducedMotion()) {
    nodes.forEach((node) => {
      node.style.opacity = '1';
      node.style.transform = 'none';
    });
    return;
  }

  nodes.forEach((node) => {
    const delay = Number(node.dataset.revealDelay ?? '0');
    gsap.fromTo(
      node,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.72,
        delay,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: node,
          start: 'top 88%',
          once: true
        }
      }
    );
  });
}

export function initMotionRuntime(): void {
  destroyMotionRuntime();
  spotlightCleanup = bindSpotlightSurfaces();

  if (!prefersReducedMotion()) {
    activeLenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4
    });

    activeLenis.on('scroll', ScrollTrigger.update);
    tickerCallback = (time: number) => {
      activeLenis?.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);
  }

  animateRevealNodes();
  ScrollTrigger.refresh();
}

export function mountBaseLayoutLifecycle(): void {
  if (window.__blogLifecycleMounted) {
    initMotionRuntime();
    return;
  }
  window.__blogLifecycleMounted = true;
  document.addEventListener('astro:before-swap', destroyMotionRuntime);
  document.addEventListener('astro:page-load', initMotionRuntime);
  initMotionRuntime();
}

declare global {
  interface Window {
    __blogLifecycleMounted?: boolean;
    __openCommandPalette?: () => void;
  }
}
