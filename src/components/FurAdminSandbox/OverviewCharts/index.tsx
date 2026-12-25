import { useEffect, useRef } from 'react';
import * as echarts from 'echarts/core';
import { BarChart, LineChart, PieChart } from 'echarts/charts';
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { OVERVIEW_METRICS, type ProductionOrder } from '../mockData';
import {
  buildDailyOutputOption,
  buildMaterialShareOption,
  buildWorkshopLoadOption,
  getChartPalette
} from './chartOptions';
import './styles.css';

echarts.use([BarChart, LineChart, PieChart, GridComponent, LegendComponent, TooltipComponent, CanvasRenderer]);

interface OverviewChartsProps {
  orders: ProductionOrder[];
}

export default function OverviewCharts({ orders }: OverviewChartsProps) {
  const loadRef = useRef<HTMLDivElement>(null);
  const shareRef = useRef<HTMLDivElement>(null);
  const trendRef = useRef<HTMLDivElement>(null);

  const pendingCount = orders.filter((item) => item.status === 'pending').length;

  useEffect(() => {
    if (!loadRef.current || !shareRef.current || !trendRef.current) return;

    const loadChart = echarts.init(loadRef.current);
    const shareChart = echarts.init(shareRef.current);
    const trendChart = echarts.init(trendRef.current);

    const renderCharts = () => {
      const isDark = document.documentElement.dataset.theme === 'dark';
      const palette = getChartPalette(isDark);
      loadChart.setOption(buildWorkshopLoadOption(palette));
      shareChart.setOption(buildMaterialShareOption(palette));
      trendChart.setOption(buildDailyOutputOption(palette));
    };

    renderCharts();

    const onThemeChange = () => renderCharts();
    window.addEventListener('studio-theme-change', onThemeChange);

    const resizeObserver = new ResizeObserver(() => {
      loadChart.resize();
      shareChart.resize();
      trendChart.resize();
    });
    resizeObserver.observe(loadRef.current);
    resizeObserver.observe(shareRef.current);
    resizeObserver.observe(trendRef.current);

    return () => {
      window.removeEventListener('studio-theme-change', onThemeChange);
      resizeObserver.disconnect();
      loadChart.dispose();
      shareChart.dispose();
      trendChart.dispose();
    };
  }, []);

  return (
    <section aria-label="生产经营驾驶舱">
      <div className="fur-kpi-grid">
        {OVERVIEW_METRICS.map((metric, idx) => (
          <div key={metric.label} className="fur-kpi-card">
            <div className="fur-kpi-label">{metric.label}</div>
            <div className="fur-kpi-value font-mono-tabular">
              {idx === 1 ? `${pendingCount} 笔` : metric.value}
            </div>
            <span className="fur-kpi-delta">{metric.delta}</span>
          </div>
        ))}
      </div>

      <div className="fur-chart-grid">
        <div className="fur-chart-panel">
          <div className="fur-chart-title">各工序车间日产能负载（计划 vs 实绩）</div>
          <div ref={loadRef} className="fur-chart-canvas" />
        </div>

        <div className="fur-chart-panel">
          <div className="fur-chart-title">核心板材与五金库存结构占比</div>
          <div ref={shareRef} className="fur-chart-canvas" />
        </div>
      </div>

      <div className="fur-chart-panel mt-5">
        <div className="fur-chart-title">近七日完工入库与扫码发运趋势</div>
        <div ref={trendRef} className="fur-chart-canvas" />
      </div>
    </section>
  );
}
