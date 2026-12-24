// Three full-screen panels stack as you scroll (native sticky, smoothed by Lenis).
// Each panel carries the thing a student works with, and it opens as the panel arrives (GSAP ScrollTrigger drives --open).
// The stacking idea follows React Bits' ScrollStack; this is an original, lighter implementation.
import { links } from '../content.js';
const React = window.React;
const {
  useRef,
  useLayoutEffect
} = React;
const {
  gsap
} = window;
function Notebook() {
  return /*#__PURE__*/React.createElement("div", {
    className: "thing",
    role: "img",
    "aria-label": "Illustration of an open research notebook with a drawing of neurons and a question to investigate"
  }, /*#__PURE__*/React.createElement("div", {
    className: "book"
  }, /*#__PURE__*/React.createElement("div", {
    className: "book-page"
  }, /*#__PURE__*/React.createElement("p", {
    className: "hand"
  }, "How does sleep shape memory?"), /*#__PURE__*/React.createElement("p", null, "Start with curiosity. Refine an idea into a question you can investigate.")), /*#__PURE__*/React.createElement("div", {
    className: "book-cover"
  }, /*#__PURE__*/React.createElement("div", {
    className: "book-front"
  }, /*#__PURE__*/React.createElement("span", null, "Research notes")), /*#__PURE__*/React.createElement("div", {
    className: "book-inside"
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/cajal.jpg",
    alt: "",
    loading: "lazy",
    decoding: "async"
  }), /*#__PURE__*/React.createElement("small", null, "Purkinje neurons, Ram\xF3n y Cajal, 1899")))));
}
function Board() {
  return /*#__PURE__*/React.createElement("div", {
    className: "thing",
    role: "img",
    "aria-label": "Illustration of a three-panel science fair board about water quality and ecosystems"
  }, /*#__PURE__*/React.createElement("div", {
    className: "board"
  }, /*#__PURE__*/React.createElement("div", {
    className: "board-centre"
  }, /*#__PURE__*/React.createElement("h4", null, "How does water quality shape ecosystems?"), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 200 120",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M14 6V106H194",
    fill: "none",
    stroke: "#031634",
    strokeWidth: "2.5"
  }), [[30, 34], [62, 52], [94, 46], [126, 74], [158, 90]].map(([x, h], i) => /*#__PURE__*/React.createElement("rect", {
    key: x,
    x: x,
    y: 105 - h,
    width: "20",
    height: h,
    fill: i === 4 ? '#cdb380' : '#1c2d49'
  })))), /*#__PURE__*/React.createElement("div", {
    className: "board-wing board-left"
  }, /*#__PURE__*/React.createElement("div", {
    className: "board-face"
  }, /*#__PURE__*/React.createElement("h5", null, "Question"), /*#__PURE__*/React.createElement("p", null, "What do you want to understand?"), /*#__PURE__*/React.createElement("h5", null, "Method"), /*#__PURE__*/React.createElement("p", null, "Compare public water-quality reports with published ecology research.")), /*#__PURE__*/React.createElement("div", {
    className: "board-back"
  })), /*#__PURE__*/React.createElement("div", {
    className: "board-wing board-right"
  }, /*#__PURE__*/React.createElement("div", {
    className: "board-face"
  }, /*#__PURE__*/React.createElement("h5", null, "Evidence"), /*#__PURE__*/React.createElement("p", null, "What does the evidence tell you?"), /*#__PURE__*/React.createElement("h5", null, "Findings"), /*#__PURE__*/React.createElement("p", null, "Share your reasoning, results, and next questions.")), /*#__PURE__*/React.createElement("div", {
    className: "board-back"
  }))));
}
function Paper() {
  return /*#__PURE__*/React.createElement("div", {
    className: "thing",
    role: "img",
    "aria-label": "Illustration of a research paper with an 1854 London map as its figure"
  }, /*#__PURE__*/React.createElement("div", {
    className: "paper"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sheet sheet-3"
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet sheet-2"
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet sheet-1"
  }, /*#__PURE__*/React.createElement("h4", null, "How does place influence health?"), /*#__PURE__*/React.createElement("div", {
    className: "sheet-columns"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", null, "Abstract"), /*#__PURE__*/React.createElement("i", {
    className: "lines"
  }), /*#__PURE__*/React.createElement("h5", null, "Methods"), /*#__PURE__*/React.createElement("i", {
    className: "lines lines-short"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "assets/snow-map.jpg",
    alt: "",
    loading: "lazy",
    decoding: "async"
  }), /*#__PURE__*/React.createElement("small", null, "Figure 1. London, 1854. John Snow"), /*#__PURE__*/React.createElement("i", {
    className: "lines lines-short"
  }))))));
}
const things = [Notebook, Board, Paper];
export default function ProgramStack({
  tracks,
  reduced
}) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const phone = innerWidth < 901;
      const marks = gsap.utils.toArray('.stack-mark'),
        panels = gsap.utils.toArray('.stack-panel');
      panels.forEach((panel, i) => {
        gsap.fromTo(panel.querySelector('.thing'), {
          '--open': 0
        }, {
          '--open': 1,
          ease: 'power1.inOut',
          scrollTrigger: {
            trigger: marks[i],
            start: phone ? 'top 100%' : i ? 'top 62%' : 'top 72%',
            end: phone ? 'top 25%' : i ? 'top 0%' : 'top 2%',
            scrub: .5
          }
        });
        // The covered panel settles back so the new one reads as arriving on top.
        if (i < panels.length - 1) gsap.to(panel.querySelector('.stack-inner'), {
          scale: .93,
          ease: 'none',
          scrollTrigger: {
            trigger: marks[i + 1],
            start: 'top bottom',
            end: 'top top',
            scrub: true
          }
        });
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);
  return /*#__PURE__*/React.createElement("div", {
    className: "stack",
    ref: ref
  }, tracks.map((t, i) => {
    const Thing = things[i];
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: t.id
    }, /*#__PURE__*/React.createElement("div", {
      className: "stack-mark",
      "aria-hidden": "true"
    }), /*#__PURE__*/React.createElement("article", {
      className: 'stack-panel' + (i === 1 ? ' stack-dark' : '')
    }, /*#__PURE__*/React.createElement("div", {
      className: "shell stack-inner"
    }, /*#__PURE__*/React.createElement("div", {
      className: "stack-text"
    }, /*#__PURE__*/React.createElement("h3", null, t.name), /*#__PURE__*/React.createElement("p", {
      className: "stack-lead"
    }, t.desc), /*#__PURE__*/React.createElement("ul", null, t.outcomes.map(o => /*#__PURE__*/React.createElement("li", {
      key: o
    }, o))), /*#__PURE__*/React.createElement("p", {
      className: "stack-meta"
    }, t.meta), /*#__PURE__*/React.createElement("a", {
      className: "text-link",
      href: links.services,
      "aria-label": t.name + ': program details'
    }, "Program details")), /*#__PURE__*/React.createElement(Thing, null))));
  }), /*#__PURE__*/React.createElement("div", {
    className: "stack-hold",
    "aria-hidden": "true"
  }));
}
