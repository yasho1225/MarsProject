function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
import { Lenis } from './vendor/lenis/lenis.js';
import AnimatedContent from './components/AnimatedContent.js';
import { links, tracks, steps, fields, faqs } from './content.js';
const React = window.React;
const {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useMemo
} = React;
const {
  gsap,
  ScrollTrigger
} = window;
gsap.registerPlugin(ScrollTrigger);
let refreshFrame = 0;
const refreshLayout = () => {
  if (refreshFrame) return;
  refreshFrame = requestAnimationFrame(() => {
    refreshFrame = 0;
    ScrollTrigger.refresh();
  });
};
const navigation = [['Programs', '#programs'], ['Explore', '#explore'], ['Mission', '#mission'], ['Research fields', '#mentors'], ['FAQs', '#faq'], ['Get involved', '#involved']];
const topics = [{
  name: 'Neuroscience',
  query: 'neuroscience',
  question: 'How does sleep shape memory?',
  note: 'Compare findings from published neuroscience studies.',
  file: 'cajal.jpg',
  alt: 'Santiago Ramón y Cajal’s ink drawing of branching Purkinje neurons on aged paper',
  title: 'Purkinje neurons, 1899',
  credit: 'Santiago Ramón y Cajal · Public domain',
  source: 'https://commons.wikimedia.org/wiki/File:PurkinjeCell.jpg'
}, {
  name: 'Public health',
  query: 'public health',
  question: 'How does place influence health?',
  note: 'Start with public community-health reports and published statistics.',
  file: 'snow-map.jpg',
  alt: 'Historical London cholera map showing streets and marked locations',
  title: 'London cholera map, 1854',
  credit: 'John Snow · Public domain',
  source: 'https://commons.wikimedia.org/wiki/File:Snow-cholera-map.jpg'
}, {
  name: 'Environment',
  query: 'environmental',
  question: 'How does water quality shape ecosystems?',
  note: 'Compare public water-quality reports with published ecology research.',
  file: 'diatoms.jpg',
  alt: 'Microscopic photograph of diverse diatoms with intricate silica structures',
  title: 'Diatoms under a microscope, 1983',
  credit: 'Gordon T. Taylor / NOAA · US public domain',
  source: 'https://commons.wikimedia.org/wiki/File:Diatoms_through_the_microscope.jpg'
}];
const normalize = text => text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const filterFields = query => {
  const q = normalize(query);
  return fields.filter(m => q.split(' ').filter(Boolean).every(t => normalize(m.join(' ')).includes({
    brain: 'neuroscience',
    environment: 'environmental'
  }[t] || t)));
};
const useMedia = query => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    media.addEventListener('change', update);
    update();
    return () => media.removeEventListener('change', update);
  }, [query]);
  return matches;
};
const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');
const reveal = {
  distance: 12,
  initialOpacity: 1,
  duration: .55,
  threshold: .12,
  ease: 'power3.out'
};
function Button({
  href,
  children,
  style = 'primary',
  className = '',
  label
}) {
  return /*#__PURE__*/React.createElement("a", {
    className: 'button ' + (style === 'light' ? 'light-button' : style === 'outline' ? 'outline' : '') + ' ' + className,
    href: href,
    "aria-label": label
  }, children);
}
function Brand() {
  return /*#__PURE__*/React.createElement("a", {
    href: "#top",
    className: "brand",
    "aria-label": "Project MARS design concept home"
  }, /*#__PURE__*/React.createElement("span", {
    className: "brand-mark",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("span", {
    className: "brand-word"
  }, "PROJECT ", /*#__PURE__*/React.createElement("b", null, "MARS", /*#__PURE__*/React.createElement("span", null, "."))));
}
function MotionSystem() {
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const hash = location.hash;
    if (!hash || hash === '#top') return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({
          behavior: 'instant',
          block: 'start'
        });
        ScrollTrigger.refresh();
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  useLayoutEffect(() => {
    let lenis = null,
      tick = null,
      disposed = false;
    if (!reduced) {
      lenis = new Lenis({
        lerp: .105,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: false,
        anchors: false
      });
      lenis.on('scroll', () => ScrollTrigger.update());
      tick = time => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
    }
    const go = e => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const hash = a.getAttribute('href'),
        target = document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      const header = document.querySelector('.header');
      const offset = header && ['sticky', 'fixed'].includes(getComputedStyle(header).position) ? header.offsetHeight : 0;
      const focus = () => {
        const destination = hash === '#top' ? document.getElementById('hero-title') : target.matches('main') ? target : target.querySelector('h1,h2') || target;
        if (!destination.hasAttribute('tabindex')) destination.tabIndex = -1;
        destination.focus({
          preventScroll: true
        });
      };
      if (location.hash !== hash) history.pushState(null, '', hash);
      if (hash === '#main' || e.detail === 0 || reduced || !lenis) {
        target.scrollIntoView({
          behavior: 'instant',
          block: 'start'
        });
        focus();
      } else {
        const destination = hash === '#top' ? 0 : Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset);
        lenis.resize();
        lenis.scrollTo(destination, {
          duration: .62,
          easing: t => 1 - (1 - t) ** 3,
          force: true,
          onComplete: focus
        });
      }
    };
    document.addEventListener('click', go);
    document.fonts?.ready.then(() => {
      if (!disposed) ScrollTrigger.refresh();
    });
    return () => {
      disposed = true;
      document.removeEventListener('click', go);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, [reduced]);
  return null;
}
function Header() {
  const [open, setOpen] = useState(false),
    [current, setCurrent] = useState(''),
    [away, setAway] = useState(false);
  const control = useRef(null),
    header = useRef(null);
  const mobile = useMedia('(max-width:1120px)'),
    reduced = useReducedMotion();
  useEffect(() => {
    if (!mobile) setOpen(false);
  }, [mobile]);
  useEffect(() => {
    let pending = false;
    const update = () => {
      pending = false;
      const top = header.current?.offsetHeight || 80;
      let active = '';
      for (const [, hash] of navigation) {
        const el = document.querySelector(hash);
        if (el && el.getBoundingClientRect().top <= top + 130) active = hash;
      }
      setCurrent(active);
      setAway(window.scrollY > document.querySelector('.hero').offsetHeight * .83);
    };
    const handle = () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', handle, {
      passive: true
    });
    window.addEventListener('resize', handle);
    return () => {
      window.removeEventListener('scroll', handle);
      window.removeEventListener('resize', handle);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = e => {
      if (e.key === 'Escape') {
        setOpen(false);
        control.current?.focus();
      }
    };
    const outside = e => {
      if (!header.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', esc);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', esc);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open]);
  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => gsap.fromTo('.reading-progress', {
      scaleX: 0
    }, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true
      }
    }), header);
    return () => ctx.revert();
  }, [reduced]);
  return /*#__PURE__*/React.createElement("header", {
    className: 'header ' + (away ? 'header-light' : ''),
    ref: header,
    onBlur: e => {
      if (open && e.relatedTarget && !header.current?.contains(e.relatedTarget)) setOpen(false);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "nav shell"
  }, /*#__PURE__*/React.createElement(Brand, null), /*#__PURE__*/React.createElement("button", {
    ref: control,
    className: "menu-toggle",
    "aria-expanded": open,
    "aria-label": open ? "Close menu" : "Open menu",
    "aria-controls": "navigation",
    type: "button",
    onClick: () => setOpen(o => !o)
  }, /*#__PURE__*/React.createElement("span", null, "Menu"), /*#__PURE__*/React.createElement("span", {
    className: "hamburger",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null))), /*#__PURE__*/React.createElement("nav", {
    id: "navigation",
    className: open ? 'open' : '',
    "aria-label": "Main navigation"
  }, navigation.map(([label, href]) => /*#__PURE__*/React.createElement("a", {
    key: href,
    href: href,
    "aria-current": current === href ? 'location' : undefined,
    onClick: () => setOpen(false)
  }, label)), /*#__PURE__*/React.createElement("a", {
    className: "mobile-apply",
    href: links.student
  }, "Apply on official site")), /*#__PURE__*/React.createElement(Button, {
    className: "nav-apply button-small",
    href: links.student,
    style: "light",
    label: "Apply through the official Project MARS website"
  }, "Apply")), /*#__PURE__*/React.createElement("div", {
    className: "reading-progress",
    "aria-hidden": "true"
  }));
}
function Hero() {
  const ref = useRef(null),
    reduced = useReducedMotion();
  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.timeline({
        defaults: {
          ease: 'power3.out'
        }
      }).from('.hero-title-line', {
        y: 36,
        duration: .85,
        stagger: .135
      }, 0).from('.hero-summary,.hero-actions,.hero-reassurance', {
        y: 12,
        opacity: .82,
        stagger: .09,
        duration: .6
      }, .26).from('.hero-image', {
        scale: 1.05,
        duration: 1.2,
        ease: 'power2.out'
      }, 0);
      gsap.to('.hero-image', {
        yPercent: 8,
        scale: 1.105,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-scene',
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });
      gsap.to('.hero-aperture', {
        y: -24,
        scale: .94,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-scene',
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);
  return /*#__PURE__*/React.createElement("section", {
    ref: ref,
    className: "hero",
    "aria-labelledby": "hero-title"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-scene"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell hero-primary"
  }, /*#__PURE__*/React.createElement("p", {
    className: "concept-note"
  }, /*#__PURE__*/React.createElement("a", {
    href: "site-notes.html"
  }, "Independent design preview"), " \xB7 ", /*#__PURE__*/React.createElement("a", {
    href: links.official
  }, "Official MARS site")), /*#__PURE__*/React.createElement("h1", {
    id: "hero-title"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hero-title-window"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hero-title-line"
  }, "Real research.")), /*#__PURE__*/React.createElement("span", {
    className: "hero-title-window"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hero-title-line hero-serif"
  }, "Before college."))), /*#__PURE__*/React.createElement("p", {
    className: "hero-summary"
  }, "Project MARS offers free one-on-one virtual STEM research mentorship for high school students. Learn how research works, develop a project, and share your findings."), /*#__PURE__*/React.createElement("div", {
    className: "hero-actions"
  }, /*#__PURE__*/React.createElement(Button, {
    href: "#programs",
    style: "light"
  }, "Explore research programs"), /*#__PURE__*/React.createElement("a", {
    className: "text-link",
    href: links.student
  }, "Apply on official site")), /*#__PURE__*/React.createElement("p", {
    className: "hero-reassurance"
  }, "No prior research experience required.")), /*#__PURE__*/React.createElement("figure", {
    className: "hero-photo"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-lens"
  }, /*#__PURE__*/React.createElement("img", {
    className: "hero-image",
    src: "assets/diatoms.jpg",
    width: "1100",
    height: "722",
    alt: "Magnified diatoms with intricate silica shells",
    fetchPriority: "high"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hero-film",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hero-aperture",
    "aria-hidden": "true"
  })), /*#__PURE__*/React.createElement("figcaption", {
    className: "hero-credit"
  }, /*#__PURE__*/React.createElement("span", null, "Diatoms \xB7 microscopy archive, 1983"), /*#__PURE__*/React.createElement("a", {
    href: "https://commons.wikimedia.org/wiki/File:Diatoms_through_the_microscope.jpg"
  }, "Gordon T. Taylor / NOAA \xB7 US public domain")))), /*#__PURE__*/React.createElement("div", {
    className: "impact-band"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell impact-layout"
  }, /*#__PURE__*/React.createElement("div", {
    className: "impact-intro"
  }, /*#__PURE__*/React.createElement("h2", null, "Research access in numbers."), /*#__PURE__*/React.createElement("p", {
    className: "impact-source"
  }, "Figures reported by ", /*#__PURE__*/React.createElement("a", {
    href: links.official
  }, "Project MARS"), "; not independently verified.")), /*#__PURE__*/React.createElement("div", {
    className: "hero-impact",
    "aria-label": "Project MARS impact"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, "150+"), /*#__PURE__*/React.createElement("span", null, "researchers")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, "32"), /*#__PURE__*/React.createElement("span", null, "states impacted")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, "40+"), /*#__PURE__*/React.createElement("span", null, "recruitment hubs"))))));
}
function ResearchExplorer({
  onInterest
}) {
  const [selected, setSelected] = useState(0),
    [zoom, setZoom] = useState(100),
    topic = topics[selected];
  const reduced = useReducedMotion(),
    spread = useRef(null),
    first = useRef(true),
    keyboard = useRef(false);
  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.archive-art', {
        '--plate-progress': 0
      }, {
        '--plate-progress': 1,
        ease: 'none',
        scrollTrigger: {
          trigger: spread.current,
          start: 'top 85%',
          end: 'bottom 75%',
          scrub: .65
        }
      });
      gsap.fromTo('.archive-art .plate-mask', {
        y: 16
      }, {
        y: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: spread.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: .7
        }
      });
    }, spread);
    return () => ctx.revert();
  }, [reduced]);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    refreshLayout();
    if (reduced || keyboard.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.archive-question,.archive-caption,.research-note', {
        y: 4,
        opacity: .94
      }, {
        y: 0,
        opacity: 1,
        duration: .25,
        ease: 'power3.out'
      });
      gsap.fromTo('.archive-image', {
        clipPath: 'inset(0% 0% 0% 12%)',
        opacity: .75,
        scale: 1.035
      }, {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        scale: 1,
        duration: .48,
        ease: 'power3.out',
        clearProps: 'clipPath,transform'
      });
    }, spread);
    return () => ctx.revert();
  }, [selected, reduced]);
  return /*#__PURE__*/React.createElement("section", {
    className: "explorer",
    id: "explore",
    "aria-labelledby": "explore-title"
  }, /*#__PURE__*/React.createElement("div", {
    className: "archive-spread shell",
    ref: spread
  }, /*#__PURE__*/React.createElement(AnimatedContent, _extends({
    className: "explorer-intro"
  }, reveal), /*#__PURE__*/React.createElement("h2", {
    id: "explore-title"
  }, "What makes you ", /*#__PURE__*/React.createElement("em", null, "curious?")), /*#__PURE__*/React.createElement("p", null, "Choose a field to explore a research question and a real scientific artifact.")), /*#__PURE__*/React.createElement("div", {
    className: "archive-panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "topic-tabs",
    role: "group",
    "aria-label": "Choose a research field"
  }, topics.map((t, i) => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: t.name,
    "aria-pressed": selected === i,
    onClick: e => {
      keyboard.current = e.detail === 0;
      setSelected(i);
      setZoom(100);
    }
  }, t.name))), /*#__PURE__*/React.createElement("div", {
    className: "archive-text",
    "aria-live": "polite"
  }, /*#__PURE__*/React.createElement("p", {
    className: "question-label"
  }, "Example research question"), /*#__PURE__*/React.createElement("p", {
    className: "archive-question"
  }, topic.question), /*#__PURE__*/React.createElement("aside", {
    className: "research-note",
    "aria-label": "Starting point"
  }, /*#__PURE__*/React.createElement("p", null, topic.note)), /*#__PURE__*/React.createElement("div", {
    className: "research-match"
  }, /*#__PURE__*/React.createElement("a", {
    className: "brief-link",
    href: "#mentors",
    onClick: () => onInterest(topic.query)
  }, "Explore this field"), /*#__PURE__*/React.createElement("p", {
    className: "availability"
  }, "Illustrative idea, not a research assignment.")))), /*#__PURE__*/React.createElement("div", {
    className: "archive-art",
    "data-field": topic.query
  }, /*#__PURE__*/React.createElement("figure", null, /*#__PURE__*/React.createElement("div", {
    className: "plate-mask"
  }, /*#__PURE__*/React.createElement(AnimatedContent, {
    className: "archive-mat",
    style: {
      '--image-zoom': zoom / 100
    },
    distance: 16,
    initialOpacity: .96,
    duration: .65,
    threshold: .14
  }, /*#__PURE__*/React.createElement("img", {
    className: "archive-image",
    src: 'assets/' + topic.file,
    alt: topic.alt,
    loading: "lazy",
    decoding: "async"
  }))), /*#__PURE__*/React.createElement("figcaption", {
    className: "archive-caption"
  }, /*#__PURE__*/React.createElement("strong", null, topic.title), /*#__PURE__*/React.createElement("a", {
    href: topic.source
  }, topic.credit))), /*#__PURE__*/React.createElement("div", {
    className: "image-inspector"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "specimen-zoom"
  }, "Image enlargement"), /*#__PURE__*/React.createElement("input", {
    id: "specimen-zoom",
    type: "range",
    min: "100",
    max: "150",
    step: "5",
    value: zoom,
    onChange: e => setZoom(Number(e.target.value))
  }), /*#__PURE__*/React.createElement("output", {
    htmlFor: "specimen-zoom"
  }, zoom, "%")))));
}
function Programs() {
  const ref = useRef(null),
    reduced = useReducedMotion();
  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.program-rule').forEach(line => {
        gsap.fromTo(line, {
          scaleX: .35,
          opacity: .8
        }, {
          scaleX: 1,
          opacity: 1,
          duration: .55,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 92%',
            once: true
          }
        });
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);
  return /*#__PURE__*/React.createElement("section", {
    ref: ref,
    className: "programs",
    id: "programs",
    "aria-labelledby": "program-heading"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell section program-layout"
  }, /*#__PURE__*/React.createElement(AnimatedContent, {
    className: "program-intro",
    distance: 10,
    initialOpacity: .94,
    duration: .55,
    threshold: .1
  }, /*#__PURE__*/React.createElement("h2", {
    id: "program-heading"
  }, "Find your research path."), /*#__PURE__*/React.createElement("p", null, "Three virtual programs, from getting started to presenting your findings.")), /*#__PURE__*/React.createElement("div", {
    className: "program-catalog",
    "aria-label": "Research programs"
  }, tracks.map((t, index) => /*#__PURE__*/React.createElement("article", {
    key: t.id,
    className: "program-entry"
  }, /*#__PURE__*/React.createElement("div", {
    className: "program-rule",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("details", {
    className: "program-choice",
    name: "research-paths",
    onToggle: refreshLayout
  }, /*#__PURE__*/React.createElement("summary", {
    className: "program-summary"
  }, /*#__PURE__*/React.createElement("span", {
    className: "program-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "program-fullname"
  }, t.name), /*#__PURE__*/React.createElement("span", {
    className: "program-subtitle"
  }, ['Learn the fundamentals of research.', 'Design and present your own project.', 'Write and prepare a research paper.'][index])), /*#__PURE__*/React.createElement("span", {
    className: "disclosure-mark",
    "aria-hidden": "true"
  })), /*#__PURE__*/React.createElement("div", {
    className: "program-detail"
  }, /*#__PURE__*/React.createElement("p", {
    className: "program-meta"
  }, t.meta), /*#__PURE__*/React.createElement("p", {
    className: "program-description"
  }, t.desc), /*#__PURE__*/React.createElement("h3", null, "Skills to explore"), /*#__PURE__*/React.createElement("ul", null, t.outcomes.map(o => /*#__PURE__*/React.createElement("li", {
    key: o
  }, o))))))), /*#__PURE__*/React.createElement("div", {
    className: "catalog-end"
  })), /*#__PURE__*/React.createElement("div", {
    className: "program-foot"
  }, /*#__PURE__*/React.createElement(Button, {
    href: links.services
  }, "See program details"), /*#__PURE__*/React.createElement("p", {
    className: "external-note"
  }, "Applications and current details are on the official MARS site."))));
}
function ResearchJourney() {
  const section = useRef(null),
    reduced = useReducedMotion(),
    [active, setActive] = useState(0);
  useLayoutEffect(() => {
    if (reduced) {
      setActive(-1);
      return;
    }
    const ctx = gsap.context(() => {
      const list = section.current.querySelector('.journey-steps');
      gsap.fromTo('.route-progress', {
        scaleY: 0
      }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: list,
          start: 'top 65%',
          end: 'bottom 52%',
          scrub: .65
        }
      });
      const items = [...list.querySelectorAll('li')];
      ScrollTrigger.create({
        trigger: list,
        start: 'top 68%',
        end: 'bottom 18%',
        onUpdate: () => {
          let index = 0;
          items.forEach((item, i) => {
            if (item.getBoundingClientRect().top < innerHeight * .56) index = i;
          });
          setActive(index);
        },
        onLeave: () => setActive(items.length - 1),
        onLeaveBack: () => setActive(0)
      });
    }, section);
    return () => ctx.revert();
  }, [reduced]);
  return /*#__PURE__*/React.createElement("section", {
    className: "journey dark",
    ref: section,
    id: "mission",
    "aria-labelledby": "mission-heading"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell section journey-layout"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mission-statement"
  }, /*#__PURE__*/React.createElement(AnimatedContent, reveal, /*#__PURE__*/React.createElement("h2", {
    id: "mission-heading"
  }, "Opening research ", /*#__PURE__*/React.createElement("em", null, "to more students.")), /*#__PURE__*/React.createElement("p", null, "The Medical Association of Research and Science (Project MARS) describes itself as a student-led initiative working to remove barriers to scientific research. Its goal is to help high school students investigate questions, evaluate evidence and communicate findings."), /*#__PURE__*/React.createElement("a", {
    className: "text-link",
    href: "#involved"
  }, "Get involved"))), /*#__PURE__*/React.createElement("div", {
    className: "journey-route"
  }, /*#__PURE__*/React.createElement("div", {
    className: "journey-heading"
  }, /*#__PURE__*/React.createElement("h3", null, "Your research journey"), /*#__PURE__*/React.createElement("p", null, "From your first question to sharing your findings.")), /*#__PURE__*/React.createElement("div", {
    className: "journey-rail"
  }, /*#__PURE__*/React.createElement("span", {
    className: "route-progress",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("ol", {
    className: "journey-steps",
    "aria-label": "How the program works"
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("li", {
    key: s.word,
    className: i === active ? 'is-current' : ''
  }, /*#__PURE__*/React.createElement(AnimatedContent, {
    distance: 25,
    initialOpacity: 1,
    duration: .7,
    threshold: .20
  }, /*#__PURE__*/React.createElement("p", {
    className: "step-word"
  }, s.word), /*#__PURE__*/React.createElement("h4", null, s.title), /*#__PURE__*/React.createElement("p", null, s.desc)))))))));
}
function ResearchFields({
  query,
  setQuery
}) {
  const filtered = useMemo(() => filterFields(query), [query]),
    searchRef = useRef(null);
  return /*#__PURE__*/React.createElement("section", {
    className: "mentors",
    id: "mentors",
    "aria-labelledby": "mentors-heading"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell section"
  }, /*#__PURE__*/React.createElement(AnimatedContent, _extends({
    className: "section-intro"
  }, reveal), /*#__PURE__*/React.createElement("h2", {
    id: "mentors-heading",
    tabIndex: -1
  }, "Find your research field."), /*#__PURE__*/React.createElement("p", null, query ? /*#__PURE__*/React.createElement(React.Fragment, null, "Showing example fields matching ", /*#__PURE__*/React.createElement("strong", null, query), ". Refine the search or explore the official mentor directory.") : /*#__PURE__*/React.createElement(React.Fragment, null, "Explore example areas of study, then visit the official mentor directory for current profiles and availability."))), /*#__PURE__*/React.createElement("div", {
    className: "mentor-directory"
  }, /*#__PURE__*/React.createElement("label", {
    className: "filter-label",
    htmlFor: "mentor-search"
  }, "Search example research fields"), /*#__PURE__*/React.createElement("div", {
    className: "search-row"
  }, /*#__PURE__*/React.createElement("input", {
    ref: searchRef,
    type: "search",
    id: "mentor-search",
    placeholder: "Try biology, psychology or genetics",
    autoComplete: "off",
    value: query,
    onChange: e => setQuery(e.target.value)
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "clear-search",
    disabled: !query,
    onClick: () => {
      setQuery('');
      searchRef.current?.focus();
    }
  }, "Clear")), /*#__PURE__*/React.createElement("div", {
    role: "group",
    "aria-label": "Suggested research fields",
    className: "directory-topics"
  }, topics.map(t => /*#__PURE__*/React.createElement("button", {
    key: t.name,
    type: "button",
    "aria-pressed": normalize(query) === t.query,
    onClick: () => setQuery(q => q === t.query ? '' : t.query)
  }, t.name))), /*#__PURE__*/React.createElement("p", {
    id: "mentor-count",
    className: "result-count",
    "aria-live": "polite"
  }, filtered.length === fields.length ? 'All example research fields' : filtered.length + ' ' + (filtered.length === 1 ? 'field' : 'fields') + ' found'), /*#__PURE__*/React.createElement("div", {
    className: "mentor-grid"
  }, filtered.map(([name, description]) => /*#__PURE__*/React.createElement("article", {
    className: "mentor",
    key: name
  }, /*#__PURE__*/React.createElement("h3", null, name), /*#__PURE__*/React.createElement("p", null, description)))), !filtered.length && /*#__PURE__*/React.createElement("p", {
    className: "empty-state"
  }, "No matching research fields. Try another topic."), /*#__PURE__*/React.createElement("div", {
    className: "mentor-footer"
  }, /*#__PURE__*/React.createElement("a", {
    className: "text-link",
    href: links.profiles
  }, "View official mentor profiles"), /*#__PURE__*/React.createElement("p", null, "These examples do not indicate mentor availability.")))));
}
function FAQs() {
  const [active, setActive] = useState(-1);
  const reduced = useReducedMotion(),
    answer = useRef(null),
    keyboard = useRef(false);
  useLayoutEffect(() => {
    refreshLayout();
    if (active < 0 || reduced || keyboard.current || !answer.current) return;
    const ctx = gsap.context(() => gsap.fromTo(answer.current, {
      opacity: .85,
      y: 3
    }, {
      opacity: 1,
      y: 0,
      duration: .18,
      ease: 'power2.out'
    }));
    return () => ctx.revert();
  }, [active, reduced]);
  return /*#__PURE__*/React.createElement("section", {
    className: "faq-section",
    id: "faq",
    "aria-labelledby": "faq-heading"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell section faq-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "faq-heading"
  }, /*#__PURE__*/React.createElement(AnimatedContent, reveal, /*#__PURE__*/React.createElement("h2", {
    id: "faq-heading"
  }, "Questions, ", /*#__PURE__*/React.createElement("br", null), "answered."), /*#__PURE__*/React.createElement("p", null, "What to know before applying."), /*#__PURE__*/React.createElement("a", {
    href: links.email,
    className: "text-link"
  }, "Contact Project MARS"))), /*#__PURE__*/React.createElement("div", {
    className: "faq-list"
  }, faqs.map(([q, a], i) => /*#__PURE__*/React.createElement("div", {
    className: 'faq-item ' + (active === i ? 'faq-active' : ''),
    key: q
  }, /*#__PURE__*/React.createElement("h3", null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "faq-trigger",
    "aria-expanded": active === i,
    "aria-controls": 'faq-answer-' + i,
    onClick: e => {
      keyboard.current = e.detail === 0;
      setActive(active === i ? -1 : i);
    }
  }, q, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "+"))), /*#__PURE__*/React.createElement("div", {
    id: 'faq-answer-' + i,
    className: "faq-answer",
    hidden: active !== i,
    ref: active === i ? answer : null
  }, /*#__PURE__*/React.createElement("p", null, a)))))));
}
function Involved() {
  return /*#__PURE__*/React.createElement("section", {
    className: "involved dark",
    id: "involved",
    "aria-labelledby": "involved-title"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "involved-heading"
  }, /*#__PURE__*/React.createElement(AnimatedContent, reveal, /*#__PURE__*/React.createElement("h2", {
    id: "involved-title"
  }, "Make your next", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("em", null, "discovery.")), /*#__PURE__*/React.createElement("p", null, "Find current opportunities on the official MARS site. Applications are managed separately by the organization."), /*#__PURE__*/React.createElement(Button, {
    href: links.student,
    style: "light"
  }, "Student application information"), /*#__PURE__*/React.createElement("p", {
    className: "application-note"
  }, "Under 18? Review application and privacy requirements with a parent or guardian before sharing personal information.")), /*#__PURE__*/React.createElement("div", {
    className: "involved-secondary"
  }, /*#__PURE__*/React.createElement("article", null, /*#__PURE__*/React.createElement("h3", null, "Become a mentor"), /*#__PURE__*/React.createElement("p", null, "Share your research experience and support students."), /*#__PURE__*/React.createElement("a", {
    className: "text-link",
    href: links.mentor
  }, "Mentor application information")), /*#__PURE__*/React.createElement("article", null, /*#__PURE__*/React.createElement("h3", null, "Start a chapter"), /*#__PURE__*/React.createElement("p", null, "Bring the MARS mission to your school or community."), /*#__PURE__*/React.createElement("a", {
    className: "text-link",
    href: links.chapter
  }, "Chapter application information"))))));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "footer dark"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell footer-main"
  }, /*#__PURE__*/React.createElement(Brand, null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", null, "Medical Association of Research and Science"), /*#__PURE__*/React.createElement("a", {
    href: links.official
  }, "Official Project MARS website"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("a", {
    href: links.email
  }, "med.assoc.research.science@gmail.com")), /*#__PURE__*/React.createElement("div", {
    className: "footer-nav"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#explore"
  }, "Explore"), /*#__PURE__*/React.createElement("a", {
    href: "#programs"
  }, "Programs"), /*#__PURE__*/React.createElement("a", {
    href: "#mentors"
  }, "Research fields"), /*#__PURE__*/React.createElement("a", {
    href: "#faq"
  }, "FAQs"), /*#__PURE__*/React.createElement("a", {
    href: "#involved"
  }, "Get involved"))), /*#__PURE__*/React.createElement("div", {
    className: "shell footer-bottom"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", null, "Independent design concept by BotWeb."), /*#__PURE__*/React.createElement("p", null, "Not the official MARS website. Visit the official site for current information.")), /*#__PURE__*/React.createElement("a", {
    className: "footer-notes",
    href: "site-notes.html"
  }, "Privacy, accessibility & credits")));
}
function App() {
  const [query, setQuery] = useState('');
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(MotionSystem, null), /*#__PURE__*/React.createElement("div", {
    id: "top",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("a", {
    className: "skip",
    href: "#main"
  }, "Skip to content"), /*#__PURE__*/React.createElement(Header, null), /*#__PURE__*/React.createElement("main", {
    id: "main",
    tabIndex: -1
  }, /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(Programs, null), /*#__PURE__*/React.createElement(ResearchExplorer, {
    onInterest: setQuery
  }), /*#__PURE__*/React.createElement(ResearchJourney, null), /*#__PURE__*/React.createElement(ResearchFields, {
    query: query,
    setQuery: setQuery
  }), /*#__PURE__*/React.createElement(FAQs, null), /*#__PURE__*/React.createElement(Involved, null)), /*#__PURE__*/React.createElement(Footer, null));
}
window.ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
