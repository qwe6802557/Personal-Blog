import { useMemo, useState } from 'react';
import { QrCode } from 'lucide-react';
import type { ProductionOrder } from '../mockData';
import { buildDeterministicQrCells } from './qrMatrix';
import './styles.css';

interface QrTraceabilityProps {
  orders: ProductionOrder[];
}

export default function QrTraceability({ orders }: QrTraceabilityProps) {
  const [selectedId, setSelectedId] = useState(orders[0]?.id ?? '');
  const activeOrder = orders.find((item) => item.id === selectedId) ?? orders[0];

  const qrMatrix = useMemo(
    () => buildDeterministicQrCells(activeOrder ? `${activeOrder.batchCode}|${activeOrder.machineCode}` : 'FUR'),
    [activeOrder]
  );

  if (!activeOrder) return null;

  return (
    <section className="fur-trace-grid" aria-label="二维码批次溯源中心">
      <div className="fur-trace-card">
        <div className="flex items-center gap-2 text-sm font-semibold mb-3">
          <QrCode size={16} color="var(--accent-primary)" aria-hidden="true" />
          <span>已赋码生产批次</span>
        </div>
        <div className="flex flex-col gap-2">
          {orders.map((order) => (
            <button
              key={order.id}
              type="button"
              className="fur-batch-btn"
              data-active={String(order.id === activeOrder.id)}
              onClick={() => setSelectedId(order.id)}
            >
              <div className="font-mono-tabular text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                {order.batchCode}
              </div>
              <div className="mt-1 text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                {order.productName}
              </div>
              <div className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                {order.merchant}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="fur-trace-card">
        <div className="fur-qr-stage">
          <div className="fur-qr-frame" aria-label={`批次 ${activeOrder.batchCode} 溯源二维码`}>
            <svg width="168" height="168" viewBox="0 0 21 21" shapeRendering="crispEdges">
              <rect width="21" height="21" fill="#FFFFFF" />
              {qrMatrix.map((row, r) =>
                row.map((filled, c) =>
                  filled ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#0F172A" /> : null
                )
              )}
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <div className="font-mono-tabular text-xs" style={{ color: 'var(--accent-heritage)' }}>
              PIC-CODE TRACEABILITY PASS
            </div>
            <h3 className="mt-1 text-lg font-bold">{activeOrder.productName}</h3>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              规格：{activeOrder.spec} · 主材：{activeOrder.boardType}
            </p>
            <div className="mt-3 flex flex-wrap gap-2 font-mono-tabular text-xs">
              <span className="fur-chip">批次 {activeOrder.batchCode}</span>
              <span className="fur-chip">机台 {activeOrder.machineCode}</span>
              <span className="fur-chip">质检员 {activeOrder.qcInspector}</span>
            </div>
          </div>
        </div>

        <div className="fur-trace-steps">
          <div className="fur-trace-step">
            <div className="font-mono-tabular text-xs" style={{ color: 'var(--text-muted)' }}>STAGE A</div>
            <div className="mt-1 text-sm font-semibold">板材领料与开料</div>
            <div className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {activeOrder.workshop} · 机台 {activeOrder.machineCode}
            </div>
          </div>
          <div className="fur-trace-step">
            <div className="font-mono-tabular text-xs" style={{ color: 'var(--text-muted)' }}>STAGE B</div>
            <div className="mt-1 text-sm font-semibold">试装复核与质检</div>
            <div className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
              质检员 {activeOrder.qcInspector} 签核封边精度
            </div>
          </div>
          <div className="fur-trace-step">
            <div className="font-mono-tabular text-xs" style={{ color: 'var(--text-muted)' }}>STAGE C</div>
            <div className="mt-1 text-sm font-semibold">出厂赋码发运</div>
            <div className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
              发往 {activeOrder.merchant}（{activeOrder.quantity} 套）
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
