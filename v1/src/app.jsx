import { Lenis } from './vendor/lenis/lenis.js';
import AnimatedContent from './components/AnimatedContent.js';
import ProgramStack, {Paper} from './components/ProgramStack.js';
import { links, tracks, steps, fields, faqs } from './content.js';

const React = window.React;
const {useEffect,useLayoutEffect,useRef,useState} = React;
const {gsap,ScrollTrigger} = window;
gsap.registerPlugin(ScrollTrigger);
let refreshFrame=0;
const refreshLayout=()=>{if(refreshFrame)return;refreshFrame=requestAnimationFrame(()=>{refreshFrame=0;ScrollTrigger.refresh()})};

const navigation = [['Programs','#programs'],['Sample questions','#explore'],['How it works','#how'],['Fields','#mentors'],['FAQs','#faq'],['Get involved','#involved']];
const topics = [
  {name:'Public health',question:'Can a map show how a disease spreads?',note:'Start with public health reports and published maps.',file:'snow-map.jpg',alt:'Historical London cholera map showing streets and marked locations',title:'London cholera map, 1854',credit:'John Snow · Public domain',source:'https://commons.wikimedia.org/wiki/File:Snow-cholera-map.jpg'},
  {name:'Neuroscience',question:'How do brain cells change as we learn?',note:'Compare findings from published neuroscience studies.',file:'cajal.jpg',alt:'Santiago Ramón y Cajal’s ink drawing of branching Purkinje neurons on aged paper',title:'Purkinje neurons, 1899',credit:'Santiago Ramón y Cajal · Public domain',source:'https://commons.wikimedia.org/wiki/File:PurkinjeCell.jpg'},
  {name:'Environment',question:'What can tiny algae tell us about a river?',note:'Compare public water-quality reports with published ecology research.',file:'diatoms.jpg',alt:'Microscopic photograph of diverse diatoms with intricate silica structures',title:'Diatoms under a microscope, 1983',credit:'Gordon T. Taylor / NOAA · US public domain',source:'https://commons.wikimedia.org/wiki/File:Diatoms_through_the_microscope.jpg'}
];
const useMedia = query => {
  const [matches,setMatches]=useState(()=>window.matchMedia(query).matches);
  useEffect(()=>{const media=window.matchMedia(query);const update=()=>setMatches(media.matches);media.addEventListener('change',update);update();return()=>media.removeEventListener('change',update)},[query]);
  return matches;
};
const useReducedMotion=()=>useMedia('(prefers-reduced-motion: reduce)');
const reveal={distance:12,initialOpacity:1,duration:.55,threshold:.12,ease:'power3.out'};

