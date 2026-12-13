// Annual changes (%) from Berkshire Hathaway's 2025 annual report,
// "Berkshire’s Performance vs. the S&P 500", 2006–2025.
(() => {
  const returns = [
    [24.1,28.7,-31.8,2.7,21.4,-4.7,16.8,32.7,27,-12.5,23.4,21.9,2.8,11,2.4,29.6,4,15.8,25.5,10.9],
    [15.8,5.5,-37,26.5,15.1,2.1,16,32.4,13.7,1.4,12,21.8,-4.4,31.5,18.4,28.7,-18.1,26.3,25,17.9]
  ];
  const root = document.querySelector(".history");
  const svg = root.querySelector("svg");
  const buttons = root.querySelectorAll("button");
  const body = root.querySelector("tbody");
  const labels = root.querySelectorAll("b");
  let span = 20;

  function plot() {
    const series = returns.map(rates => {
      const values = [100];
      for (const rate of rates.slice(-span)) values.push(values.at(-1) * (1 + rate / 100));
      return values;
    });
    const w = Math.max(220, svg.clientWidth);
    const h = w < 500 ? 215 : 280;
    const max = Math.ceil(Math.max(...series.flat()) / 100) * 100;
    const x = i => 37 + (w - 58) * i / span;
    const y = v => h - 30 - (h - 48) * v / max;
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.replaceChildren();
    function draw(tag, attrs, label) {
      const el = document.createElementNS(svg.namespaceURI, tag);
      for (const key in attrs) el.setAttribute(key, attrs[key]);
      if (label !== undefined) el.textContent = label;
      svg.append(el);
    }
    for (let tick = 0; tick <= max; tick += max > 500 ? 200 : 100) {
      draw("line", {x1:x(0), x2:x(span), y1:y(tick), y2:y(tick), stroke:"var(--hairline)"});
      draw("text", {x:1, y:y(tick)+4}, tick);
    }
    body.replaceChildren();
    for (let i = 0; i <= span; i++) {
      const year = 2025 - span + i;
      if (i % (w < 355 ? span : span / 5) === 0)
        draw("text", {x:x(i), y:h-7, "text-anchor":"middle"}, year);
      const row = body.insertRow();
      for (const value of [year, ...series.map(s => s[i].toFixed(1))])
        row.insertCell().textContent = value;
    }
    series.forEach((s,k) => {
      const color = k ? "var(--series-2)" : "var(--accent)";
      labels[k].textContent = s.at(-1).toFixed(1);
      draw("polyline", {points:s.map((v,i) => x(i)+","+y(v)).join(" "), fill:"none",
        stroke:color, "stroke-width":3, "stroke-dasharray":k ? "7 4" : "none"});
      draw("circle", {cx:x(span), cy:y(s.at(-1)), r:4, fill:color});
    });
  }
  buttons.forEach(btn => btn.addEventListener("click", () => {
    span = Number(btn.dataset.span);
    buttons.forEach(b => b.setAttribute("aria-pressed", String(btn === b)));
    plot();
  }));
  plot();
  window.addEventListener("resize", plot);
})();
