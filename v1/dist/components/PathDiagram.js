// One set of marks tells the whole path: loose ideas, a pattern in the data, a finished paper.
// draw(p) is a pure function of progress (0 = ideas, 1 = pattern, 2 = paper), so scrolling back always matches scrolling down.
const React = window.React;
const {
  useRef,
  useLayoutEffect
} = React;
const {
  gsap,
  ScrollTrigger
} = window;
const mix = (a, b, t) => a + (b - a) * t;
const clamp = t => Math.max(0, Math.min(1, t));
const ease = t => t * t * (3 - 2 * t);
const noise = i => {
  const n = Math.sin(i * 127.1) * 43758.5453;
  return n - Math.floor(n);
};
const dot = (x, y, r) => [x - r, y - r, r * 2, r * 2];
const rows = [[128, 262], [147, 250], [166, 262], [185, 170], [352, 262], [371, 244], [390, 262], [409, 256], [428, 262], [447, 130]];
const marks = [];
for (let i = 0; i < 28; i++) {
  const angle = (i + 1) * 2.39996 + noise(i) * .3,
    radius = 47 * Math.sqrt(i + 3) + noise(i + 40) * 10;
  const ideas = dot(300 + Math.cos(angle) * radius, 280 + Math.sin(angle) * radius * .93, 4.5 + noise(i + 80) * 5.5);
  const x = 128 + i * 13.6,
    rise = 430 - (x - 110) * .72;
  const pattern = dot(x, rise + (noise(i + 7) - .5) * 92, 6.5);
  let paper;
  // Low points become the lower paragraph, middle points stay in the figure, high points become the upper paragraph.
  if (i < 12 || i >= 20) {
    const [y, width] = rows[i < 12 ? 9 - Math.floor(i / 2) : 3 - Math.floor((i - 20) / 2)],
      split = width * .55;
    paper = i % 2 ? [169 + split - 6, y, width - split + 6, 6] : [169, y, split, 6];
  } else {
    const k = i - 12;
    paper = dot(204 + k * 27, 309 - k * 9.5 + (noise(i + 7) - .5) * 22, 3.5);
  }
  marks.push([ideas, pattern, paper]);
}
const question = [dot(300, 280, 13), dot(330, 271.6, 11), [169, 88, 180, 14]];
const axes = [[92, 96, 470, 520], [92, 96, 470, 520], [186, 218, 322, 418]];
const trend = [[112, 428.6, 112, 428.6], [112, 428.6, 500, 149.2], [196, 312, 406, 234]];
const between = (states, p, delay = 0) => {
  const step = p < 1 ? 0 : 1,
    t = ease(clamp((clamp(p - step) - delay) / (1 - .3)));
  return states[step].map((v, i) => mix(v, states[step + 1][i], t));
};
const place = (node, [x, y, w, h]) => {
  node.setAttribute('x', x.toFixed(2));
  node.setAttribute('y', y.toFixed(2));
  node.setAttribute('width', w.toFixed(2));
  node.setAttribute('height', h.toFixed(2));
  node.setAttribute('rx', (Math.min(w, h) / 2).toFixed(2));
};
function draw(svg, p) {
  const find = name => svg.querySelector('.path-' + name);
  svg.querySelectorAll('.path-mark').forEach((node, i) => place(node, between(marks[i], p, i / 28 * .3)));
  place(find('question'), between(question, p, .1));
  const ring = clamp(p * 2.2);
  find('rings').setAttribute('opacity', 1 - ring);
  const [ax, ay, by, bx] = between(axes, p, .1);
  find('axes').setAttribute('d', `M${ax} ${ay}V${by}H${bx}`);
  find('axes').setAttribute('opacity', clamp((p - .35) * 2.5));
  const [x1, y1, x2, y2] = between(trend, p, p < 1 ? .3 : .1);
  const line = find('trend');
  line.setAttribute('d', `M${x1} ${y1}L${x2} ${y2}`);
  line.setAttribute('opacity', clamp((p - .35) * 8));
  line.setAttribute('stroke-width', mix(5, 3, clamp(p - 1)));
  const sheet = ease(clamp((p - 1.15) / .6));
  find('sheet').setAttribute('opacity', sheet);
  find('sheet').setAttribute('transform', `translate(0 ${((1 - sheet) * 28).toFixed(2)})`);
}
export default function PathDiagram({
  reduced
}) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const svg = ref.current,
      state = {
        p: 0
      };
    draw(svg, 0);
    const items = [...svg.closest('.path').querySelectorAll('.path-step')],
      progress = [0, 0];
    const move = () => {
      const target = progress[0] + progress[1];
      if (reduced) {
        draw(svg, Math.round(target));
        return;
      }
      gsap.to(state, {
        p: target,
        duration: .45,
        ease: 'power2.out',
        overwrite: true,
        onUpdate: () => draw(svg, state.p)
      });
    };
    const triggers = items.slice(1).map((item, i) => ScrollTrigger.create({
      trigger: item.firstElementChild,
      start: 'top 96%',
      end: 'top 48%',
      onUpdate: self => {
        progress[i] = self.progress;
        move();
      },
      onRefresh: self => {
        progress[i] = self.progress;
        move();
      }
    }));
    return () => {
      triggers.forEach(t => t.kill());
      gsap.killTweensOf(state);
    };
  }, [reduced]);
  return /*#__PURE__*/React.createElement("svg", {
    ref: ref,
    className: "path-diagram",
    viewBox: "0 0 600 560",
    "aria-hidden": "true",
    focusable: "false"
  }, /*#__PURE__*/React.createElement("rect", {
    className: "path-sheet",
    x: "130",
    y: "46",
    width: "340",
    height: "468",
    rx: "6"
  }), /*#__PURE__*/React.createElement("g", {
    className: "path-rings"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "300",
    cy: "280",
    r: "34"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "300",
    cy: "280",
    r: "50"
  })), /*#__PURE__*/React.createElement("path", {
    className: "path-axes"
  }), marks.map((_, i) => /*#__PURE__*/React.createElement("rect", {
    key: i,
    className: "path-mark"
  })), /*#__PURE__*/React.createElement("path", {
    className: "path-trend"
  }), /*#__PURE__*/React.createElement("rect", {
    className: "path-question"
  }));
}
