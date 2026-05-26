import type { GeoProductPoint } from "../types";

interface GlobalMapProps {
  points: GeoProductPoint[];
}

export function GlobalMap({ points }: GlobalMapProps) {
  return (
    <section className="panel map-panel">
      <div className="panel-title">
        <div>
          <span>Global SKU Radar</span>
          <h2>全球商品热力位置</h2>
        </div>
        <strong>实时采集</strong>
      </div>
      <div className="global-map" aria-label="全球商品位置示意图">
        <div className="map-grid" />
        <div className="continent continent--america" />
        <div className="continent continent--europe" />
        <div className="continent continent--asia" />
        <div className="continent continent--africa" />
        <div className="continent continent--oceania" />
        <svg className="map-lines" viewBox="0 0 100 60" role="presentation">
          <path d="M23 39 C38 20, 54 24, 69 56" />
          <path d="M51 33 C57 37, 60 42, 60 48" />
          <path d="M35 66 C46 58, 55 53, 60 48" />
        </svg>
        {points.map((point) => (
          <button
            className="map-point"
            key={point.id}
            style={{ left: `${point.x}%`, top: `${point.y}%`, "--heat": point.heat } as React.CSSProperties}
            type="button"
            title={`${point.country} · ${point.name} · +${point.growth}%`}
          >
            <span />
            <em>{point.country}</em>
          </button>
        ))}
      </div>
    </section>
  );
}
