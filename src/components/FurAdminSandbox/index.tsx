import {
  ArrowLeft,
  BarChart3,
  Boxes,
  ClipboardCheck,
  ExternalLink,
  QrCode,
  RotateCcw,
  ShieldCheck
} from 'lucide-react';
import { FUR_ROLES, type FurModuleKey, type FurRole } from './mockData';
import { useSandboxState } from './useSandboxState';
import OverviewCharts from './OverviewCharts';
import ProductionApproval from './ProductionApproval';
import QrTraceability from './QrTraceability';
import InventoryResources from './InventoryResources';
import './styles.css';

const MODULE_META: { key: FurModuleKey; label: string; icon: typeof BarChart3 }[] = [
  { key: 'overview', label: '生产经营驾驶舱', icon: BarChart3 },
  { key: 'approval', label: '生产计划审批流', icon: ClipboardCheck },
  { key: 'trace', label: '二维码批次溯源', icon: QrCode },
  { key: 'resources', label: '板材机台与班组', icon: Boxes }
];

const ROLE_LIST: FurRole[] = ['boss', 'staff', 'merchant'];

export default function FurAdminSandbox() {
  const {
    role,
    profile,
    activeModule,
    setActiveModule,
    orders,
    notice,
    handleRoleChange,
    handleSimulateDecision,
    handleResetDemo
  } = useSandboxState();

  return (
    <div className="fur-shell">
      <header className="fur-topbar">
        <div className="fur-topbar-inner">
          <div className="flex items-center gap-3">
            <a href="/work/01-fur-admin" className="btn-ghost min-h-[36px] px-3 py-1.5 text-xs">
              <ArrowLeft size={14} aria-hidden="true" />
              <span>返回作品详述</span>
            </a>
            <div>
              <div className="text-sm font-bold">fur-admin · 板式家具生产管理系统</div>
              <div className="font-mono-tabular text-xs" style={{ color: 'var(--text-muted)' }}>
                2020 Graduation ERP · Read-Only Interactive Sandbox
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="fur-role-group" role="tablist" aria-label="演示角色权限切换">
              {ROLE_LIST.map((roleKey) => (
                <button
                  key={roleKey}
                  type="button"
                  role="tab"
                  aria-selected={role === roleKey}
                  className="fur-role-pill"
                  data-active={String(role === roleKey)}
                  onClick={() => handleRoleChange(roleKey)}
                >
                  {FUR_ROLES[roleKey].label}
                </button>
              ))}
            </div>

            <button type="button" className="btn-ghost min-h-[36px] px-3 py-1.5 text-xs" onClick={handleResetDemo}>
              <RotateCcw size={13} aria-hidden="true" />
              <span>重置演练</span>
            </button>

            <a
              href="https://github.com/qwe6802557/fur-admin"
              target="_blank"
              rel="noreferrer noopener"
              className="btn-ghost min-h-[36px] px-3 py-1.5 text-xs"
            >
              <span>GitHub 源码</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="fur-banner">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>{notice}</span>
          </span>
          <span className="font-mono-tabular text-xs">
            当前账号：{profile.account}（{profile.label}）
          </span>
        </div>
      </header>

      <div className="fur-workspace">
        <aside className="fur-sidebar">
          <nav className="fur-nav-list" aria-label="fur-admin 功能导航">
            {MODULE_META.filter((item) => profile.allowedModules.includes(item.key)).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  className="fur-nav-btn"
                  data-active={String(activeModule === item.key)}
                  onClick={() => setActiveModule(item.key)}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="fur-role-card">
            <div className="font-mono-tabular text-xs font-semibold mb-1" style={{ color: 'var(--accent-primary)' }}>
              ROLE PERMISSION SCOPE
            </div>
            <div>{profile.scopeDesc}</div>
          </div>
        </aside>

        <main className="fur-main">
          {activeModule === 'overview' && <OverviewCharts orders={orders} />}
          {activeModule === 'approval' && (
            <ProductionApproval
              orders={orders}
              canApprove={profile.canApprove}
              onSimulateDecision={handleSimulateDecision}
            />
          )}
          {activeModule === 'trace' && <QrTraceability orders={orders} />}
          {activeModule === 'resources' && <InventoryResources />}
        </main>
      </div>
    </div>
  );
}
