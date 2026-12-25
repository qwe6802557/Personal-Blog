export interface GallerySlide {
  src: string;
  caption: string;
  tag: string;
}

export function stepSlideIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return (current + delta + total) % total;
}
