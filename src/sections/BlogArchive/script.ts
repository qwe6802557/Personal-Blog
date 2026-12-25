export function bindBlogArchiveFilter(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-blog-tag]'));
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-post-tags]'));
  if (buttons.length === 0 || cards.length === 0) return;

  buttons.forEach((button) => {
    if (button.dataset.bound) return;
    button.dataset.bound = 'true';
    button.addEventListener('click', () => {
      const targetTag = button.dataset.blogTag ?? 'all';
      buttons.forEach((btn) => {
        btn.dataset.active = String(btn === button);
      });
      cards.forEach((card) => {
        const tagList = (card.dataset.postTags ?? '').split('|');
        const visible = targetTag === 'all' || tagList.includes(targetTag);
        card.style.display = visible ? '' : 'none';
      });
    });
  });
}
