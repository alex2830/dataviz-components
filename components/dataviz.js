/* InsightDeck — vanilla JS renderers. Each returns an SVG string or fills an element.
   Data model mirrors the dashboard pattern: every budget is Planned / Available / Used. */
(function (global) {
  const COLORS = { planned: "#1d6fb8", available: "#8ec3ec", used: "#3f8fbf", trend: "#12a5c4" };

  function fmt(n) { return n.toLocaleString("en-US"); }

  /* Donut: three-segment budget donut. size in px, stroke width scales. */
  function donutSVG(data, size = 92, stroke = 11) {
    const total = data.planned + data.available + data.used || 1;
    const r = (size - stroke) / 2, c = 2 * Math.PI * r, cx = size / 2;
    let offset = 0;
    const seg = (val, color) => {
      const frac = val / total, len = Math.max(frac * c - 2, 0);
      const s = `<circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}"
        stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cx})" stroke-linecap="butt"/>`;
      offset += frac * c;
      return s;
    };
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img"
      aria-label="Planned ${fmt(data.planned)}, available ${fmt(data.available)}, used ${fmt(data.used)}">
      <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="#edf1f5" stroke-width="${stroke}"/>
      ${seg(data.planned, COLORS.planned)}${seg(data.available, COLORS.available)}${seg(data.used, COLORS.used)}
    </svg>`;
  }

  function donut(el, data, label) {
    el.innerHTML = `${donutSVG(data)}<div class="donut__label">${label || ""}</div>
      <div class="donut__legend">
        <span><i style="background:${COLORS.planned}"></i>${fmt(data.planned)}</span>
        <span><i style="background:${COLORS.available}"></i>${fmt(data.available)}</span>
        <span><i style="background:${COLORS.used}"></i>${fmt(data.used)}</span>
      </div>`;
    el.classList.add("donut");
  }

  /* Sparkline: smooth-ish polyline with soft area fill. points = number[]. */
  function sparklineSVG(points, w = 220, h = 44) {
    const max = Math.max(...points), min = Math.min(...points), span = (max - min) || 1;
    const step = w / (points.length - 1);
    const pts = points.map((p, i) => [+(i * step).toFixed(1), +(h - 4 - ((p - min) / span) * (h - 10)).toFixed(1)]);
    const line = pts.map(p => p.join(",")).join(" ");
    const area = `0,${h} ${line} ${w},${h}`;
    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-label="Trend from ${fmt(points[0])} to ${fmt(points[points.length - 1])}">
      <polygon points="${area}" fill="${COLORS.trend}" opacity="0.12"/>
      <polyline points="${line}" fill="none" stroke="${COLORS.trend}" stroke-width="2"/>
    </svg>`;
  }

  function trendCard(el, { name, value, unit, points }) {
    el.innerHTML = `<div class="trend-card__name">${name}</div>
      <div class="trend-card__value">${value} <small>${unit || ""}</small></div>${sparklineSVG(points)}`;
    el.classList.add("trend-card");
  }

  /* Sortable table: click a header to sort by that column (numeric-aware). */
  function sortableTable(table) {
    const ths = table.querySelectorAll("th");
    ths.forEach((th, col) => th.addEventListener("click", () => {
      const rows = [...table.tBodies[0].rows];
      const dir = th.dataset.dir === "asc" ? -1 : 1;
      th.dataset.dir = dir === 1 ? "asc" : "desc";
      rows.sort((a, b) => {
        const x = a.cells[col].dataset.v ?? a.cells[col].textContent;
        const y = b.cells[col].dataset.v ?? b.cells[col].textContent;
        return (parseFloat(x) - parseFloat(y) || String(x).localeCompare(String(y))) * dir;
      });
      rows.forEach(r => table.tBodies[0].appendChild(r));
    }));
  }

  global.InsightDeck = { donut, donutSVG, sparklineSVG, trendCard, sortableTable, fmt, COLORS };
})(window);
