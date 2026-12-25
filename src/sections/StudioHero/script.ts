export function initStudioHeroMotion(): void {
  const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
  const video = document.querySelector<HTMLVideoElement>('[data-hero-video]');

  if (video) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      video.pause();
    } else {
      video.play().catch(() => {
        // 浏览器禁用自动播放时静默保留静态首帧海报
      });
    }
  }

  if (!stage || stage.dataset.tiltBound) return;
  stage.dataset.tiltBound = 'true';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const onMove = (event: PointerEvent) => {
    const rect = stage.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    stage.style.transform = `perspective(1200px) rotateX(${(-ny * 4.5).toFixed(2)}deg) rotateY(${(nx * 5.5).toFixed(2)}deg)`;
  };

  const onLeave = () => {
    stage.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
  };

  stage.addEventListener('pointermove', onMove, { passive: true });
  stage.addEventListener('pointerleave', onLeave, { passive: true });
}
