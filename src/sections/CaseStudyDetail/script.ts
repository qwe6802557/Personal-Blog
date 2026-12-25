export function initCaseStudyAnchors(): void {
  const headings = Array.from(document.querySelectorAll<HTMLElement>('.case-prose h2'));
  headings.forEach((heading) => {
    heading.style.scrollMarginTop = '6rem';
  });
}
