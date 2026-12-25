import type { ProductionOrder } from '../mockData';

export type OrderStatusFilter = 'all' | ProductionOrder['status'];

export const ORDER_STATUS_META: Record<
  ProductionOrder['status'],
  { label: string; tone: 'amber' | 'blue' | 'teal' | 'slate' }
> = {
  pending: { label: '待老板审批', tone: 'amber' },
  approved: { label: '已核准待排产', tone: 'blue' },
  producing: { label: '车间加工中', tone: 'teal' },
  shipped: { label: '已赋码发运', tone: 'slate' }
};

export function filterProductionOrders(
  orders: ProductionOrder[],
  status: OrderStatusFilter,
  keyword: string
): ProductionOrder[] {
  const q = keyword.trim().toLowerCase();
  return orders.filter((order) => {
    if (status !== 'all' && order.status !== status) return false;
    if (!q) return true;
    return [order.id, order.batchCode, order.productName, order.merchant, order.workshop]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });
}
