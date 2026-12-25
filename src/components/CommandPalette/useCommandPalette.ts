import { useEffect, useMemo, useRef, useState } from 'react';
import { toggleStudioTheme } from '@/components/SiteHeader/script';

export type PaletteGroup = '代表作品' | '在线体验' | '工程文章' | '快捷操作';

export interface PaletteEntry {
  id: string;
  group: PaletteGroup;
  title: string;
  subtitle: string;
  href?: string;
  external?: boolean;
  action?: 'toggle-theme';
  keywords: string[];
}

export function filterPaletteEntries(entries: PaletteEntry[], query: string): PaletteEntry[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return entries;
  const terms = normalized.split(/\s+/).filter(Boolean);
  return entries.filter((entry) => {
    const haystack = [entry.title, entry.subtitle, entry.group, ...entry.keywords]
      .join(' ')
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}

export function useCommandPalette(entries: PaletteEntry[]) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const isComposingRef = useRef(false);

  const allEntries = useMemo<PaletteEntry[]>(
    () => [
      ...entries,
      {
        id: 'action-toggle-theme',
        group: '快捷操作',
        title: '切换纸墨浅色 / 墨炭深色主题',
        subtitle: '即时在 Daylight Paper 与 Obsidian Ink 间切换',
        action: 'toggle-theme',
        keywords: ['theme', 'dark', 'light', '深色', '浅色', '主题']
      }
    ],
    [entries]
  );

  const filtered = useMemo(() => filterPaletteEntries(allEntries, query), [allEntries, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    const openPalette = () => {
      setOpen(true);
      setQuery('');
    };
    window.__openCommandPalette = openPalette;

    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) setQuery('');
          return next;
        });
        return;
      }
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => {
      window.removeEventListener('keydown', handleGlobalKey);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const raf = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [open]);

  const executeEntry = (entry: PaletteEntry) => {
    setOpen(false);
    if (entry.action === 'toggle-theme') {
      toggleStudioTheme();
      return;
    }
    if (!entry.href) return;
    if (entry.external) {
      window.open(entry.href, '_blank', 'noopener,noreferrer');
      return;
    }
    window.location.assign(entry.href);
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (isComposingRef.current || event.nativeEvent.isComposing) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length === 0 ? 0 : (prev + 1) % filtered.length));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length
      );
    } else if (event.key === 'Enter' && filtered[activeIndex]) {
      event.preventDefault();
      executeEntry(filtered[activeIndex]);
    }
  };

  return {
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
  };
}
