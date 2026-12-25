export type FurRole = 'boss' | 'staff' | 'merchant';
export type FurModuleKey = 'overview' | 'approval' | 'trace' | 'resources';

export interface RoleProfile {
  id: FurRole;
  label: string;
  account: string;
  scopeDesc: string;
  allowedModules: FurModuleKey[];
  canApprove: boolean;
}

export interface ProductionOrder {
  id: string;
  batchCode: string;
  productName: string;
  spec: string;
  boardType: string;
  quantity: number;
  workshop: string;
  applicant: string;
  merchant: string;
  status: 'pending' | 'approved' | 'producing' | 'shipped';
  createdAt: string;
  deadline: string;
  machineCode: string;
  qcInspector: string;
  remark: string;
}

export interface ResourceItem {
  id: string;
  category: 'material' | 'accessory' | 'machine' | 'staff';
  code: string;
  name: string;
  spec: string;
  stockOrStatus: string;
  threshold: string;
  health: 'normal' | 'warning';
}

export const FUR_ROLES: Record<FurRole, RoleProfile> = {
  boss: {
    id: 'boss',
    label: '老板视角',
    account: 'admin_boss',
    scopeDesc: '全厂经营驾驶舱、计划终审、全链路溯源与资源台账',
    allowedModules: ['overview', 'approval', 'trace', 'resources'],
    canApprove: true
  },
  staff: {
    id: 'staff',
    label: '车间员工',
    account: 'workshop_04',
    scopeDesc: '车间排产进度、工单扫码登记与板材机台领用台账',
    allowedModules: ['overview', 'approval', 'trace', 'resources'],
    canApprove: false
  },
  merchant: {
    id: 'merchant',
    label: '合作商户',
    account: 'dealer_cd08',
    scopeDesc: '订货生产进度追踪与出厂二维码防伪批次核验',
    allowedModules: ['approval', 'trace'],
    canApprove: false
  }
};

export const OVERVIEW_METRICS = [
  { label: '本月排产总单量', value: '148 单', delta: '+12.4%' },
  { label: '待终审生产计划', value: '3 笔', delta: '实时同步' },
  { label: '封边开料综合良率', value: '98.6%', delta: '+0.8%' },
  { label: '安全库存预警物料', value: '2 项', delta: '18mm 颗粒板' }
];

export const WORKSHOP_LOAD_DATA = {
  workshops: ['电子开料一班', '全自动封边线', 'CNC 六面钻组', '试装质检车间', '扫码打包区'],
  planned: [420, 390, 310, 280, 260],
  completed: [398, 372, 296, 264, 248]
};

export const MATERIAL_SHARE_DATA = [
  { name: '18mm E0 颗粒板', value: 42 },
  { name: '18mm 多层实木板', value: 26 },
  { name: '9mm 密度背板', value: 16 },
  { name: 'PVC 封边条', value: 10 },
  { name: '缓冲铰链滑轨', value: 6 }
];

export const DAILY_OUTPUT_TREND = {
  days: ['12-19', '12-20', '12-21', '12-22', '12-23', '12-24', '12-25'],
  outputSets: [34, 41, 38, 46, 52, 49, 56],
  shippedSets: [30, 36, 35, 42, 48, 45, 51]
};

