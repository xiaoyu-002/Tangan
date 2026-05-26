import type { DashboardFilter, DashboardPayload, HotProduct } from "./types";

const hotProducts: HotProduct[] = [
  { id: "p1", name: "智能宠物饮水机", country: "United States", channel: "amazon", score: 96, margin: "38%", growth: 24.8 },
  { id: "p2", name: "便携式储能电源", country: "Germany", channel: "shopify", score: 92, margin: "31%", growth: 18.6 },
  { id: "p3", name: "户外折叠营地灯", country: "Thailand", channel: "tiktok", score: 89, margin: "42%", growth: 31.5 },
  { id: "p4", name: "快充桌面收纳站", country: "Brazil", channel: "temu", score: 86, margin: "27%", growth: 15.2 },
  { id: "p5", name: "低温料理温控棒", country: "UAE", channel: "amazon", score: 82, margin: "35%", growth: 12.9 },
];

const payload: DashboardPayload = {
  metrics: [
    { id: "gmv", label: "跨境 GMV", value: "$ 8.42M", trend: 18.4, hint: "5s 轮询缓存" },
    { id: "sku", label: "监控 SKU", value: "42,618", trend: 12.7, hint: "多平台采集" },
    { id: "margin", label: "平均毛利", value: "34.8%", trend: 5.9, hint: "价格带测算" },
    { id: "risk", label: "异常告警", value: "18", trend: -9.6, hint: "库存/评论/价格" },
  ],
  geoProducts: [
    { id: "g1", name: "宠物智能用品", region: "NA", country: "US", x: 23, y: 39, heat: 92, growth: 24.8 },
    { id: "g2", name: "家居小电", region: "EU", country: "DE", x: 51, y: 33, heat: 78, growth: 18.6 },
    { id: "g3", name: "户外露营", region: "SEA", country: "TH", x: 69, y: 56, heat: 86, growth: 31.5 },
    { id: "g4", name: "桌面数码", region: "LATAM", country: "BR", x: 35, y: 66, heat: 64, growth: 15.2 },
    { id: "g5", name: "厨房个护", region: "ME", country: "AE", x: 60, y: 48, heat: 58, growth: 12.9 },
  ],
  revenueTrend: [
    { date: "05-20", value: 612 },
    { date: "05-21", value: 688 },
    { date: "05-22", value: 642 },
    { date: "05-23", value: 736 },
    { date: "05-24", value: 798 },
    { date: "05-25", value: 846 },
    { date: "05-26", value: 902 },
  ],
  categoryShares: [
    { category: "智能家居", value: 32, color: "#36e5ff" },
    { category: "户外运动", value: 24, color: "#39f5b5" },
    { category: "数码配件", value: 21, color: "#8fb7ff" },
    { category: "厨房个护", value: 13, color: "#ffd166" },
    { category: "宠物用品", value: 10, color: "#f78fb3" },
  ],
  hotProducts,
  updatedAt: new Date().toISOString(),
};

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

export async function fetchDashboard(filter: DashboardFilter): Promise<DashboardPayload> {
  await wait(420);
  const keyword = filter.keyword.trim().toLowerCase();
  const filteredProducts = payload.hotProducts.filter((item) => {
    const hitKeyword = keyword.length === 0 || item.name.toLowerCase().includes(keyword) || item.country.toLowerCase().includes(keyword);
    const hitChannel = filter.channel === "ALL" || item.channel === filter.channel;
    return hitKeyword && hitChannel;
  });

  return {
    ...payload,
    hotProducts: filteredProducts,
    updatedAt: new Date().toISOString(),
  };
}
