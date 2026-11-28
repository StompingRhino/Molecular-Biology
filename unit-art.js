// Chalk sketches for the unit headers on the contents page, one per unit, drawn in the unit's colour.
// Each entry is the inside of an SVG with viewBox 0 0 600 180; keep the left ~200 px light (the unit title sits there
// on narrow screens). Classes, styled in book.html:
//   d  a stroke that draws itself in when the unit scrolls into view (--k orders the strokes)
//   t  text or a filled shape that fades in
//   a  faint chalk white instead of the unit colour;  faint  even fainter
// A sketch may add one looping motion after it is drawn: give an element a class and add a .seen .unit-art .NAME
// rule with its keyframes in book.html (see the examples there: swap-a, hop, spin, tilt, breathe, ...).
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const Tx = (x, y, s, size = 24, cls = '', anchor = 'start') => `<text class="t ${cls}" style="--k:${k++}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const C = (cx, cy, r, cls = '') => `<circle class="d ${cls}" pathLength="1" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const reset = s => { k = 0; return s; };

  window.UNIT_ART = [
    // Открытие и строение ДНК: двойная спираль с перекладинами-парами, по одной цепи едет точка.
    (() => {
      const sine = ph => 'M' + Array.from({ length: 69 }, (_, i) => `${230 + i * 5} ${(90 + 42 * Math.sin(i * 5 / 170 * 2 * Math.PI + ph)).toFixed(1)}`).join('L');
      const rungs = Array.from({ length: 16 }, (_, i) => {
        const x = 236 + i * 21, y = 42 * Math.sin((x - 230) / 170 * 2 * Math.PI);
        return P(`M${x} ${(90 + y).toFixed(1)}V${(90 - y).toFixed(1)}`, 'a');
      }).join('');
      return reset(P(sine(0)) + P(sine(Math.PI)) + rungs +
        `<circle class="t ride" r="7" fill="currentColor" stroke="none" style="--k:${k++};offset-path:path('${sine(0)}')"/>` +
        Tx(575, 40, '5′', 22, 'a', 'end') + Tx(575, 160, '3′', 22, 'a', 'end'));
    })(),
    // Репликация у прокариот: вилка — родительская спираль расходится, к каждой старой цепи (мел) пристраивается новая;
    // по лидирующей цепи к вилке раз за разом едет полимераза.
    reset(
      P('M230 82H380C430 82 470 60 575 34', 'a') + P('M230 98H380C430 98 470 120 575 146', 'a') +
      P('M405 92C450 86 490 70 575 52') + P('M405 88C450 94 490 110 575 128') +
      `<circle class="t hop" r="7" fill="currentColor" stroke="none" style="--k:${k++};offset-path:path('M575 52C490 70 450 86 405 92')"/>` +
      Tx(222, 88, '5′', 20, 'a faint', 'end') + Tx(590, 40, '3′', 20, 'a faint') + Tx(590, 152, '5′', 20, 'a faint')),
    // Эукариотическая вилка: линейная хромосома с концами-теломерами и множеством пузырей; ориджины загораются по очереди.
    (() => {
      const eyes = [[255, 305, 20], [335, 405, 30], [430, 465, 13], [495, 560, 26]];
      // Between bubbles the parental duplex (chalk); in a bubble the old strands part (chalk, outside) and each gets a new one (inside).
      const xs = [230, ...eyes.flatMap(([x1, x2]) => [x1, x2]), 575];
      const gaps = Array.from({ length: xs.length / 2 }, (_, i) => `M${xs[2 * i]} 84H${xs[2 * i + 1]}M${xs[2 * i]} 96H${xs[2 * i + 1]}`).join('');
      const arc = (x1, x2, y, dy) => `M${x1} ${y}Q${(x1 + x2) / 2} ${y + dy} ${x2} ${y}`;
      return reset(P(gaps, 'a') + P('M230 76V104', 'a faint') + P('M575 76V104', 'a faint') +
        eyes.map(([x1, x2, h]) => P(arc(x1, x2, 84, -h * 2), 'a') + P(arc(x1, x2, 96, h * 2), 'a') +
          P(arc(x1, x2, 84, -h * 2 + 12)) + P(arc(x1, x2, 96, h * 2 - 12))).join('') +
        eyes.map(([x1, x2], j) => `<circle class="cell" style="--j:${[2, 0, 3, 1][j]}" cx="${(x1 + x2) / 2}" cy="90" r="6" fill="currentColor" stroke="none"/>`).join(''));
    })(),
    // Старт и клеточный цикл: двойное кольцо CMG на ориджине расходится в две стороны, между кольцами раскрывается пузырь.
    reset(
      P('M230 84H310M490 84H575', 'a') + P('M230 96H310M490 96H575', 'a') +
      `<g class="bub">${P('M310 84C345 84 350 52 400 52C450 52 455 84 490 84') + P('M310 96C345 96 350 128 400 128C450 128 455 96 490 96')}</g>` +
      `<ellipse class="t cmgl" style="--k:${k++}" cx="392" cy="90" rx="8" ry="27" stroke-width="4"/>` +
      `<ellipse class="t cmgr" style="--k:${k++}" cx="408" cy="90" rx="8" ry="27" stroke-width="4"/>` +
      Tx(400, 168, 'ori', 20, 'a faint', 'middle')),
    // Концы хромосом: на конце дуплекса — повтор и одноцепочечный 3'-выступ; выступ то тянется прямо, то сворачивается в t-петлю.
    reset(
      P('M230 82H470') + P('M230 98H470', 'a') +
      Tx(222, 88, '5′', 20, 'a faint', 'end') + Tx(222, 104, '3′', 20, 'a faint', 'end') +
      Tx(250, 70, 'TTAGGG TTAGGG', 17, 'a faint') +
      `<g class="tl-a">${P('M470 82H575')}</g>` +
      `<g class="tl-b">${P('M470 82C500 82 540 70 540 50C540 25 515 14 495 18C470 22 458 40 464 58C468 70 440 80 415 83')}${P('M404 76C412 70 432 70 440 76C432 84 412 84 404 76', 'faint')}</g>`),
    // Репарация ДНК: дуплекс с вырезанным повреждением и свежей заплаткой.
    reset(
      P('M230 80H355M455 80H575', 'a') + P('M230 100H575', 'a') +
      P('M355 80H455') +
      P('M365 56Q405 34 445 56', 'faint') +
      P('M355 68V92M455 68V92', 'a faint') +
      Tx(405, 42, 'T=T', 18, 'a faint', 'middle') +
      Tx(405, 134, 'BER · NER · MMR · HR', 17, 'a faint', 'middle')),
  ];
})();
