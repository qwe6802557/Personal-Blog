import { RESOURCE_LEDGER, type ResourceItem } from '../mockData';

export type ResourceTabKey = 'all' | ResourceItem['category'];

export const RESOURCE_TABS: { key: ResourceTabKey; label: string }[] = [
  { key: 'all', label: '全部台账' },
  { key: 'material', label: '原材料板材' },
  { key: 'accessory', label: '五金配件' },
  { key: 'machine', label: '开料封边机台' },
  { key: 'staff', label: '车间班组' }
];

export function filterResources(tab: ResourceTabKey): ResourceItem[] {
  if (tab === 'all') return RESOURCE_LEDGER;
  return RESOURCE_LEDGER.filter((item) => item.category === tab);
}
