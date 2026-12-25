import { useMemo, useState } from 'react';
import { CheckCircle2, Eye, X } from 'lucide-react';
import type { ProductionOrder } from '../mockData';
import {
  ORDER_STATUS_META,
  filterProductionOrders,
  type OrderStatusFilter
} from './logic';
import './styles.css';

interface ProductionApprovalProps {
  orders: ProductionOrder[];
  canApprove: boolean;
  onSimulateDecision: (orderId: string, decision: 'approved' | 'producing') => void;
}

const FILTER_OPTIONS: { key: OrderStatusFilter; label: string }[] = [
  { key: 'all', label: '全部工单' },
  { key: 'pending', label: '待审批' },
  { key: 'approved', label: '已核准' },
  { key: 'producing', label: '加工中' },
  { key: 'shipped', label: '已发运' }
];

export default function ProductionApproval({
  orders,
  canApprove,
  onSimulateDecision
}: ProductionApprovalProps) {
  const [statusFilter, setStatusFilter] = useState<OrderStatusFilter>('all');
  const [keyword, setKeyword] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<ProductionOrder | null>(null);

  const visibleOrders = useMemo(
    () => filterProductionOrders(orders, statusFilter, keyword),
    [orders, statusFilter, keyword]
  );

  return (
    <section aria-label="生产计划审批流">
      <div className="fur-toolbar">
        <div className="fur-filter-tabs">
          {FILTER_OPTIONS.map((item) => (
            <button
              key={item.key}
              type="button"
              className="fur-chip"
              data-active={String(statusFilter === item.key)}
              onClick={() => setStatusFilter(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="fur-search-input"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="检索工单号、产品、批次或商户..."
          aria-label="检索生产工单"
        />
      </div>

      <div className="fur-table-wrap">
        <table className="fur-table">
          <thead>
            <tr>
              <th>工单号 / 批次</th>
              <th>产品名称与规格</th>
              <th>排产数量</th>
              <th>责任车间 / 商户</th>
              <th>当前状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {visibleOrders.map((order) => {
              const meta = ORDER_STATUS_META[order.status];
              return (
                <tr key={order.id}>
                  <td>
                    <div className="font-mono-tabular font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {order.id}
                    </div>
                    <div className="font-mono-tabular text-xs" style={{ color: 'var(--text-muted)' }}>
                      {order.batchCode}
                    </div>
                  </td>
                  <td>
                    <div className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      {order.productName}
                    </div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {order.spec}
                    </div>
                  </td>
                  <td className="font-mono-tabular font-semibold">{order.quantity} 套</td>
                  <td>
                    <div>{order.workshop}</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {order.merchant}
                    </div>
                  </td>
                  <td>
                    <span className="fur-status-tag" data-tone={meta.tone}>
                      {meta.label}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        className="fur-chip inline-flex items-center gap-1"
                        onClick={() => setSelectedOrder(order)}
                      >
                        <Eye size={13} aria-hidden="true" />
                        <span>详情</span>
                      </button>
                      {order.status === 'pending' && canApprove && (
                        <button
                          type="button"
                          className="fur-chip inline-flex items-center gap-1"
                          data-active="true"
                          onClick={() => onSimulateDecision(order.id, 'approved')}
                        >
                          <CheckCircle2 size={13} aria-hidden="true" />
                          <span>模拟核准</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <div
          className="fur-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="工单详情抽屉"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedOrder(null);
          }}
        >
          <div className="fur-drawer">
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--border-hairline)' }}>
              <div>
                <div className="font-mono-tabular text-xs" style={{ color: 'var(--text-muted)' }}>
                  {selectedOrder.id} · {selectedOrder.batchCode}
                </div>
                <h3 className="mt-1 text-base font-bold">{selectedOrder.productName}</h3>
              </div>
              <button
                type="button"
                className="fur-chip"
                onClick={() => setSelectedOrder(null)}
                aria-label="关闭工单详情"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-xs" style={{ color: 'var(--text-muted)' }}>板材规格</dt>
                <dd className="mt-1 font-medium">{selectedOrder.boardType}</dd>
              </div>
              <div>
                <dt className="text-xs" style={{ color: 'var(--text-muted)' }}>排产数量</dt>
                <dd className="mt-1 font-mono-tabular font-semibold">{selectedOrder.quantity} 套</dd>
              </div>
              <div>
                <dt className="text-xs" style={{ color: 'var(--text-muted)' }}>加工机台</dt>
                <dd className="mt-1 font-mono-tabular">{selectedOrder.machineCode}</dd>
              </div>
              <div>
                <dt className="text-xs" style={{ color: 'var(--text-muted)' }}>交付日期</dt>
                <dd className="mt-1 font-mono-tabular">{selectedOrder.deadline}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs" style={{ color: 'var(--text-muted)' }}>下单商户</dt>
                <dd className="mt-1">{selectedOrder.merchant}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs" style={{ color: 'var(--text-muted)' }}>工艺与审批备注</dt>
                <dd className="mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {selectedOrder.remark}
                </dd>
              </div>
            </dl>

            {canApprove && selectedOrder.status === 'pending' && (
              <div className="mt-auto pt-4 border-t flex gap-2" style={{ borderColor: 'var(--border-hairline)' }}>
                <button
                  type="button"
                  className="btn-primary flex-1"
                  onClick={() => {
                    onSimulateDecision(selectedOrder.id, 'approved');
                    setSelectedOrder({ ...selectedOrder, status: 'approved' });
                  }}
                >
                  模拟审批通过（沙盒演练）
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
