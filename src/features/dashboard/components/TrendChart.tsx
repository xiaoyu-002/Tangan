import ReactECharts from "echarts-for-react";
import type { CategoryShare, TrendPoint } from "../types";

interface TrendChartProps {
  trend: TrendPoint[];
  shares: CategoryShare[];
}

export function TrendChart({ trend, shares }: TrendChartProps) {
  const option = {
    backgroundColor: "transparent",
    grid: { left: 38, right: 18, top: 28, bottom: 32 },
    tooltip: { trigger: "axis" },
    xAxis: {
      type: "category",
      data: trend.map((item) => item.date),
      axisLine: { lineStyle: { color: "rgba(234,249,255,.22)" } },
      axisLabel: { color: "rgba(234,249,255,.68)" },
    },
    yAxis: {
      type: "value",
      splitLine: { lineStyle: { color: "rgba(234,249,255,.09)" } },
      axisLabel: { color: "rgba(234,249,255,.58)" },
    },
    series: [
      {
        name: "GMV",
        type: "line",
        smooth: true,
        data: trend.map((item) => item.value),
        symbolSize: 8,
        lineStyle: { width: 3, color: "#36e5ff" },
        itemStyle: { color: "#39f5b5" },
        areaStyle: { color: "rgba(54,229,255,.16)" },
      },
    ],
  };

  return (
    <section className="panel trend-panel">
      <div className="panel-title">
        <div>
          <span>Revenue Momentum</span>
          <h2>7 日销售趋势</h2>
        </div>
      </div>
      <ReactECharts option={option} style={{ height: 260 }} />
      <div className="share-list">
        {shares.map((item) => (
          <div key={item.category}>
            <i style={{ backgroundColor: item.color }} />
            <span>{item.category}</span>
            <strong>{item.value}%</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
