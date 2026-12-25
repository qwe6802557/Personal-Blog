import { useMemo, useState } from 'react';
import {
  FUR_ROLES,
  INITIAL_ORDERS,
  type FurModuleKey,
  type FurRole,
  type ProductionOrder
} from './mockData';

export function resolveModuleForRole(role: FurRole, current: FurModuleKey): FurModuleKey {
  const allowed = FUR_ROLES[role].allowedModules;
  return allowed.includes(current) ? current : allowed[0];
}

export function simulateOrderApproval(
  orders: ProductionOrder[],
  orderId: string,
  decision: 'approved' | 'producing'
): ProductionOrder[] {
  return orders.map((item) => (item.id === orderId ? { ...item, status: decision } : item));
}

function resolveInitialModule(): FurModuleKey {
  if (typeof window === 'undefined') return 'overview';
  const param = new URLSearchParams(window.location.search).get('tab');
  const valid: FurModuleKey[] = ['overview', 'approval', 'trace', 'resources'];
  return valid.includes(param as FurModuleKey) ? (param as FurModuleKey) : 'overview';
}

export function useSandboxState() {
  const [role, setRole] = useState<FurRole>('boss');
  const [activeModule, setActiveModule] = useState<FurModuleKey>(resolveInitialModule);
  const [orders, setOrders] = useState<ProductionOrder[]>(INITIAL_ORDERS);
  const [notice, setNotice] = useState<string>(
    '当前处于纯前端只读 Mock 沙盒模式：所有审批与筛选均在浏览器内存演练，刷新即复原。'
  );

  const profile = useMemo(() => FUR_ROLES[role], [role]);

  const handleRoleChange = (nextRole: FurRole) => {
    setRole(nextRole);
    setActiveModule((prev) => resolveModuleForRole(nextRole, prev));
    setNotice(
      `已切换至「${FUR_ROLES[nextRole].label}」视角（账号 ${FUR_ROLES[nextRole].account}），菜单与操作权限已实时裁剪。`
    );
  };

  const handleSimulateDecision = (orderId: string, decision: 'approved' | 'producing') => {
    if (!profile.canApprove) {
      setNotice('当前角色无审批终审权限，请切换为「老板视角」体验计划审批动作。');
      return;
    }
    setOrders((prev) => simulateOrderApproval(prev, orderId, decision));
    setNotice(
      `已在沙盒内存中模拟将工单 ${orderId} 流转为「${decision === 'approved' ? '已核准' : '生产中'}」（Mock 演练，不写入后端）。`
    );
  };

  const handleResetDemo = () => {
    setOrders(INITIAL_ORDERS);
    setNotice('已重置所有演示工单至初始快照。');
  };

  return {
    role,
    profile,
    activeModule,
    setActiveModule,
    orders,
    notice,
    handleRoleChange,
    handleSimulateDecision,
    handleResetDemo
  };
}
