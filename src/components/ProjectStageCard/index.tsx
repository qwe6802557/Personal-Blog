import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { stepSlideIndex, type GallerySlide } from './logic';
import './styles.css';

interface ProjectStageCardProps {
  projectTitle: string;
  displayHost: string;
  slides: GallerySlide[];
}

export default function ProjectStageCard({
  projectTitle,
  displayHost,
  slides
}: ProjectStageCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current = slides[activeIndex] ?? slides[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => stepSlideIndex(prev, 1, slides.length));
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => stepSlideIndex(prev, -1, slides.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, slides.length]);

  if (!current) return null;

  return (
    <>
      <div className="stage-frame spotlight-surface">
        <div className="stage-chrome">
          <div className="stage-dots" aria-hidden="true">
            <span className="stage-dot" />
            <span className="stage-dot" />
            <span className="stage-dot" />
          </div>
          <div className="stage-url truncate">{displayHost}</div>
          <button
            type="button"
            className="stage-tab inline-flex items-center gap-1"
            onClick={() => setLightboxOpen(true)}
            aria-label={`放大查看 ${projectTitle} 截图`}
          >
            <Maximize2 size={12} aria-hidden="true" />
            <span>放大</span>
          </button>
        </div>

        <button
          type="button"
          className="stage-screen-btn"
          onClick={() => setLightboxOpen(true)}
          aria-label={`查看 ${projectTitle} 高清大图：${current.tag}`}
        >
          <img
            className="stage-screen-img"
            src={current.src}
            alt={`${projectTitle} - ${current.tag}`}
            loading="lazy"
          />
        </button>

        <div className="stage-caption-bar">
          <div className="flex items-start justify-between gap-3">
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {current.caption}
            </p>
            <span className="font-mono-tabular text-xs shrink-0" style={{ color: 'var(--text-muted)' }}>
              {String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
          </div>

          <div className="stage-thumbs" role="tablist" aria-label={`${projectTitle} 截图切换`}>
            {slides.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className="stage-tab"
                data-active={String(idx === activeIndex)}
                onClick={() => setActiveIndex(idx)}
              >
                {slide.tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="lightbox-mask"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} 全屏截图预览`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxOpen(false);
          }}
        >
          <div className="lightbox-shell">
            <img className="lightbox-img" src={current.src} alt={`${projectTitle} - ${current.tag}`} />
            <div className="lightbox-bar">
              <div>
                <div className="text-sm font-semibold">{projectTitle} · {current.tag}</div>
                <div className="text-xs text-slate-300 mt-0.5">{current.caption}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="btn-ghost min-h-[36px] px-2.5 py-1 text-xs"
                  onClick={() => setActiveIndex((prev) => stepSlideIndex(prev, -1, slides.length))}
                  aria-label="上一张截图"
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn-ghost min-h-[36px] px-2.5 py-1 text-xs"
                  onClick={() => setActiveIndex((prev) => stepSlideIndex(prev, 1, slides.length))}
                  aria-label="下一张截图"
                >
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn-ghost min-h-[36px] px-2.5 py-1 text-xs"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="关闭大图预览"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
