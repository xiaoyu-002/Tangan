import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { MetricCardData } from "../types";

interface MetricCardProps {
  item: MetricCardData;
}

export function MetricCard({ item }: MetricCardProps) {
  const positive = item.trend >= 0;
  const Icon = positive ? ArrowUpRight : ArrowDownRight;

  return (
    <section className="metric-card">
      <div className="metric-card__top">
        <span>{item.label}</span>
        <span className={positive ? "trend trend--up" : "trend trend--down"}>
          <Icon size={15} /> {Math.abs(item.trend).toFixed(1)}%
        </span>
      </div>
      <strong>{item.value}</strong>
      <p>{item.hint}</p>
    </section>
  );
}
