function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
import { Lenis } from './vendor/lenis/lenis.js';
import AnimatedContent from './components/AnimatedContent.js';
import ProgramStack, { Paper } from './components/ProgramStack.js';
import { links, tracks, steps, fields, faqs } from './content.js';
const React = window.React;
const {
  useEffect,
  useLayoutEffect,
  useRef,
  useState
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
const navigation = [['Programs', '#programs'], ['Sample questions', '#explore'], ['How it works', '#how'], ['Fields', '#mentors'], ['FAQs', '#faq'], ['Get involved', '#involved']];
const topics = [{
  name: 'Public health',
  question: 'Can a map show how a disease spreads?',
  note: 'Start with public health reports and published maps.',
  file: 'snow-map.jpg',
  alt: 'Historical London cholera map showing streets and marked locations',
  title: 'London cholera map, 1854',
  credit: 'John Snow · Public domain',
  source: 'https://commons.wikimedia.org/wiki/File:Snow-cholera-map.jpg'
}, {
  name: 'Neuroscience',
  question: 'How do brain cells change as we learn?',
  note: 'Compare findings from published neuroscience studies.',
  file: 'cajal.jpg',
  alt: 'Santiago Ramón y Cajal’s ink drawing of branching Purkinje neurons on aged paper',
  title: 'Purkinje neurons, 1899',
  credit: 'Santiago Ramón y Cajal · Public domain',
  source: 'https://commons.wikimedia.org/wiki/File:PurkinjeCell.jpg'
}, {
  name: 'Environment',
  question: 'What can tiny algae tell us about a river?',
  note: 'Compare public water-quality reports with published ecology research.',
  file: 'diatoms.jpg',
  alt: 'Microscopic photograph of diverse diatoms with intricate silica structures',
  title: 'Diatoms under a microscope, 1983',
  credit: 'Gordon T. Taylor / NOAA · US public domain',
  source: 'https://commons.wikimedia.org/wiki/File:Diatoms_through_the_microscope.jpg'
}];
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
  const mobile = useMedia('(max-width:1120px)');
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
      if (window.scrollY > 10 && window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) active = navigation.at(-1)[1];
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
    document.documentElement.classList.add('menu-open');
    const behind = document.querySelectorAll('main,.footer');
    behind.forEach(el => el.inert = true);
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
      behind.forEach(el => el.inert = false);
      document.documentElement.classList.remove('menu-open');
      document.removeEventListener('keydown', esc);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open]);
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
    "aria-controls": "navigation",
    type: "button",
    onClick: () => setOpen(o => !o)
  }, /*#__PURE__*/React.createElement("span", null, open ? 'Close' : 'Menu'), /*#__PURE__*/React.createElement("span", {
    className: "hamburger",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null))), /*#__PURE__*/React.createElement("nav", {
    id: "navigation",
    "data-lenis-prevent": true,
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
  }, "Apply on the official site")), /*#__PURE__*/React.createElement(Button, {
    className: "nav-apply button-small",
    href: links.student,
    style: "light",
    label: "Apply on the official site"
  }, "Apply")));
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
      // The picture becomes a printed figure on a page, with the question it could start.
      const phone = innerWidth < 681;
      if (phone) gsap.fromTo('.hero-photo', {
        '--page': 0
      }, {
        '--page': 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-photo',
          start: 'top 60%',
          end: 'top 24%',
          scrub: .4
        }
      });else {
        gsap.fromTo('.hero-photo', {
          '--page': 0
        }, {
          '--page': 1,
          duration: 1.3,
          delay: .55,
          ease: 'power3.inOut'
        });
        gsap.fromTo('.hero-photo', {
          '--lift': 0
        }, {
          '--lift': 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-scene',
            start: 'top 76px',
            end: 'bottom top',
            scrub: .4
          }
        });
      }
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
  }, /*#__PURE__*/React.createElement("h1", {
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
  }, "Project MARS offers free one-on-one virtual STEM research mentorship for high school students."), /*#__PURE__*/React.createElement("div", {
    className: "hero-actions"
  }, /*#__PURE__*/React.createElement(Button, {
    href: "#programs",
    style: "light"
  }, "Explore research programs"), /*#__PURE__*/React.createElement("a", {
    className: "text-link",
    href: links.student
  }, "Apply on the official site")), /*#__PURE__*/React.createElement("p", {
    className: "hero-reassurance"
  }, "For grades 9 to 12. No prior research experience required."), /*#__PURE__*/React.createElement("p", {
    className: "concept-note"
  }, /*#__PURE__*/React.createElement("a", {
    href: "site-notes.html"
  }, "Design concept by BotWeb"), " \xB7 ", /*#__PURE__*/React.createElement("a", {
    href: links.official
  }, "Official MARS site"))), /*#__PURE__*/React.createElement("figure", {
    className: "hero-photo"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-lens"
  }, /*#__PURE__*/React.createElement("p", {
    className: "hero-question"
  }, "What lives in a drop of river water?"), /*#__PURE__*/React.createElement("div", {
    className: "hero-figure"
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
  }))), /*#__PURE__*/React.createElement("figcaption", {
    className: "hero-credit"
  }, /*#__PURE__*/React.createElement("a", {
    href: "https://commons.wikimedia.org/wiki/File:Diatoms_through_the_microscope.jpg"
  }, "Diatoms, 1983. Gordon T. Taylor / NOAA, US public domain")))), /*#__PURE__*/React.createElement("div", {
    className: "impact-band"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell impact-layout"
  }, /*#__PURE__*/React.createElement("div", {
    className: "impact-intro"
  }, /*#__PURE__*/React.createElement("p", {
    className: "impact-source"
  }, "Figures reported by ", /*#__PURE__*/React.createElement("a", {
    href: links.official
  }, "Project MARS"), ".")), /*#__PURE__*/React.createElement("div", {
    className: "hero-impact",
    "aria-label": "Project MARS impact"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, "150+"), /*#__PURE__*/React.createElement("span", null, "researchers")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, "32"), /*#__PURE__*/React.createElement("span", null, "states reached")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, "40+"), /*#__PURE__*/React.createElement("span", null, "recruitment hubs"))))));
}
function ResearchExplorer({
  onPick
}) {
  const [selected, setSelected] = useState(0),
    topic = topics[selected];
  const reduced = useReducedMotion(),
    spread = useRef(null),
    first = useRef(true),
    keyboard = useRef(false);
  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      // Like a microscope: it starts close in, draws back to the whole picture, then goes in again where the detail is.
      gsap.timeline({
        scrollTrigger: {
          trigger: '.archive-art',
          start: 'top 95%',
          end: 'bottom 30%',
          scrub: .4
        }
      }).fromTo('.plate-zoom', {
        scale: 1.9
      }, {
        scale: 1,
        duration: .55,
        ease: 'none'
      }).to('.plate-zoom', {
        scale: 1.5,
        duration: .45,
        ease: 'power1.in'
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
        clipPath: 'inset(0% 0% 0% 14%)'
      }, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: .5,
        ease: 'power3.out',
        clearProps: 'clipPath'
      });
    }, spread);
    return () => ctx.revert();
  }, [selected, reduced]);
  return /*#__PURE__*/React.createElement("section", {
    className: "explorer",
    id: "explore",
    "aria-labelledby": "explore-title"
  }, /*#__PURE__*/React.createElement("div", {
    className: "archive-spread",
    ref: spread
  }, /*#__PURE__*/React.createElement(AnimatedContent, _extends({
    className: "explorer-intro"
  }, reveal), /*#__PURE__*/React.createElement("h2", {
    id: "explore-title"
  }, "What makes you curious?"), /*#__PURE__*/React.createElement("div", {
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
      onPick(t.question);
    }
  }, t.name)))), /*#__PURE__*/React.createElement("div", {
    className: "archive-panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "archive-text",
    "aria-live": "polite"
  }, /*#__PURE__*/React.createElement("p", {
    className: "archive-question"
  }, topic.question), /*#__PURE__*/React.createElement("aside", {
    className: "research-note",
    "aria-label": "Starting point"
  }, /*#__PURE__*/React.createElement("p", null, topic.note)))), /*#__PURE__*/React.createElement("div", {
    className: "archive-art",
    "data-field": topic.name
  }, /*#__PURE__*/React.createElement("figure", null, /*#__PURE__*/React.createElement("div", {
    className: "plate-mask"
  }, /*#__PURE__*/React.createElement("div", {
    className: "plate-zoom"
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
  }, topic.credit))))));
}
function Programs() {
  const reduced = useReducedMotion();
  return /*#__PURE__*/React.createElement("section", {
    className: "programs",
    id: "programs",
    "aria-labelledby": "program-heading"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell program-intro"
  }, /*#__PURE__*/React.createElement("h2", {
    id: "program-heading"
  }, "Three research programs"), /*#__PURE__*/React.createElement("p", null, "All online, from getting started to presenting your findings.")), /*#__PURE__*/React.createElement(ProgramStack, {
    tracks: tracks,
    reduced: reduced
  }), /*#__PURE__*/React.createElement("div", {
    className: "shell program-foot"
  }, /*#__PURE__*/React.createElement(Button, {
    href: links.student
  }, "Apply on the official site")));
}
function ResearchJourney() {
  const section = useRef(null),
    reduced = useReducedMotion(),
    [active, setActive] = useState(3);
  useLayoutEffect(() => {
    if (reduced) {
      setActive(3);
      return;
    }
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.journey-steps li'),
        phone = innerWidth < 681;
      setActive(0);
      items.forEach((li, i) => i && ScrollTrigger.create({
        trigger: li,
        start: phone ? 'top 82%' : 'top 60%',
        onEnter: () => setActive(i),
        onLeaveBack: () => setActive(i - 1)
      }));
      // The sheet straightens on the desk as the work goes on.
      // The map and the text are drawn by the scroll itself.
      [['--map', 1], ['--text', 2]].forEach(([name, i]) => gsap.fromTo('.draft-sheet', {
        [name]: 0
      }, {
        [name]: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: items[i],
          start: phone ? 'top 66%' : 'top 55%',
          end: phone ? 'top 44%' : 'top 14%',
          scrub: .4
        }
      }));
      // On phones a step fades out before it reaches the sheet.
      if (phone) {
        const edge = () => document.querySelector('.draft').offsetHeight + 64;
        items.forEach(li => gsap.to(li.children, {
          autoAlpha: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: li,
            start: () => 'top ' + (edge() + 44) + 'px',
            end: () => 'top ' + (edge() + 6) + 'px',
            scrub: true,
            invalidateOnRefresh: true
          }
        }));
      }
      gsap.fromTo('.draft-sheet', {
        rotate: -5
      }, {
        rotate: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.journey-steps',
          start: 'top 70%',
          end: 'bottom 70%',
          scrub: .6
        }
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
    className: "shell mission-statement"
  }, /*#__PURE__*/React.createElement("h2", {
    id: "mission-heading"
  }, "Opening research to more students."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "mission-story"
  }, "High school students in Cumming, Georgia started the Medical Association of Research and Science."), /*#__PURE__*/React.createElement("p", null, "Project MARS is a 501(c)(3) nonprofit. It works to remove barriers to scientific research, so more students can investigate questions, evaluate evidence and communicate findings."))), /*#__PURE__*/React.createElement("div", {
    className: "shell journey-route",
    id: "how"
  }, /*#__PURE__*/React.createElement("h2", null, "How it works"), /*#__PURE__*/React.createElement("div", {
    className: "draft"
  }, /*#__PURE__*/React.createElement("div", {
    className: 'draft-sheet at-' + active,
    role: "img",
    "aria-label": "Illustration of a research page that fills in, step by step, from one question to a finished paper"
  }, /*#__PURE__*/React.createElement("p", {
    className: "draft-question"
  }, "What lives in a drop of ", /*#__PURE__*/React.createElement("span", null, "river water?")), /*#__PURE__*/React.createElement("p", {
    className: "draft-note"
  }, "Start with one sample."), /*#__PURE__*/React.createElement("div", {
    className: "draft-figure"
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/diatoms.jpg",
    alt: "",
    loading: "lazy",
    decoding: "async"
  })), /*#__PURE__*/React.createElement("div", {
    className: "draft-text"
  }, /*#__PURE__*/React.createElement("b", null, "Abstract"), /*#__PURE__*/React.createElement("p", null, "Five streams, one sample each, counted under a microscope."), /*#__PURE__*/React.createElement("b", null, "Findings"), /*#__PURE__*/React.createElement("p", null, "Which stream held the most kinds of algae, and why?")))), /*#__PURE__*/React.createElement("ol", {
    className: "journey-steps",
    "aria-label": "How the program works"
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("li", {
    key: s.word,
    className: i <= active ? 'is-done' : ''
  }, /*#__PURE__*/React.createElement("h3", {
    className: "step-word"
  }, s.word), /*#__PURE__*/React.createElement("p", null, s.desc.trim()), s.rule && /*#__PURE__*/React.createElement("p", {
    className: "step-rule"
  }, s.rule))))));
}
function ResearchFields() {
  const ref = useRef(null),
    reduced = useReducedMotion();
  useLayoutEffect(() => {
    if (reduced) return;
    // One field at a time is in full ink as it passes the middle of the window.
    const ctx = gsap.context(() => gsap.utils.toArray('.mentor').forEach((row, i, all) => {
      ScrollTrigger.create({
        trigger: row,
        start: i ? 'top 58%' : 'top bottom+=9999',
        end: i < all.length - 1 ? 'bottom 58%' : 'bottom top-=9999',
        toggleClass: 'is-now'
      });
      gsap.fromTo(row, {
        '--rule': .12
      }, {
        '--rule': 1,
        ease: 'none',
        scrollTrigger: {
          trigger: row,
          start: 'top 100%',
          end: 'top 62%',
          scrub: .4
        }
      });
    }), ref);
    const grid = ref.current.querySelector('.mentor-grid');
    grid.classList.add('lit');
    return () => {
      grid.classList.remove('lit');
      ctx.revert();
    };
  }, [reduced]);
  return /*#__PURE__*/React.createElement("section", {
    className: "mentors",
    ref: ref,
    id: "mentors",
    "aria-labelledby": "mentors-heading"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell section"
  }, /*#__PURE__*/React.createElement(AnimatedContent, _extends({
    className: "section-intro"
  }, reveal), /*#__PURE__*/React.createElement("h2", {
    id: "mentors-heading",
    tabIndex: -1
  }, "Research fields"), /*#__PURE__*/React.createElement("p", null, "Six areas mentors work in. Another scientific interest is welcome too.")), /*#__PURE__*/React.createElement("div", {
    className: "mentor-directory"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mentor-grid"
  }, fields.map(([name, description]) => /*#__PURE__*/React.createElement("article", {
    className: "mentor",
    key: name
  }, /*#__PURE__*/React.createElement("h3", null, name), /*#__PURE__*/React.createElement("p", null, description)))), /*#__PURE__*/React.createElement("div", {
    className: "mentor-footer"
  }, /*#__PURE__*/React.createElement("a", {
    className: "text-link",
    href: links.profiles
  }, "Meet the mentors on the official site")))));
}
function FAQs() {
  // Answers stay open until you close them, so the question you tap never moves.
  const [open, setOpen] = useState([]);
  useLayoutEffect(refreshLayout, [open]);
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
  }, "Common questions"), /*#__PURE__*/React.createElement("a", {
    href: links.email,
    className: "text-link"
  }, "Contact Project MARS"))), /*#__PURE__*/React.createElement("div", {
    className: "faq-list"
  }, faqs.map(([q, a], i) => /*#__PURE__*/React.createElement("div", {
    className: 'faq-item ' + (open.includes(i) ? 'faq-active' : ''),
    key: q
  }, /*#__PURE__*/React.createElement("h3", null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "faq-trigger",
    "aria-expanded": open.includes(i),
    "aria-controls": 'faq-answer-' + i,
    onClick: () => setOpen(o => o.includes(i) ? o.filter(n => n !== i) : [...o, i])
  }, q, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "+"))), /*#__PURE__*/React.createElement("div", {
    id: 'faq-answer-' + i,
    className: "faq-answer",
    hidden: !open.includes(i)
  }, /*#__PURE__*/React.createElement("p", null, a)))))));
}
function Involved({
  question
}) {
  const ref = useRef(null),
    reduced = useReducedMotion();
  useLayoutEffect(() => {
    if (reduced) return;
    // The loose sheets from the last program settle into one finished paper.
    const ctx = gsap.context(() => gsap.fromTo('.thing', {
      '--open': 1.7
    }, {
      '--open': 0,
      ease: 'power1.inOut',
      scrollTrigger: {
        trigger: '.finished',
        start: 'top 85%',
        end: 'center 45%',
        scrub: .5
      }
    }), ref);
    return () => ctx.revert();
  }, [reduced]);
  return /*#__PURE__*/React.createElement("section", {
    className: "involved dark",
    id: "involved",
    "aria-labelledby": "involved-title",
    ref: ref
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "involved-heading"
  }, /*#__PURE__*/React.createElement("div", {
    className: "finished"
  }, /*#__PURE__*/React.createElement(Paper, {
    blank: question || 'Your question here.'
  })), /*#__PURE__*/React.createElement("div", {
    className: "involved-apply"
  }, /*#__PURE__*/React.createElement("h2", {
    id: "involved-title"
  }, "Make your next discovery."), /*#__PURE__*/React.createElement("p", null, "You apply on the official Project MARS site. Tell them your grade, your interests and when you\u2019re free."), /*#__PURE__*/React.createElement(Button, {
    href: links.student,
    style: "light"
  }, "Apply on the official site"), /*#__PURE__*/React.createElement("p", {
    className: "application-note"
  }, "Under 18? Review application and privacy requirements with a parent or guardian before sharing personal information."))), /*#__PURE__*/React.createElement("div", {
    className: "involved-secondary"
  }, /*#__PURE__*/React.createElement("article", null, /*#__PURE__*/React.createElement("h3", null, "Become a mentor"), /*#__PURE__*/React.createElement("p", null, "Share your research experience. Mentoring takes about 2 hours a month."), /*#__PURE__*/React.createElement("a", {
    className: "text-link",
    href: links.mentor
  }, "See mentor details")), /*#__PURE__*/React.createElement("article", null, /*#__PURE__*/React.createElement("h3", null, "Start a chapter"), /*#__PURE__*/React.createElement("p", null, "Bring the MARS mission to your school or community."), /*#__PURE__*/React.createElement("a", {
    className: "text-link",
    href: links.chapter
  }, "See chapter details")))));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "footer dark"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell footer-main"
  }, /*#__PURE__*/React.createElement(Brand, null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", null, "Medical Association of Research and Science"), /*#__PURE__*/React.createElement("a", {
    href: links.official
  }, "Official Project MARS website"), /*#__PURE__*/React.createElement("a", {
    href: links.email
  }, "med.assoc.research.science@gmail.com"), /*#__PURE__*/React.createElement("a", {
    href: "https://www.instagram.com/project_mars09/"
  }, "@project_mars09 on Instagram")), /*#__PURE__*/React.createElement("div", {
    className: "footer-nav"
  }, navigation.map(([label, href]) => /*#__PURE__*/React.createElement("a", {
    key: href,
    href: href
  }, label)))), /*#__PURE__*/React.createElement("div", {
    className: "shell footer-bottom"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", null, "Independent design concept by BotWeb."), /*#__PURE__*/React.createElement("p", null, "Not the official MARS website. Visit the official site for current information.")), /*#__PURE__*/React.createElement("a", {
    className: "footer-notes",
    href: "site-notes.html"
  }, "Privacy, accessibility & credits")));
}
function App() {
  const [question, setQuestion] = useState('');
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
    onPick: setQuestion
  }), /*#__PURE__*/React.createElement(ResearchJourney, null), /*#__PURE__*/React.createElement(ResearchFields, null), /*#__PURE__*/React.createElement(FAQs, null), /*#__PURE__*/React.createElement(Involved, {
    question: question
  })), /*#__PURE__*/React.createElement(Footer, null));
}
window.ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
