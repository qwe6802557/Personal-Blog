export function initWorkTheaterHighlight(): void {
  const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-theater-row]'));
  if (rows.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-inview', 'true');
        }
      });
    },
    { threshold: 0.25 }
  );

  rows.forEach((row) => observer.observe(row));
}