export const INITIAL_ORDERS: ProductionOrder[] = [
  {
    id: 'PO-2020-0816',
    batchCode: 'FUR-20200618-A01',
    productName: '北欧极简六门定制衣柜',
    spec: '2400 × 600 × 2380 mm · 暖白肤感',
    boardType: '18mm E0 实木颗粒板',
    quantity: 18,
    workshop: '电子开料一班',
    applicant: '张伟（生产主管）',
    merchant: '成都城北居然之家专卖店',
    status: 'pending',
    createdAt: '2020-06-18 09:20',
    deadline: '2020-06-24',
    machineCode: 'CNC-KL-02',
    qcInspector: '李明',
    remark: '商户加急样板间订单，需优先安排封边与三合一预埋件打孔。'
  },
  {
    id: 'PO-2020-0815',
    batchCode: 'FUR-20200617-B04',
    productName: '现代胡桃木电视柜组合',
    spec: '2100 × 420 × 480 mm · 北美黑胡桃饰面',
    boardType: '18mm 多层实木生态板',
    quantity: 25,
    workshop: '全自动封边线',
    applicant: '陈芳（排产员）',
    merchant: '重庆江北家居生活馆',
    status: 'producing',
    createdAt: '2020-06-17 14:05',
    deadline: '2020-06-22',
    machineCode: 'FB-AUTO-05',
    qcInspector: '赵敏',
    remark: 'PUR 激光封边工艺，已进入 CNC 排钻工序。'
  },
  {
    id: 'PO-2020-0814',
    batchCode: 'FUR-20200616-C09',
    productName: '多功能榻榻米书桌一体柜',
    spec: '1800 × 1500 × 2200 mm · 原木橡木纹',
    boardType: '18mm E0 实木颗粒板',
    quantity: 12,
    workshop: 'CNC 六面钻组',
    applicant: '张伟（生产主管）',
    merchant: '绵阳高新定制体验中心',
    status: 'pending',
    createdAt: '2020-06-16 11:42',
    deadline: '2020-06-25',
    machineCode: 'CNC-6S-01',
    qcInspector: '王磊',
    remark: '含定制气撑五金包，待老板确认核准配料单。'
  },
  {
    id: 'PO-2020-0813',
    batchCode: 'FUR-20200615-D02',
    productName: '极窄铝框玻璃餐边柜',
    spec: '1600 × 400 × 2150 mm · 烟熏橡木',
    boardType: '18mm 多层实木生态板',
    quantity: 30,
    workshop: '扫码打包区',
    applicant: '刘强（班组长）',
    merchant: '成都城北居然之家专卖店',
    status: 'shipped',
    createdAt: '2020-06-15 08:50',
    deadline: '2020-06-19',
    machineCode: 'PKG-QR-03',
    qcInspector: '李明',
    remark: '全部外箱已张贴防伪溯源二维码，物流已签收发出。'
  },
  {
    id: 'PO-2020-0812',
    batchCode: 'FUR-20200614-E07',
    productName: '轻奢悬浮床头柜（成对）',
    spec: '520 × 400 × 450 mm · 岩板台面',
    boardType: '18mm E0 实木颗粒板',
    quantity: 40,
    workshop: '试装质检车间',
    applicant: '陈芳（排产员）',
    merchant: '德阳万达家居直营店',
    status: 'approved',
    createdAt: '2020-06-14 16:30',
    deadline: '2020-06-23',
    machineCode: 'CNC-KL-01',
    qcInspector: '赵敏',
    remark: '审批已通过，待明日早班领取 9mm 抽屉底板上线。'
  }
];

export const RESOURCE_LEDGER: ResourceItem[] = [
  {
    id: 'res-1',
    category: 'material',
    code: 'MAT-E0-18W',
    name: '18mm E0 暖白颗粒板',
    spec: '1220 × 2440 mm',
    stockOrStatus: '84 张',
    threshold: '安全线 120 张',
    health: 'warning'
  },
  {
    id: 'res-2',
    category: 'material',
    code: 'MAT-ML-18H',
    name: '18mm 北美黑胡桃多层板',
    spec: '1220 × 2440 mm',
    stockOrStatus: '246 张',
    threshold: '安全线 100 张',
    health: 'normal'
  },
  {
    id: 'res-3',
    category: 'accessory',
    code: 'ACC-HJ-304',
    name: '304 液压阻尼缓冲铰链',
    spec: '110° 快装底座',
    stockOrStatus: '460 套',
    threshold: '安全线 500 套',
    health: 'warning'
  },
  {
    id: 'res-4',
    category: 'accessory',
    code: 'ACC-FB-PUR',
    name: '2.0mm 暖白 PVC 封边条',
    spec: '100m / 卷',
    stockOrStatus: '92 卷',
    threshold: '安全线 30 卷',
    health: 'normal'
  },
  {
    id: 'res-5',
    category: 'machine',
    code: 'CNC-KL-02',
    name: '豪迈电子裁板开料机 #2',
    spec: '主轴 18kW · 联机排料',
    stockOrStatus: '运行中 · 负载 82%',
    threshold: '下次保养 06-28',
    health: 'normal'
  },
  {
    id: 'res-6',
    category: 'machine',
    code: 'FB-AUTO-05',
    name: '全自动 PUR 直线封边机 #5',
    spec: '预铣 + 精修 + 跟踪倒角',
    stockOrStatus: '运行中 · 负载 76%',
    threshold: '胶锅温度 185℃',
    health: 'normal'
  },
  {
    id: 'res-7',
    category: 'staff',
    code: 'GRP-KL-01',
    name: '电子开料一班（6人）',
    spec: '班组长：张伟',
    stockOrStatus: '在岗 6 / 6 · 今日完成 398 件',
    threshold: '额定日产 420 件',
    health: 'normal'
  },
  {
    id: 'res-8',
    category: 'staff',
    code: 'GRP-QC-02',
    name: '质检与扫码包装组（4人）',
    spec: '质检负责人：李明',
    stockOrStatus: '在岗 4 / 4 · 良率 98.6%',
    threshold: '出厂全检赋码',
    health: 'normal'
  }
];
