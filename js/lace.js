/* 레이스 다이어리 ─ 글 길이에 따라 칸이 커지고, 전체 비율(기본 4:3)은 그대로 유지됩니다.
 * 소재: assets/lace/ (흰 배경을 투명하게 바꿔 선형 번처럼 배경에 스며들게 만든 이미지)
 */
(() => {
  /** 'YYYY-MM-DD' 를 1일째로 세어 오늘이 며칠째인지. 끝의 숫자를 바꿔 넣음 */
  function withDays(text, date) {
    const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(date || '');
    if (!m) return text;
    const now = new Date();
    const n = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(+m[1], m[2] - 1, +m[3])) / 864e5) + 1;
    return /\d+\s*$/.test(text) ? text.replace(/\d+\s*$/, n) : `${text} ${n}`;
  }

  /** 물결(픽셀) 테두리와 점선을 칸 크기에 딱 맞게 그림. 무늬가 중간에 잘리지 않도록 간격을 나눔 */
  function drawFrame(cv, color, dash) {
    const W = cv.offsetWidth, H = cv.offsetHeight, R = 2, u = 4;
    if (!W || !H) return;
    cv.width = W * R; cv.height = H * R;
    const x = cv.getContext('2d');
    x.scale(R, R);
    x.fillStyle = color;
    const edge = (len, put) => { // put(시작, 끝, 안쪽으로 들어간 칸 수)
      const from = 5 * u, n = Math.max(1, Math.round((len - from * 2) / (7 * u))), p = (len - from * 2) / n;
      let at = 3 * u;
      for (let i = 0; i < n; i++) {
        const c = Math.round(from + (i + 0.5) * p);
        put(at, c - 1.5 * u, 0);
        put(c - 1.5 * u, c - 0.5 * u, 1); put(c - 0.5 * u, c + 0.5 * u, 2); put(c + 0.5 * u, c + 1.5 * u, 1);
        at = c + 1.5 * u;
      }
      put(at, len - 3 * u, 0);
    };
    edge(W, (a, b, d) => { x.fillRect(a, d * u, b - a, u); x.fillRect(a, H - (d + 1) * u, b - a, u); });
    edge(H, (a, b, d) => { x.fillRect(d * u, a, u, b - a); x.fillRect(W - (d + 1) * u, a, u, b - a); });
    for (const [i, j] of [[1, 2], [2, 1]]) for (const cx of [i * u, W - (i + 1) * u]) for (const cy of [j * u, H - (j + 1) * u]) x.fillRect(cx, cy, u, u);

    const g = 28, r = 12, a = g, b = g, c = W - g, d = H - g;
    x.strokeStyle = dash; x.lineWidth = 3; x.setLineDash([9, 8]);
    x.beginPath(); x.moveTo(a + r, b);
    x.arcTo(c, b, c, d, r); x.arcTo(c, d, a, d, r); x.arcTo(a, d, a, b, r); x.arcTo(a, b, c, b, r);
    x.closePath(); x.stroke();
  }

  /** 글씨를 낮은 해상도로 그린 뒤 늘려서 살짝 흐리게 보이게 함 (blur 필터는 사파리·저장 라이브러리에서 안 됨) */
  const SOFT = 0.95;      // 작을수록 더 흐림
  const SOFT_ALPHA = 0.78; // 작을수록 더 연함 (사진 이름)
  const TAG_ALPHA = 0.55;  // 디데이 글씨
  function softText(node, res) {
    const cv = node.querySelector('canvas'), pad = 6;
    const W = node.offsetWidth + pad * 2, H = node.offsetHeight + pad * 2;
    if (W <= pad * 2) return;
    const cs = getComputedStyle(node), ls = parseFloat(cs.letterSpacing) || 0;
    cv.width = Math.ceil(W * res); cv.height = Math.ceil(H * res);
    cv.style.cssText = `left:${-pad}px;top:${-pad}px;width:${W}px;height:${H}px`;
    const x = cv.getContext('2d');
    x.scale(cv.width / W, cv.height / H);
    x.font = `${cs.fontSize} ${cs.fontFamily}`;
    x.textBaseline = 'middle';
    x.fillStyle = getComputedStyle(node.parentNode).color;
    x.globalAlpha = node.closest('.lc-tag') ? TAG_ALPHA : SOFT_ALPHA;
    const chars = [...node.textContent].map((c) => [c, x.measureText(c).width + ls]);
    let at = (W - chars.reduce((n, c) => n + c[1], -ls)) / 2;
    for (const [c, w] of chars) { x.fillText(c, at, H / 2); at += w; }
  }

  /** sweetheart 세 칸 장식: 누끼 이미지를 고른 색으로 물들이고 칸 안을 희게 채움 */
  const sweet = new Image();
  sweet.onload = () => window.dispatchEvent(new Event('design-asset'));
  sweet.src = 'assets/lace/sweetheart.png';
  function drawSweet(cv, color) {
    if (!sweet.naturalWidth) return;
    const W = cv.width = sweet.naturalWidth, H = cv.height = sweet.naturalHeight;
    const x = cv.getContext('2d');
    x.drawImage(sweet, 0, 0);
    x.globalCompositeOperation = 'source-in';
    x.fillStyle = color;
    x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'destination-over';
    x.fillStyle = 'rgba(255,255,255,.85)';
    for (const [l, r] of [[0.006, 0.329], [0.336, 0.664], [0.671, 0.993]]) {
      const a = l * W, b = 0.022 * H, c = r * W, d = 0.965 * H, q = 0.06 * H;
      x.beginPath(); x.moveTo(a + q, b);
      x.arcTo(c, b, c, d, q); x.arcTo(c, d, a, d, q); x.arcTo(a, d, a, b, q); x.arcTo(a, b, c, b, q);
      x.fill();
    }
  }

  const D = '디데이', P = '아이콘 사진', C = '꾸밈 · 색';
  const items = [['girls', 'Girls'], ['game', 'game ♪'], ['kitty', 'kitty'], ['diary', 'secret diary']];
  const T = { font: 'Galmuri11', weight: 400, color: '#6F676D', ls: -0.06 };

  window.DESIGNS.unshift({
    id: 'lace',
    name: '레이스 다이어리',
    desc: '글이 길어지면 칸도 같이 커져요',
    bg: '#FEFAFB',
    wide: true,
    minK: 0.93, // 글이 짧을 때 캔버스를 어디까지 줄일지 (작을수록 칸이 작고 장식이 큼)
    preset: {
      ratio: '4:3',
      type: {
        body: { ...T, size: 30, lh: 1.85, align: 'left' },
        title: { ...T, size: 21, lh: 1.5, align: 'right' },
        author: { ...T, color: '#A89DA4', size: 21, lh: 1.5, align: 'right' },
      },
      layout: { padOut: 40, padIn: 34, gap: 26, v: 'center' },
    },
    fields: [
      { group: D, key: 'sweetC', type: 'color', label: 'sweetheart 색', default: '#A8979F' },
      { group: D, key: 'd1', type: 'text', label: '첫 번째 디데이', default: '세현 ♥ + 289' },
      { group: D, key: 'd1date', type: 'date', label: '시작한 날 (1일째, 숫자는 매일 자동으로 바뀌어요)', default: '2026-03-09' },
      { group: D, key: 'd1c', type: 'color', label: '글자색', default: '#8CCBB5' },
      { group: D, key: 'd2', type: 'text', label: '두 번째 디데이', default: '한결 ♥ + 174' },
      { group: D, key: 'd2date', type: 'date', label: '시작한 날 (1일째, 숫자는 매일 자동으로 바뀌어요)', default: '2026-07-02' },
      { group: D, key: 'd2c', type: 'color', label: '글자색', default: '#7B747A' },
      { group: P, key: 'burn', type: 'toggle', label: '사진 바탕 없애기 (도트가 비쳐 보여요)', default: false },
      ...items.flatMap(([k, cap], i) => [
        { group: P, key: k, type: 'image', label: `사진 ${i + 1}`, default: `assets/lace/icon-${k}.jpg`, burn: true },
        { group: P, key: k + 'T', type: 'text', label: `사진 ${i + 1} 이름`, default: cap },
      ]),
      { group: P, key: 'sep', type: 'text', label: '사진 1과 2 사이 기호', default: ':' },
      { group: C, key: 'dots', type: 'toggle', label: '도트 무늬', default: true },
      { group: C, key: 'edge', type: 'toggle', label: '위아래 레이스', default: true },
      { group: C, key: 'frame', type: 'color', label: '물결 테두리', default: '#E8DEE3' },
      { group: C, key: 'dash', type: 'color', label: '점선', default: '#F7D2E2' },
      { group: C, key: 'cap', type: 'color', label: '사진 이름', default: '#6F676D' },
    ],
    render: ({ body, credit, creditPos, f, esc }) => {
      const soft = (t) => (t ? `<span class="lc-soft">${esc(t)}<canvas></canvas></span>` : '');
      const tag = (n) => (f[n].trim() ? `<div class="lc-tag" style="color:var(--f-${n}c)">${soft(withDays(f[n], f[n + 'date']))}</div>` : '');
      return `
      ${f.dots ? '<div class="lc-dots"></div>' : ''}
      ${f.edge ? '<div class="lc-edge top"></div><div class="lc-edge bottom"></div>' : ''}
      <div class="d-lace">
        <div class="lc-side">
          <canvas class="lc-sweet"></canvas>
          <div class="lc-tags">${tag('d1')}${tag('d2')}</div>
          <div class="lc-ribbon"></div>
        </div>
          <div class="lc-box">
            <canvas class="lc-frame"></canvas>
            <div class="lc-text">${body}${creditPos === 'after' ? credit : ''}</div>
            ${creditPos === 'bottom' && credit ? `<div class="lc-foot">${credit}</div>` : ''}
          </div>
          <div class="lc-icons">${items.map(([k], i) => `
            ${i ? `<div class="lc-gap">${i === 1 ? soft(f.sep) : ''}</div>` : ''}
            <div class="lc-item">
              <div class="lc-pic ${f.burn ? 'clear' : ''}" style="background-image:${f.burn ? '' : 'linear-gradient(rgba(246,212,224,.1),rgba(246,212,224,.1)),'}var(--f-${k})"></div>
              <div class="lc-cap">${soft(f[k + 'T'])}</div>
            </div>`).join('')}
          </div>
      </div>`;
    },
    // 칸 크기가 정해진 뒤 테두리를 그림
    after: (card) => {
      const cs = getComputedStyle(card);
      drawFrame(card.querySelector('.lc-frame'), cs.getPropertyValue('--f-frame'), cs.getPropertyValue('--f-dash'));
      drawSweet(card.querySelector('.lc-sweet'), cs.getPropertyValue('--f-sweetC'));
      const u = parseFloat(cs.getPropertyValue('--u')) || 1;
      card.querySelectorAll('.lc-soft').forEach((n) => softText(n, SOFT / u));
    },
  });
})();
