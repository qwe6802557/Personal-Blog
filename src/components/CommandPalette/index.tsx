import { ArrowUpRight, Command, Search, SunMoon } from 'lucide-react';
import { useCommandPalette, type PaletteEntry } from './useCommandPalette';
import './styles.css';

interface CommandPaletteProps {
  entries: PaletteEntry[];
}

export default function CommandPalette({ entries }: CommandPaletteProps) {
  const {
    open,
    setOpen,
    query,
    setQuery,
    activeIndex,
    setActiveIndex,
    filtered,
    inputRef,
    isComposingRef,
    executeEntry,
    handleInputKeyDown
  } = useCommandPalette(entries);

  if (!open) return null;

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="全局检索与命令面板"
      onClick={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <div className="cmd-dialog">
        <div className="cmd-input-row">
          <Search size={17} color="var(--text-muted)" aria-hidden="true" />
          <input
            ref={inputRef}
            className="cmd-input"
            type="text"
            value={query}
            placeholder="搜索三大代表作、在线演示、工程文章或切换主题..."
            onChange={(event) => setQuery(event.target.value)}
            onCompositionStart={() => {
              isComposingRef.current = true;
            }}
            onCompositionEnd={() => {
              isComposingRef.current = false;
            }}
            onKeyDown={handleInputKeyDown}
          />
          <kbd className="cmd-kbd">ESC</kbd>
        </div>

        <div className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              未匹配到与 “{query}” 相关的作品或文章
            </div>
          ) : (
            filtered.map((entry, index) => (
              <button
                key={entry.id}
                type="button"
                role="option"
                aria-selected={index === activeIndex}
                className="cmd-item"
                data-active={String(index === activeIndex)}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => executeEntry(entry)}
              >
                <div className="min-w-0">
                  <div className="cmd-item-title truncate">{entry.title}</div>
                  <div className="cmd-item-sub truncate">{entry.subtitle}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="cmd-group-pill">{entry.group}</span>
                  {entry.action === 'toggle-theme' ? (
                    <SunMoon size={15} color="var(--text-muted)" aria-hidden="true" />
                  ) : (
                    <ArrowUpRight size={15} color="var(--text-muted)" aria-hidden="true" />
                  )}
                </div>
              </button>
            ))
          )}
        </div>

        <div className="cmd-footer font-mono-tabular">
          <span className="inline-flex items-center gap-1.5">
            <Command size={13} aria-hidden="true" />
            <span>↑ ↓ 切换 · Enter 直达</span>
          </span>
          <span>{filtered.length} 条索引</span>
        </div>
      </div>
    </div>
  );
}
