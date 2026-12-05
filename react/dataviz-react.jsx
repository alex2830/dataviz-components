/* InsightDeck — React components. Pair with components/dataviz.css. */
import React from "react";

const COLORS = { planned: "#1d6fb8", available: "#8ec3ec", used: "#3f8fbf", trend: "#12a5c4" };
const fmt = (n) => n.toLocaleString("en-US");

export function Donut({ data, size = 92, stroke = 11, label }) {
  const total = data.planned + data.available + data.used || 1;
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, cx = size / 2;
  let offset = 0;
  const seg = (val, color) => {
    const frac = val / total, len = Math.max(frac * c - 2, 0);
    const el = (
      <circle key={color} cx={cx} cy={cx} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-offset}
        transform={`rotate(-90 ${cx} ${cx})`} />
    );
    offset += frac * c;
    return el;
  };
  return (
    <div className="donut">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img"
        aria-label={`Planned ${fmt(data.planned)}, available ${fmt(data.available)}, used ${fmt(data.used)}`}>
        <circle cx={cx} cy={cx} r={r} fill="none" stroke="#edf1f5" strokeWidth={stroke} />
        {seg(data.planned, COLORS.planned)}{seg(data.available, COLORS.available)}{seg(data.used, COLORS.used)}
      </svg>
      {label && <div className="donut__label">{label}</div>}
      <div className="donut__legend">
        <span><i style={{ background: COLORS.planned }} />{fmt(data.planned)}</span>
        <span><i style={{ background: COLORS.available }} />{fmt(data.available)}</span>
        <span><i style={{ background: COLORS.used }} />{fmt(data.used)}</span>
      </div>
    </div>
  );
}

export function Sparkline({ points, width = 220, height = 44 }) {
  const max = Math.max(...points), min = Math.min(...points), span = (max - min) || 1;
  const step = width / (points.length - 1);
  const pts = points.map((p, i) => [+(i * step).toFixed(1), +(height - 4 - ((p - min) / span) * (height - 10)).toFixed(1)]);
  const line = pts.map((p) => p.join(",")).join(" ");
  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img"
      aria-label={`Trend from ${fmt(points[0])} to ${fmt(points[points.length - 1])}`}>
      <polygon points={`0,${height} ${line} ${width},${height}`} fill={COLORS.trend} opacity="0.12" />
      <polyline points={line} fill="none" stroke={COLORS.trend} strokeWidth="2" />
    </svg>
  );
}

export function TrendCard({ name, value, unit, points }) {
  return (
    <div className="trend-card">
      <div className="trend-card__name">{name}</div>
      <div className="trend-card__value">{value} <small>{unit}</small></div>
      <Sparkline points={points} />
    </div>
  );
}

export function DivisionCard({ name, data }) {
  return (
    <div className="div-card">
      <h3>{name}</h3>
      <div style={{ display: "flex", justifyContent: "center" }}><Donut data={data} /></div>
      <div className="div-card__nums">
        <span>Planned<b>{fmt(data.planned)}</b></span>
        <span>Available<b>{fmt(data.available)}</b></span>
        <span>Used<b>{fmt(data.used)}</b></span>
      </div>
    </div>
  );
}
