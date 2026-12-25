import { useMemo, useState } from 'react';
import { RESOURCE_TABS, filterResources, type ResourceTabKey } from './logic';
import './styles.css';

export default function InventoryResources() {
  const [tab, setTab] = useState<ResourceTabKey>('all');
  const items = useMemo(() => filterResources(tab), [tab]);

  return (
    <section aria-label="原料、配件、机台与班组台账">
      <div className="fur-filter-tabs">
        {RESOURCE_TABS.map((entry) => (
          <button
            key={entry.key}
            type="button"
            className="fur-chip"
            data-active={String(tab === entry.key)}
            onClick={() => setTab(entry.key)}
          >
            {entry.label}
          </button>
        ))}
      </div>

      <div className="fur-res-grid">
        {items.map((item) => (
          <article key={item.id} className="fur-res-card">
            <div className="fur-res-head">
              <span className="font-mono-tabular text-xs" style={{ color: 'var(--text-muted)' }}>
                {item.code}
              </span>
              <span
                className="fur-status-tag"
                data-tone={item.health === 'warning' ? 'amber' : 'teal'}
              >
                {item.health === 'warning' ? '低于安全线' : '状态正常'}
              </span>
            </div>
            <h3 className="text-sm font-semibold">{item.name}</h3>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {item.spec}
            </p>
            <div className="mt-2 pt-2 border-t flex items-center justify-between text-xs" style={{ borderColor: 'var(--border-hairline)' }}>
              <span className="font-mono-tabular font-semibold" style={{ color: 'var(--text-primary)' }}>
                {item.stockOrStatus}
              </span>
              <span style={{ color: 'var(--text-muted)' }}>{item.threshold}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
