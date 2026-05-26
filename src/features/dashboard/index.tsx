import { Button, Input, Select, Segmented } from "antd";
import { RefreshCw, RotateCcw, Search, ShieldCheck } from "lucide-react";
import { StateBlock } from "../../components/StateBlock";
import { useAppStore } from "../../store/appStore";
import { useUserStore } from "../../store/userStore";
import { HotProducts } from "./components/HotProducts";
import { GlobalMap } from "./components/GlobalMap";
import { MetricCard } from "./components/MetricCard";
import { TrendChart } from "./components/TrendChart";
import { useDashboardData } from "./hooks/useDashboardData";
import { useDashboardStore } from "./store";
import type { ChannelCode, RegionCode } from "./types";

const regionOptions: Array<{ label: string; value: RegionCode | "ALL" }> = [
  { label: "全球", value: "ALL" },
  { label: "北美", value: "NA" },
  { label: "欧洲", value: "EU" },
  { label: "东南亚", value: "SEA" },
  { label: "拉美", value: "LATAM" },
  { label: "中东", value: "ME" },
];

const channelOptions: Array<{ label: string; value: ChannelCode | "ALL" }> = [
  { label: "全渠道", value: "ALL" },
  { label: "Amazon", value: "amazon" },
  { label: "Shopify", value: "shopify" },
  { label: "TikTok", value: "tiktok" },
  { label: "Temu", value: "temu" },
];

function Dashboard() {
  const user = useUserStore();
  const refreshMode = useAppStore((state) => state.refreshMode);
  const setRefreshMode = useAppStore((state) => state.setRefreshMode);
  const filter = useDashboardStore((state) => state.filter);
  const setFilter = useDashboardStore((state) => state.setFilter);
  const resetFilter = useDashboardStore((state) => state.resetFilter);
  const { data, isLoading, isError, isEmpty, updatedLabel, refetch } = useDashboardData();

  if (isLoading) {
    return <StateBlock type="loading" />;
  }

  if (isError || !data) {
    return <StateBlock type="error" onRetry={refetch} />;
  }

  return (
    <main className="dashboard-shell">
      <div className="aurora aurora--one" />
      <div className="aurora aurora--two" />
      <header className="dashboard-header">
        <div>
          <span className="eyebrow"><ShieldCheck size={16} /> AI Commerce Intelligence</span>
          <h1>跨境电商数据爬取分析平台</h1>
          <p>聚合多平台商品、销售、价格与区域热力，面向单人独立开发的企业级数据中台样板。</p>
        </div>
        <aside>
          <span>{user.name}</span>
          <strong>{user.region}</strong>
          <small>最后同步 {updatedLabel}</small>
        </aside>
      </header>

      <section className="toolbar panel">
        <Input
          prefix={<Search size={16} />}
          placeholder="搜索商品/国家/关键词"
          value={filter.keyword}
          onChange={(event) => setFilter({ keyword: event.target.value })}
          allowClear
        />
        <Select value={filter.region} options={regionOptions} onChange={(region) => setFilter({ region })} />
        <Select value={filter.channel} options={channelOptions} onChange={(channel) => setFilter({ channel })} />
        <Segmented
          value={refreshMode}
          onChange={(value) => setRefreshMode(value === "pause" ? "pause" : "live")}
          options={[
            { label: "实时", value: "live" },
            { label: "暂停", value: "pause" },
          ]}
        />
        <Button icon={<RefreshCw size={16} />} onClick={refetch}>刷新</Button>
        <Button icon={<RotateCcw size={16} />} onClick={resetFilter}>重置</Button>
      </section>

      <section className="metrics-grid">
        {data.metrics.map((item) => (
          <MetricCard item={item} key={item.id} />
        ))}
      </section>

      <section className="main-grid">
        <GlobalMap points={data.geoProducts} />
        <TrendChart trend={data.revenueTrend} shares={data.categoryShares} />
      </section>

      {isEmpty ? <StateBlock type="empty" title="没有找到匹配商品" /> : <HotProducts data={data.hotProducts} />}
    </main>
  );
}

export default Dashboard;
