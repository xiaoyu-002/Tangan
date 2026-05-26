import { Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { HotProduct } from "../types";

interface HotProductsProps {
  data: HotProduct[];
}

const columns: ColumnsType<HotProduct> = [
  { title: "商品", dataIndex: "name", key: "name" },
  { title: "市场", dataIndex: "country", key: "country", width: 150 },
  {
    title: "渠道",
    dataIndex: "channel",
    key: "channel",
    width: 110,
    render: (value: HotProduct["channel"]) => <Tag color="cyan">{value.toUpperCase()}</Tag>,
  },
  { title: "机会分", dataIndex: "score", key: "score", width: 100 },
  { title: "毛利", dataIndex: "margin", key: "margin", width: 90 },
  {
    title: "增长",
    dataIndex: "growth",
    key: "growth",
    width: 90,
    render: (value: number) => <span className="growth">+{value.toFixed(1)}%</span>,
  },
];

export function HotProducts({ data }: HotProductsProps) {
  return (
    <section className="panel table-panel">
      <div className="panel-title">
        <div>
          <span>Product Mining</span>
          <h2>高潜商品榜</h2>
        </div>
      </div>
      <Table rowKey="id" columns={columns} dataSource={data} pagination={false} size="middle" />
    </section>
  );
}
