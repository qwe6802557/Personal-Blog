export function initArticleReaderFeatures(): void {
  const progressBar = document.querySelector<HTMLElement>('[data-reading-progress]');
  const articleBody = document.querySelector<HTMLElement>('[data-article-prose]');
  const fontToggle = document.querySelector<HTMLButtonElement>('[data-font-toggle]');

  if (progressBar && articleBody) {
    const updateProgress = () => {
      const rect = articleBody.getBoundingClientRect();
      const total = Math.max(1, articleBody.offsetHeight - window.innerHeight * 0.6);
      const passed = Math.min(total, Math.max(0, -rect.top + 120));
      progressBar.style.transform = `scaleX(${(passed / total).toFixed(4)})`;
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
  }

  if (fontToggle && articleBody && !fontToggle.dataset.bound) {
    fontToggle.dataset.bound = 'true';
    const saved = localStorage.getItem('studio-reading-font') === 'literary';
    articleBody.dataset.literary = String(saved);
    fontToggle.textContent = saved ? '切回思源黑体' : '切换文楷阅读字体';

    fontToggle.addEventListener('click', () => {
      const next = articleBody.dataset.literary !== 'true';
      articleBody.dataset.literary = String(next);
      localStorage.setItem('studio-reading-font', next ? 'literary' : 'sans');
      fontToggle.textContent = next ? '切回思源黑体' : '切换文楷阅读字体';
    });
  }

  const codeBlocks = Array.from(document.querySelectorAll<HTMLPreElement>('.article-prose pre'));
  codeBlocks.forEach((pre) => {
    if (pre.dataset.copyBound) return;
    pre.dataset.copyBound = 'true';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'code-copy-btn';
    button.textContent = '复制';
    button.addEventListener('click', async () => {
      const text = pre.querySelector('code')?.textContent ?? '';
      await navigator.clipboard.writeText(text);
      button.textContent = '已复制';
      button.dataset.copied = 'true';
      window.setTimeout(() => {
        button.textContent = '复制';
        button.dataset.copied = 'false';
      }, 1600);
    });
    pre.appendChild(button);
  });
}
