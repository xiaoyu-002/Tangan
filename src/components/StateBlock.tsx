import { Button, Empty, Result, Spin } from "antd";

interface StateBlockProps {
  type: "loading" | "empty" | "error" | "exception";
  title?: string;
  onRetry?: () => void;
}

export function StateBlock({ type, title, onRetry }: StateBlockProps) {
  if (type === "loading") {
    return (
      <div className="state-block">
        <Spin size="large" />
      </div>
    );
  }

  if (type === "empty") {
    return (
      <div className="state-block">
        <Empty description={title ?? "暂无匹配商品"} />
      </div>
    );
  }

  return (
    <Result
      status={type === "error" ? "warning" : "403"}
      title={title ?? (type === "error" ? "数据同步失败" : "参数异常")}
      extra={onRetry ? <Button onClick={onRetry}>重试</Button> : null}
    />
  );
}
