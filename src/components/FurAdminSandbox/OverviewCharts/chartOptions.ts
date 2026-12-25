import type { ComposeOption } from 'echarts/core';
import type { BarSeriesOption, LineSeriesOption, PieSeriesOption } from 'echarts/charts';
import type {
  GridComponentOption,
  LegendComponentOption,
  TooltipComponentOption
} from 'echarts/components';
import {
  DAILY_OUTPUT_TREND,
  MATERIAL_SHARE_DATA,
  WORKSHOP_LOAD_DATA
} from '../mockData';

export type FurChartOption = ComposeOption<
  | BarSeriesOption
  | LineSeriesOption
  | PieSeriesOption
  | GridComponentOption
  | LegendComponentOption
  | TooltipComponentOption
>;

export interface ChartPalette {
  text: string;
  muted: string;
  splitLine: string;
  primary: string;
  secondary: string;
  heritage: string;
  surface: string;
}

export function getChartPalette(isDark: boolean): ChartPalette {
  return isDark
    ? {
        text: '#F8FAFC',
        muted: '#94A3B8',
        splitLine: 'rgba(248, 250, 252, 0.08)',
        primary: '#38BDF8',
        secondary: '#0EA5E9',
        heritage: '#F59E0B',
        surface: '#111827'
      }
    : {
        text: '#0F172A',
        muted: '#64748B',
        splitLine: 'rgba(15, 23, 42, 0.08)',
        primary: '#0958D9',
        secondary: '#0F766E',
        heritage: '#B45309',
        surface: '#FFFFFF'
      };
}

export function buildWorkshopLoadOption(palette: ChartPalette): FurChartOption {
  return {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: {
      top: 0,
      right: 0,
      textStyle: { color: palette.muted, fontSize: 12 }
    },
    grid: { left: 12, right: 16, top: 36, bottom: 10, containLabel: true },
    xAxis: {
      type: 'category',
      data: WORKSHOP_LOAD_DATA.workshops,
      axisLabel: { color: palette.muted, fontSize: 11 },
      axisLine: { lineStyle: { color: palette.splitLine } }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: palette.muted, fontSize: 11 },
      splitLine: { lineStyle: { color: palette.splitLine } }
    },
    series: [
      {
        name: '计划件数',
        type: 'bar',
        barMaxWidth: 18,
        itemStyle: { color: palette.splitLine === 'rgba(15, 23, 42, 0.08)' ? '#CBD5E1' : '#334155', borderRadius: [4, 4, 0, 0] },
        data: WORKSHOP_LOAD_DATA.planned
      },
      {
        name: '已完成件数',
        type: 'bar',
        barMaxWidth: 18,
        itemStyle: { color: palette.primary, borderRadius: [4, 4, 0, 0] },
        data: WORKSHOP_LOAD_DATA.completed
      }
    ]
  };
}

export function buildMaterialShareOption(palette: ChartPalette): FurChartOption {
  return {
    tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
    legend: {
      bottom: 0,
      textStyle: { color: palette.muted, fontSize: 11 }
    },
    color: [palette.primary, palette.secondary, palette.heritage, '#475569', '#94A3B8'],
    series: [
      {
        name: '物料占比',
        type: 'pie',
        radius: ['46%', '70%'],
        center: ['50%', '42%'],
        itemStyle: { borderColor: palette.surface, borderWidth: 2 },
        label: { show: false },
        data: MATERIAL_SHARE_DATA
      }
    ]
  };
}

export function buildDailyOutputOption(palette: ChartPalette): FurChartOption {
  return {
    tooltip: { trigger: 'axis' },
    legend: {
      top: 0,
      right: 0,
      textStyle: { color: palette.muted, fontSize: 12 }
    },
    grid: { left: 12, right: 16, top: 36, bottom: 10, containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: DAILY_OUTPUT_TREND.days,
      axisLabel: { color: palette.muted, fontSize: 11 },
      axisLine: { lineStyle: { color: palette.splitLine } }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: palette.muted, fontSize: 11 },
      splitLine: { lineStyle: { color: palette.splitLine } }
    },
    series: [
      {
        name: '完工套数',
        type: 'line',
        smooth: true,
        symbolSize: 6,
        lineStyle: { color: palette.primary, width: 2.5 },
        itemStyle: { color: palette.primary },
        data: DAILY_OUTPUT_TREND.outputSets
      },
      {
        name: '扫码发运套数',
        type: 'line',
        smooth: true,
        symbolSize: 6,
        lineStyle: { color: palette.heritage, width: 2 },
        itemStyle: { color: palette.heritage },
        data: DAILY_OUTPUT_TREND.shippedSets
      }
    ]
  };
}