function Button({href,children,style='primary',className='',label}) {
  return <a className={'button '+(style==='light'?'light-button':style==='outline'?'outline':'')+' '+className} href={href} aria-label={label}>{children}</a>;
}
function Brand(){return <a href="#top" className="brand" aria-label="Project MARS design concept home"><span className="brand-mark" aria-hidden="true"/><span className="brand-word">PROJECT <b>MARS<span>.</span></b></span></a>}
function MotionSystem(){
  const reduced=useReducedMotion();
  useLayoutEffect(()=>{
    const hash=location.hash;
    if(!hash||hash==='#top')return;
    const frame=requestAnimationFrame(()=>{
      const target=document.getElementById(hash.slice(1));
      if(target){target.scrollIntoView({behavior:'instant',block:'start'});ScrollTrigger.refresh()}
    });
    return()=>cancelAnimationFrame(frame);
  },[]);
  useLayoutEffect(()=>{
    let lenis=null,tick=null,disposed=false;
    if(!reduced){
      lenis=new Lenis({lerp:.105,smoothWheel:true,syncTouch:false,autoRaf:false,anchors:false});
      lenis.on('scroll',()=>ScrollTrigger.update());
      tick=time=>lenis.raf(time*1000);gsap.ticker.add(tick);
    }
    const go=e=>{
      const a=e.target.closest?.('a[href^="#"]');
      if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      const hash=a.getAttribute('href'),target=document.getElementById(hash.slice(1));
      if(!target)return;
      e.preventDefault();
      const header=document.querySelector('.header');
      const offset=header&&['sticky','fixed'].includes(getComputedStyle(header).position)?header.offsetHeight:0;
      const focus=()=>{const destination=hash==='#top'?document.getElementById('hero-title'):target.matches('main')?target:(target.querySelector('h1,h2')||target);if(!destination.hasAttribute('tabindex'))destination.tabIndex=-1;destination.focus({preventScroll:true})};
      if(location.hash!==hash)history.pushState(null,'',hash);
      if(hash==='#main'||e.detail===0||reduced||!lenis){
        target.scrollIntoView({behavior:'instant',block:'start'});focus();
      } else {
        const destination=hash==='#top'?0:Math.max(0,window.scrollY+target.getBoundingClientRect().top-offset);
        lenis.resize();
        lenis.scrollTo(destination,{duration:.62,easing:t=>1-(1-t)**3,force:true,onComplete:focus});
      }
    };
    document.addEventListener('click',go);
    document.fonts?.ready.then(()=>{if(!disposed)ScrollTrigger.refresh()});
    return()=>{disposed=true;document.removeEventListener('click',go);if(tick)gsap.ticker.remove(tick);lenis?.destroy()};
  },[reduced]);
  return null;
}
function Header(){
  const [open,setOpen]=useState(false),[current,setCurrent]=useState(''),[away,setAway]=useState(false);
  const control=useRef(null),header=useRef(null);
  const mobile=useMedia('(max-width:1120px)');
  useEffect(()=>{if(!mobile)setOpen(false)},[mobile]);
  useEffect(()=>{
    let pending=false;
    const update=()=>{pending=false;const top=header.current?.offsetHeight||80;let active='';for(const [,hash] of navigation){const el=document.querySelector(hash);if(el&&el.getBoundingClientRect().top<=top+130)active=hash;}if(window.scrollY>10&&window.scrollY+innerHeight>=document.documentElement.scrollHeight-2)active=navigation.at(-1)[1];setCurrent(active);setAway(window.scrollY>document.querySelector('.hero').offsetHeight*.83)};
    const handle=()=>{if(!pending){pending=true;requestAnimationFrame(update)}};
    update();window.addEventListener('scroll',handle,{passive:true});window.addEventListener('resize',handle);
    return()=>{window.removeEventListener('scroll',handle);window.removeEventListener('resize',handle)};
  },[]);
  useEffect(()=>{
    if(!open)return;
    document.documentElement.classList.add('menu-open');const behind=document.querySelectorAll('main,.footer');behind.forEach(el=>el.inert=true);
    const esc=e=>{if(e.key==='Escape'){setOpen(false);control.current?.focus()}};
    const outside=e=>{if(!header.current?.contains(e.target))setOpen(false)};
    document.addEventListener('keydown',esc);document.addEventListener('pointerdown',outside);
    return()=>{behind.forEach(el=>el.inert=false);document.documentElement.classList.remove('menu-open');document.removeEventListener('keydown',esc);document.removeEventListener('pointerdown',outside)};
  },[open]);
  return <header className={'header '+(away?'header-light':'')} ref={header} onBlur={e=>{if(open&&e.relatedTarget&&!header.current?.contains(e.relatedTarget))setOpen(false)}}><div className="nav shell"><Brand/><button ref={control} className="menu-toggle" aria-expanded={open} aria-controls="navigation" type="button" onClick={()=>setOpen(o=>!o)}><span>{open?'Close':'Menu'}</span><span className="hamburger" aria-hidden="true"><i/><i/></span></button><nav id="navigation" data-lenis-prevent className={open?'open':''} aria-label="Main navigation">{navigation.map(([label,href])=><a key={href} href={href} aria-current={current===href?'location':undefined} onClick={()=>setOpen(false)}>{label}</a>)}<a className="mobile-apply" href={links.student}>Apply on the official site</a></nav><Button className="nav-apply button-small" href={links.student} style="light" label="Apply on the official site">Apply</Button></div></header>
}
function Hero(){
  const ref=useRef(null),reduced=useReducedMotion();
  useLayoutEffect(()=>{
    if(reduced)return;
    const ctx=gsap.context(()=>{
      gsap.timeline({defaults:{ease:'power3.out'}})
        .from('.hero-title-line',{y:36,duration:.85,stagger:.135},0)
        .from('.hero-summary,.hero-actions,.hero-reassurance',{y:12,opacity:.82,stagger:.09,duration:.6},.26)
        .from('.hero-image',{scale:1.05,duration:1.2,ease:'power2.out'},0);
      // The picture becomes a printed figure on a page, with the question it could start.
      const phone=innerWidth<681;
      if(phone)gsap.fromTo('.hero-photo',{'--page':0},{'--page':1,ease:'none',scrollTrigger:{trigger:'.hero-photo',start:'top 60%',end:'top 24%',scrub:.4}});
      else {
        gsap.fromTo('.hero-photo',{'--page':0},{'--page':1,duration:1.3,delay:.55,ease:'power3.inOut'});
        gsap.fromTo('.hero-photo',{'--lift':0},{'--lift':1,ease:'none',scrollTrigger:{trigger:'.hero-scene',start:'top 76px',end:'bottom top',scrub:.4}});
      }
    },ref);
    return()=>ctx.revert();
  },[reduced]);
  return <section ref={ref} className="hero" aria-labelledby="hero-title">
    <div className="hero-scene">
      <div className="shell hero-primary">
        <h1 id="hero-title"><span className="hero-title-window"><span className="hero-title-line">Real research.</span></span><span className="hero-title-window"><span className="hero-title-line hero-serif">Before college.</span></span></h1>
        <p className="hero-summary">Project MARS offers free one-on-one virtual STEM research mentorship for high school students.</p>
        <div className="hero-actions"><Button href="#programs" style="light">Explore research programs</Button><a className="text-link" href={links.student}>Apply on the official site</a></div>
        <p className="hero-reassurance">For grades 9 to 12. No prior research experience required.</p>
        <p className="concept-note"><a href="site-notes.html">Design concept by BotWeb</a> · <a href={links.official}>Official MARS site</a></p>
      </div>
      <figure className="hero-photo">
        <div className="hero-lens"><p className="hero-question">What lives in a drop of river water?</p><div className="hero-figure"><img className="hero-image" src="assets/diatoms.jpg" width="1100" height="722" alt="Magnified diatoms with intricate silica shells" fetchPriority="high"/><div className="hero-film" aria-hidden="true"/></div></div>
        <figcaption className="hero-credit"><a href="https://commons.wikimedia.org/wiki/File:Diatoms_through_the_microscope.jpg">Diatoms, 1983. Gordon T. Taylor / NOAA, US public domain</a></figcaption>
      </figure>
    </div>
    <div className="impact-band"><div className="shell impact-layout"><div className="impact-intro"><p className="impact-source">Figures reported by <a href={links.official}>Project MARS</a>.</p></div><div className="hero-impact" aria-label="Project MARS impact"><div><strong>150+</strong><span>researchers</span></div><div><strong>32</strong><span>states reached</span></div><div><strong>40+</strong><span>recruitment hubs</span></div></div></div></div>
  </section>
}
function ResearchExplorer({onPick}){
  const [selected,setSelected]=useState(0),topic=topics[selected];
  const reduced=useReducedMotion(),spread=useRef(null),first=useRef(true),keyboard=useRef(false);
  useLayoutEffect(()=>{
    if(reduced)return;
    const ctx=gsap.context(()=>{
      // Like a microscope: it starts close in, draws back to the whole picture, then goes in again where the detail is.
      gsap.timeline({scrollTrigger:{trigger:'.archive-art',start:'top 95%',end:'bottom 30%',scrub:.4}}).fromTo('.plate-zoom',{scale:1.9},{scale:1,duration:.55,ease:'none'}).to('.plate-zoom',{scale:1.5,duration:.45,ease:'power1.in'});
    },spread);
    return()=>ctx.revert()
  },[reduced]);
  useLayoutEffect(()=>{
    if(first.current){first.current=false;return}
    refreshLayout();
    if(reduced||keyboard.current)return;
    const ctx=gsap.context(()=>{
      gsap.fromTo('.archive-question,.archive-caption,.research-note',{y:4,opacity:.94},{y:0,opacity:1,duration:.25,ease:'power3.out'});
      gsap.fromTo('.archive-image',{clipPath:'inset(0% 0% 0% 14%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.5,ease:'power3.out',clearProps:'clipPath'});
    },spread);
    return()=>ctx.revert();
  },[selected,reduced]);
  return <section className="explorer" id="explore" aria-labelledby="explore-title"><div className="archive-spread" ref={spread}>
    <AnimatedContent className="explorer-intro" {...reveal}>
      <h2 id="explore-title">What makes you curious?</h2>
      <div className="topic-tabs" role="group" aria-label="Choose a research field">{topics.map((t,i)=><button type="button" key={t.name} aria-pressed={selected===i} onClick={e=>{keyboard.current=e.detail===0;setSelected(i);onPick(t.question)}}>{t.name}</button>)}</div>
    </AnimatedContent>
    <div className="archive-panel">
      <div className="archive-text" aria-live="polite">
        <p className="archive-question">{topic.question}</p><aside className="research-note" aria-label="Starting point"><p>{topic.note}</p></aside>
      </div>
    </div>
    <div className="archive-art" data-field={topic.name}>
      <figure>
        <div className="plate-mask"><div className="plate-zoom"><img className="archive-image" src={'assets/'+topic.file} alt={topic.alt} loading="lazy" decoding="async"/></div></div>
        <figcaption className="archive-caption"><strong>{topic.title}</strong><a href={topic.source}>{topic.credit}</a></figcaption>
        </figure>
    </div>
  </div></section>
}
function Programs(){
  const reduced=useReducedMotion();
  return <section className="programs" id="programs" aria-labelledby="program-heading">
    <div className="shell program-intro"><h2 id="program-heading">Three research programs</h2><p>All online, from getting started to presenting your findings.</p></div>
    <ProgramStack tracks={tracks} reduced={reduced}/>
    <div className="shell program-foot"><Button href={links.student}>Apply on the official site</Button></div>
  </section>
}
function ResearchJourney(){
  const section=useRef(null),reduced=useReducedMotion(),[active,setActive]=useState(3);
  useLayoutEffect(()=>{
    if(reduced){setActive(3);return}
    const ctx=gsap.context(()=>{
      const items=gsap.utils.toArray('.journey-steps li'),phone=innerWidth<681;
      setActive(0);
      items.forEach((li,i)=>i&&ScrollTrigger.create({trigger:li,start:phone?'top 82%':'top 60%',onEnter:()=>setActive(i),onLeaveBack:()=>setActive(i-1)}));
      // The sheet straightens on the desk as the work goes on.
      // The map and the text are drawn by the scroll itself.
      [['--map',1],['--text',2]].forEach(([name,i])=>gsap.fromTo('.draft-sheet',{[name]:0},{[name]:1,ease:'none',scrollTrigger:{trigger:items[i],start:phone?'top 66%':'top 55%',end:phone?'top 44%':'top 14%',scrub:.4}}));
      // On phones a step fades out before it reaches the sheet.
      if(phone){const edge=()=>document.querySelector('.draft').offsetHeight+64;items.forEach(li=>gsap.to(li.children,{autoAlpha:0,ease:'none',scrollTrigger:{trigger:li,start:()=>'top '+(edge()+44)+'px',end:()=>'top '+(edge()+6)+'px',scrub:true,invalidateOnRefresh:true}}))}
      gsap.fromTo('.draft-sheet',{rotate:-5},{rotate:0,ease:'none',scrollTrigger:{trigger:'.journey-steps',start:'top 70%',end:'bottom 70%',scrub:.6}});
    },section);
    return()=>ctx.revert();
  },[reduced]);
  return <section className="journey dark" ref={section} id="mission" aria-labelledby="mission-heading">
    <div className="shell mission-statement"><h2 id="mission-heading">Opening research to more students.</h2><div><p className="mission-story">High school students in Cumming, Georgia started the Medical Association of Research and Science.</p><p>Project MARS is a 501(c)(3) nonprofit. It works to remove barriers to scientific research, so more students can investigate questions, evaluate evidence and communicate findings.</p></div></div>
    <div className="shell journey-route" id="how"><h2>How it works</h2>
      <div className="draft"><div className={'draft-sheet at-'+active} role="img" aria-label="Illustration of a research page that fills in, step by step, from one question to a finished paper">
        <p className="draft-question">What lives in a drop of <span>river water?</span></p>
        <p className="draft-note">Start with one sample.</p>
        <div className="draft-figure"><img src="assets/diatoms.jpg" alt="" loading="lazy" decoding="async"/></div>
        <div className="draft-text"><b>Abstract</b><p>Five streams, one sample each, counted under a microscope.</p><b>Findings</b><p>Which stream held the most kinds of algae, and why?</p></div>
      </div></div>
      <ol className="journey-steps" aria-label="How the program works">{steps.map((s,i)=><li key={s.word} className={i<=active?'is-done':''}><h3 className="step-word">{s.word}</h3><p>{s.desc.trim()}</p>{s.rule&&<p className="step-rule">{s.rule}</p>}</li>)}</ol>
    </div>
  </section>
}
function ResearchFields(){
  const ref=useRef(null),reduced=useReducedMotion();
  useLayoutEffect(()=>{
    if(reduced)return;
    // One field at a time is in full ink as it passes the middle of the window.
    const ctx=gsap.context(()=>gsap.utils.toArray('.mentor').forEach((row,i,all)=>{ScrollTrigger.create({trigger:row,start:i?'top 58%':'top bottom+=9999',end:i<all.length-1?'bottom 58%':'bottom top-=9999',toggleClass:'is-now'});gsap.fromTo(row,{'--rule':.12},{'--rule':1,ease:'none',scrollTrigger:{trigger:row,start:'top 100%',end:'top 62%',scrub:.4}})}),ref);
    const grid=ref.current.querySelector('.mentor-grid');grid.classList.add('lit');
    return()=>{grid.classList.remove('lit');ctx.revert()};
  },[reduced]);
  return <section className="mentors" ref={ref} id="mentors" aria-labelledby="mentors-heading"><div className="shell section">
    <AnimatedContent className="section-intro" {...reveal}><h2 id="mentors-heading" tabIndex={-1}>Research fields</h2><p>Six areas mentors work in. Another scientific interest is welcome too.</p></AnimatedContent>
    <div className="mentor-directory">
      <div className="mentor-grid">{fields.map(([name,description])=><article className="mentor" key={name}><h3>{name}</h3><p>{description}</p></article>)}</div>
      <div className="mentor-footer"><a className="text-link" href={links.profiles}>Meet the mentors on the official site</a></div>
    </div>
  </div></section>
}
function FAQs(){
  // Answers stay open until you close them, so the question you tap never moves.
  const [open,setOpen]=useState([]);
  useLayoutEffect(refreshLayout,[open]);
  return <section className="faq-section" id="faq" aria-labelledby="faq-heading"><div className="shell section faq-grid"><div className="faq-heading"><AnimatedContent {...reveal}><h2 id="faq-heading">Common questions</h2><a href={links.email} className="text-link">Contact Project MARS</a></AnimatedContent></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={'faq-item '+(open.includes(i)?'faq-active':'')} key={q}><h3><button type="button" className="faq-trigger" aria-expanded={open.includes(i)} aria-controls={'faq-answer-'+i} onClick={()=>setOpen(o=>o.includes(i)?o.filter(n=>n!==i):[...o,i])}>{q}<span aria-hidden="true">+</span></button></h3><div id={'faq-answer-'+i} className="faq-answer" hidden={!open.includes(i)}><p>{a}</p></div></div>)}</div></div></section>
}
function Involved({question}){
  const ref=useRef(null),reduced=useReducedMotion();
  useLayoutEffect(()=>{
    if(reduced)return;
    // The loose sheets from the last program settle into one finished paper.
    const ctx=gsap.context(()=>gsap.fromTo('.thing',{'--open':1.7},{'--open':0,ease:'power1.inOut',scrollTrigger:{trigger:'.finished',start:'top 85%',end:'center 45%',scrub:.5}}),ref);
    return()=>ctx.revert();
  },[reduced]);
  return <section className="involved dark" id="involved" aria-labelledby="involved-title" ref={ref}><div className="shell section">
    <div className="involved-heading">
      <div className="finished"><Paper blank={question||'Your question here.'}/></div>
      <div className="involved-apply"><h2 id="involved-title">Make your next discovery.</h2><p>You apply on the official Project MARS site. Tell them your grade, your interests and when you’re free.</p><Button href={links.student} style="light">Apply on the official site</Button><p className="application-note">Under 18? Review application and privacy requirements with a parent or guardian before sharing personal information.</p></div>
    </div>
    <div className="involved-secondary"><article><h3>Become a mentor</h3><p>Share your research experience. Mentoring takes about 2 hours a month.</p><a className="text-link" href={links.mentor}>See mentor details</a></article><article><h3>Start a chapter</h3><p>Bring the MARS mission to your school or community.</p><a className="text-link" href={links.chapter}>See chapter details</a></article></div>
  </div></section>
}
function Footer(){return <footer className="footer dark"><div className="shell footer-main"><Brand/><div><p>Medical Association of Research and Science</p><a href={links.official}>Official Project MARS website</a><a href={links.email}>med.assoc.research.science@gmail.com</a><a href="https://www.instagram.com/project_mars09/">@project_mars09 on Instagram</a></div><div className="footer-nav">{navigation.map(([label,href])=><a key={href} href={href}>{label}</a>)}</div></div><div className="shell footer-bottom"><div><p>Independent design concept by BotWeb.</p><p>Not the official MARS website. Visit the official site for current information.</p></div><a className="footer-notes" href="site-notes.html">Privacy, accessibility &amp; credits</a></div></footer>}
function App(){const [question,setQuestion]=useState('');return <><MotionSystem/><div id="top" aria-hidden="true"/><a className="skip" href="#main">Skip to content</a><Header/><main id="main" tabIndex={-1}><Hero/><Programs/><ResearchExplorer onPick={setQuestion}/><ResearchJourney/><ResearchFields/><FAQs/><Involved question={question}/></main><Footer/></>}
window.ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
