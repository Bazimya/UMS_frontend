// Geometry for the SVG donut (pure so it can be tested). Returns arcs as stroke-dasharray values on a circle of radius r.
export function donutArcs(segments, r = 40) {
  const total = segments.reduce((a, s) => a + s.value, 0);
  const c = 2 * Math.PI * r;
  let offset = 0;
  return segments.filter((s) => s.value > 0 && total > 0).map((s) => {
    const len = (s.value / total) * c;
    const arc = { ...s, dash: `${len} ${c - len}`, offset: -offset, pct: Math.round((s.value / total) * 100) };
    offset += len;
    return arc;
  });
}
