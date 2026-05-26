export type RegionCode = "NA" | "EU" | "SEA" | "LATAM" | "ME";
export type ChannelCode = "amazon" | "shopify" | "tiktok" | "temu";

export interface DashboardFilter {
  keyword: string;
  region: RegionCode | "ALL";
  channel: ChannelCode | "ALL";
}

export interface MetricCardData {
  id: string;
  label: string;
  value: string;
  trend: number;
  hint: string;
}

export interface GeoProductPoint {
  id: string;
  name: string;
  region: RegionCode;
  country: string;
  x: number;
  y: number;
  heat: number;
  growth: number;
}

export interface TrendPoint {
  date: string;
  value: number;
}

export interface CategoryShare {
  category: string;
  value: number;
  color: string;
}

export interface HotProduct {
  id: string;
  name: string;
  country: string;
  channel: ChannelCode;
  score: number;
  margin: string;
  growth: number;
}

export interface DashboardPayload {
  metrics: MetricCardData[];
  geoProducts: GeoProductPoint[];
  revenueTrend: TrendPoint[];
  categoryShares: CategoryShare[];
  hotProducts: HotProduct[];
  updatedAt: string;
}
