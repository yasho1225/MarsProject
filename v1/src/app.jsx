import { Lenis } from './vendor/lenis/lenis.js';
import AnimatedContent from './components/AnimatedContent.js';
import { links, tracks, steps, fields, faqs } from './content.js';

const React = window.React;
const {useEffect,useLayoutEffect,useRef,useState,useMemo} = React;
const {gsap,ScrollTrigger} = window;
gsap.registerPlugin(ScrollTrigger);
let refreshFrame=0;
const refreshLayout=()=>{if(refreshFrame)return;refreshFrame=requestAnimationFrame(()=>{refreshFrame=0;ScrollTrigger.refresh()})};

const navigation = [['Programs','#programs'],['Explore','#explore'],['Mission','#mission'],['Research fields','#mentors'],['FAQs','#faq'],['Get involved','#involved']];
const topics = [
  {name:'Neuroscience',query:'neuroscience',question:'How does sleep shape memory?',note:'Compare findings from published neuroscience studies.',file:'cajal.jpg',alt:'Santiago Ramón y Cajal’s ink drawing of branching Purkinje neurons on aged paper',title:'Purkinje neurons, 1899',credit:'Santiago Ramón y Cajal · Public domain',source:'https://commons.wikimedia.org/wiki/File:PurkinjeCell.jpg'},
  {name:'Public health',query:'public health',question:'How does place influence health?',note:'Start with public community-health reports and published statistics.',file:'snow-map.jpg',alt:'Historical London cholera map showing streets and marked locations',title:'London cholera map, 1854',credit:'John Snow · Public domain',source:'https://commons.wikimedia.org/wiki/File:Snow-cholera-map.jpg'},
  {name:'Environment',query:'environmental',question:'How does water quality shape ecosystems?',note:'Compare public water-quality reports with published ecology research.',file:'diatoms.jpg',alt:'Microscopic photograph of diverse diatoms with intricate silica structures',title:'Diatoms under a microscope, 1983',credit:'Gordon T. Taylor / NOAA · US public domain',source:'https://commons.wikimedia.org/wiki/File:Diatoms_through_the_microscope.jpg'}
];
const normalize = text => text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const filterFields = query => {
  const q=normalize(query);
  return fields.filter(m=>q.split(' ').filter(Boolean).every(t=>normalize(m.join(' ')).includes(({brain:'neuroscience',environment:'environmental'}[t]||t))));
};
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
  const mobile=useMedia('(max-width:1120px)'),reduced=useReducedMotion();
  useEffect(()=>{if(!mobile)setOpen(false)},[mobile]);
  useEffect(()=>{
    let pending=false;
    const update=()=>{pending=false;const top=header.current?.offsetHeight||80;let active='';for(const [,hash] of navigation){const el=document.querySelector(hash);if(el&&el.getBoundingClientRect().top<=top+130)active=hash;}setCurrent(active);setAway(window.scrollY>document.querySelector('.hero').offsetHeight*.83)};
    const handle=()=>{if(!pending){pending=true;requestAnimationFrame(update)}};
    update();window.addEventListener('scroll',handle,{passive:true});window.addEventListener('resize',handle);
    return()=>{window.removeEventListener('scroll',handle);window.removeEventListener('resize',handle)};
  },[]);
  useEffect(()=>{
    if(!open)return;
    const esc=e=>{if(e.key==='Escape'){setOpen(false);control.current?.focus()}};
    const outside=e=>{if(!header.current?.contains(e.target))setOpen(false)};
    document.addEventListener('keydown',esc);document.addEventListener('pointerdown',outside);
    return()=>{document.removeEventListener('keydown',esc);document.removeEventListener('pointerdown',outside)};
  },[open]);
  useLayoutEffect(()=>{
    if(reduced)return;
    const ctx=gsap.context(()=>gsap.fromTo('.reading-progress',{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:true}}),header);
    return()=>ctx.revert()
  },[reduced]);
  return <header className={'header '+(away?'header-light':'')} ref={header} onBlur={e=>{if(open&&e.relatedTarget&&!header.current?.contains(e.relatedTarget))setOpen(false)}}><div className="nav shell"><Brand/><button ref={control} className="menu-toggle" aria-expanded={open} aria-label={open?"Close menu":"Open menu"} aria-controls="navigation" type="button" onClick={()=>setOpen(o=>!o)}><span>Menu</span><span className="hamburger" aria-hidden="true"><i/><i/></span></button><nav id="navigation" className={open?'open':''} aria-label="Main navigation">{navigation.map(([label,href])=><a key={href} href={href} aria-current={current===href?'location':undefined} onClick={()=>setOpen(false)}>{label}</a>)}<a className="mobile-apply" href={links.student}>Apply on official site</a></nav><Button className="nav-apply button-small" href={links.student} style="light" label="Apply through the official Project MARS website">Apply</Button></div><div className="reading-progress" aria-hidden="true"/></header>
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
      gsap.to('.hero-image',{yPercent:8,scale:1.105,ease:'none',scrollTrigger:{trigger:'.hero-scene',start:'top top',end:'bottom top',scrub:1}});
      gsap.to('.hero-aperture',{y:-24,scale:.94,ease:'none',scrollTrigger:{trigger:'.hero-scene',start:'top top',end:'bottom top',scrub:1}});
    },ref);
    return()=>ctx.revert();
  },[reduced]);
  return <section ref={ref} className="hero" aria-labelledby="hero-title">
    <div className="hero-scene">
      <div className="shell hero-primary">
        <p className="concept-note"><a href="site-notes.html">Independent design preview</a> · <a href={links.official}>Official MARS site</a></p>
        <h1 id="hero-title"><span className="hero-title-window"><span className="hero-title-line">Real research.</span></span><span className="hero-title-window"><span className="hero-title-line hero-serif">Before college.</span></span></h1>
        <p className="hero-summary">Project MARS offers free one-on-one virtual STEM research mentorship for high school students. Learn how research works, develop a project, and share your findings.</p>
        <div className="hero-actions"><Button href="#programs" style="light">Explore research programs</Button><a className="text-link" href={links.student}>Apply on official site</a></div>
        <p className="hero-reassurance">No prior research experience required.</p>
      </div>
      <figure className="hero-photo">
        <div className="hero-lens"><img className="hero-image" src="assets/diatoms.jpg" width="1100" height="722" alt="Magnified diatoms with intricate silica shells" fetchPriority="high"/><div className="hero-film" aria-hidden="true"/><div className="hero-aperture" aria-hidden="true"/></div>
        <figcaption className="hero-credit"><span>Diatoms · microscopy archive, 1983</span><a href="https://commons.wikimedia.org/wiki/File:Diatoms_through_the_microscope.jpg">Gordon T. Taylor / NOAA · US public domain</a></figcaption>
      </figure>
    </div>
    <div className="impact-band"><div className="shell impact-layout"><div className="impact-intro"><h2>Research access in numbers.</h2><p className="impact-source">Figures reported by <a href={links.official}>Project MARS</a>; not independently verified.</p></div><div className="hero-impact" aria-label="Project MARS impact"><div><strong>150+</strong><span>researchers</span></div><div><strong>32</strong><span>states impacted</span></div><div><strong>40+</strong><span>recruitment hubs</span></div></div></div></div>
  </section>
}
function ResearchExplorer({onInterest}){
  const [selected,setSelected]=useState(0),[zoom,setZoom]=useState(100),topic=topics[selected];
  const reduced=useReducedMotion(),spread=useRef(null),first=useRef(true),keyboard=useRef(false);
  useLayoutEffect(()=>{
    if(reduced)return;
    const ctx=gsap.context(()=>{
      gsap.fromTo('.archive-art',{ '--plate-progress':0 },{'--plate-progress':1,ease:'none',scrollTrigger:{trigger:spread.current,start:'top 85%',end:'bottom 75%',scrub:.65}});
      gsap.fromTo('.archive-art .plate-mask',{y:16},{y:-8,ease:'none',scrollTrigger:{trigger:spread.current,start:'top bottom',end:'bottom top',scrub:.7}});
    },spread);
    return()=>ctx.revert()
  },[reduced]);
  useLayoutEffect(()=>{
    if(first.current){first.current=false;return}
    refreshLayout();
    if(reduced||keyboard.current)return;
    const ctx=gsap.context(()=>{
      gsap.fromTo('.archive-question,.archive-caption,.research-note',{y:4,opacity:.94},{y:0,opacity:1,duration:.25,ease:'power3.out'});
      gsap.fromTo('.archive-image',{clipPath:'inset(0% 0% 0% 12%)',opacity:.75,scale:1.035},{clipPath:'inset(0% 0% 0% 0%)',opacity:1,scale:1,duration:.48,ease:'power3.out',clearProps:'clipPath,transform'});
    },spread);
    return()=>ctx.revert();
  },[selected,reduced]);
  return <section className="explorer" id="explore" aria-labelledby="explore-title"><div className="archive-spread shell" ref={spread}>
    <AnimatedContent className="explorer-intro" {...reveal}>
      <h2 id="explore-title">What makes you <em>curious?</em></h2>
      <p>Choose a field to explore a research question and a real scientific artifact.</p>
    </AnimatedContent>
    <div className="archive-panel">
      <div className="topic-tabs" role="group" aria-label="Choose a research field">{topics.map((t,i)=><button type="button" key={t.name} aria-pressed={selected===i} onClick={e=>{keyboard.current=e.detail===0;setSelected(i);setZoom(100)}}>{t.name}</button>)}</div>
      <div className="archive-text" aria-live="polite">
        <p className="question-label">Example research question</p>
        <p className="archive-question">{topic.question}</p><aside className="research-note" aria-label="Starting point"><p>{topic.note}</p></aside>
        <div className="research-match">
          <a className="brief-link" href="#mentors" onClick={()=>onInterest(topic.query)}>Explore this field</a>
          <p className="availability">Illustrative idea, not a research assignment.</p>
        </div>
      </div>
    </div>
    <div className="archive-art" data-field={topic.query}>
      <figure>
        <div className="plate-mask"><AnimatedContent className="archive-mat" style={{'--image-zoom':zoom/100}} distance={16} initialOpacity={.96} duration={.65} threshold={.14}>
          <img className="archive-image" src={'assets/'+topic.file} alt={topic.alt} loading="lazy" decoding="async"/>
        </AnimatedContent></div>
        <figcaption className="archive-caption"><strong>{topic.title}</strong><a href={topic.source}>{topic.credit}</a></figcaption>
        </figure>
      <div className="image-inspector"><label htmlFor="specimen-zoom">Image enlargement</label><input id="specimen-zoom" type="range" min="100" max="150" step="5" value={zoom} onChange={e=>setZoom(Number(e.target.value))}/><output htmlFor="specimen-zoom">{zoom}%</output></div>
    </div>
  </div></section>
}
function Programs(){
  const ref=useRef(null),reduced=useReducedMotion();
  useLayoutEffect(()=>{
    if(reduced)return;
    const ctx=gsap.context(()=>{
      gsap.utils.toArray('.program-rule').forEach(line=>{
        gsap.fromTo(line,{scaleX:.35,opacity:.8},{scaleX:1,opacity:1,duration:.55,ease:'power3.out',scrollTrigger:{trigger:line,start:'top 92%',once:true}});
      });
    },ref);
    return()=>ctx.revert();
  },[reduced]);
  return <section ref={ref} className="programs" id="programs" aria-labelledby="program-heading"><div className="shell section program-layout">
    <AnimatedContent className="program-intro" distance={10} initialOpacity={.94} duration={.55} threshold={.1}><h2 id="program-heading">Find your research path.</h2><p>Three virtual programs, from getting started to presenting your findings.</p></AnimatedContent>
    <div className="program-catalog" aria-label="Research programs">
      {tracks.map((t,index)=><article key={t.id} className="program-entry"><div className="program-rule" aria-hidden="true"/><details className="program-choice" name="research-paths" onToggle={refreshLayout}>
        <summary className="program-summary"><span className="program-label"><span className="program-fullname">{t.name}</span><span className="program-subtitle">{['Learn the fundamentals of research.','Design and present your own project.','Write and prepare a research paper.'][index]}</span></span><span className="disclosure-mark" aria-hidden="true"/></summary>
        <div className="program-detail"><p className="program-meta">{t.meta}</p><p className="program-description">{t.desc}</p><h3>Skills to explore</h3><ul>{t.outcomes.map(o=><li key={o}>{o}</li>)}</ul></div>
      </details></article>)}
      <div className="catalog-end"/>
    </div>
    <div className="program-foot"><Button href={links.services}>See program details</Button><p className="external-note">Applications and current details are on the official MARS site.</p></div>
  </div></section>
}
function ResearchJourney(){
  const section=useRef(null),reduced=useReducedMotion(),[active,setActive]=useState(0);
  useLayoutEffect(()=>{
    if(reduced){setActive(-1);return}
    const ctx=gsap.context(()=>{
      const list=section.current.querySelector('.journey-steps');
      gsap.fromTo('.route-progress',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:list,start:'top 65%',end:'bottom 52%',scrub:.65}});
      const items=[...list.querySelectorAll('li')];
      ScrollTrigger.create({trigger:list,start:'top 68%',end:'bottom 18%',onUpdate:()=>{
        let index=0;
        items.forEach((item,i)=>{if(item.getBoundingClientRect().top<innerHeight*.56)index=i});
        setActive(index);
      },onLeave:()=>setActive(items.length-1),onLeaveBack:()=>setActive(0)});
    },section);
    return()=>ctx.revert();
  },[reduced]);
  return <section className="journey dark" ref={section} id="mission" aria-labelledby="mission-heading"><div className="shell section journey-layout">
    <div className="mission-statement">
      <AnimatedContent {...reveal}><h2 id="mission-heading">Opening research <em>to more students.</em></h2><p>The Medical Association of Research and Science (Project MARS) describes itself as a student-led initiative working to remove barriers to scientific research. Its goal is to help high school students investigate questions, evaluate evidence and communicate findings.</p><a className="text-link" href="#involved">Get involved</a></AnimatedContent>
    </div>
    <div className="journey-route">
      <div className="journey-heading"><h3>Your research journey</h3><p>From your first question to sharing your findings.</p></div>
      <div className="journey-rail"><span className="route-progress" aria-hidden="true"/><ol className="journey-steps" aria-label="How the program works">
        {steps.map((s,i)=><li key={s.word} className={i===active?'is-current':''}><AnimatedContent distance={25} initialOpacity={1} duration={.7} threshold={.20}><p className="step-word">{s.word}</p><h4>{s.title}</h4><p>{s.desc}</p></AnimatedContent></li>)}
      </ol></div>
    </div>
  </div></section>
}
function ResearchFields({query,setQuery}){
  const filtered=useMemo(()=>filterFields(query),[query]),searchRef=useRef(null);
  return <section className="mentors" id="mentors" aria-labelledby="mentors-heading"><div className="shell section">
    <AnimatedContent className="section-intro" {...reveal}><h2 id="mentors-heading" tabIndex={-1}>Find your research field.</h2><p>{query ? <>Showing example fields matching <strong>{query}</strong>. Refine the search or explore the official mentor directory.</> : <>Explore example areas of study, then visit the official mentor directory for current profiles and availability.</>}</p></AnimatedContent>
    <div className="mentor-directory">
      <label className="filter-label" htmlFor="mentor-search">Search example research fields</label>
      <div className="search-row"><input ref={searchRef} type="search" id="mentor-search" placeholder="Try biology, psychology or genetics" autoComplete="off" value={query} onChange={e=>setQuery(e.target.value)}/><button type="button" className="clear-search" disabled={!query} onClick={()=>{setQuery('');searchRef.current?.focus()}}>Clear</button></div>
      <div role="group" aria-label="Suggested research fields" className="directory-topics">{topics.map(t=><button key={t.name} type="button" aria-pressed={normalize(query)===t.query} onClick={()=>setQuery(q=>q===t.query?'':t.query)}>{t.name}</button>)}</div>
      <p id="mentor-count" className="result-count" aria-live="polite">{filtered.length===fields.length?'All example research fields':filtered.length+' '+(filtered.length===1?'field':'fields')+' found'}</p>
      <div className="mentor-grid">{filtered.map(([name,description])=><article className="mentor" key={name}><h3>{name}</h3><p>{description}</p></article>)}</div>
      {!filtered.length&&<p className="empty-state">No matching research fields. Try another topic.</p>}
      <div className="mentor-footer"><a className="text-link" href={links.profiles}>View official mentor profiles</a><p>These examples do not indicate mentor availability.</p></div>
    </div>
  </div></section>
}
function FAQs(){
  const [active,setActive]=useState(-1);
  const reduced=useReducedMotion(),answer=useRef(null),keyboard=useRef(false);
  useLayoutEffect(()=>{
    refreshLayout();
    if(active<0||reduced||keyboard.current||!answer.current)return;
    const ctx=gsap.context(()=>gsap.fromTo(answer.current,{opacity:.85,y:3},{opacity:1,y:0,duration:.18,ease:'power2.out'}));
    return()=>ctx.revert();
  },[active,reduced]);
  return <section className="faq-section" id="faq" aria-labelledby="faq-heading"><div className="shell section faq-grid"><div className="faq-heading"><AnimatedContent {...reveal}><h2 id="faq-heading">Questions, <br/>answered.</h2><p>What to know before applying.</p><a href={links.email} className="text-link">Contact Project MARS</a></AnimatedContent></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={'faq-item '+(active===i?'faq-active':'')} key={q}><h3><button type="button" className="faq-trigger" aria-expanded={active===i} aria-controls={'faq-answer-'+i} onClick={e=>{keyboard.current=e.detail===0;setActive(active===i?-1:i)}}>{q}<span aria-hidden="true">+</span></button></h3><div id={'faq-answer-'+i} className="faq-answer" hidden={active!==i} ref={active===i?answer:null}><p>{a}</p></div></div>)}</div></div></section>
}
function Involved(){
  return <section className="involved dark" id="involved" aria-labelledby="involved-title"><div className="shell section"><div className="involved-heading"><AnimatedContent {...reveal}><h2 id="involved-title">Make your next<br/><em>discovery.</em></h2><p>Find current opportunities on the official MARS site. Applications are managed separately by the organization.</p><Button href={links.student} style="light">Student application information</Button><p className="application-note">Under 18? Review application and privacy requirements with a parent or guardian before sharing personal information.</p></AnimatedContent><div className="involved-secondary"><article><h3>Become a mentor</h3><p>Share your research experience and support students.</p><a className="text-link" href={links.mentor}>Mentor application information</a></article><article><h3>Start a chapter</h3><p>Bring the MARS mission to your school or community.</p><a className="text-link" href={links.chapter}>Chapter application information</a></article></div></div></div></section>
}
function Footer(){return <footer className="footer dark"><div className="shell footer-main"><Brand/><div><p>Medical Association of Research and Science</p><a href={links.official}>Official Project MARS website</a><br/><a href={links.email}>med.assoc.research.science@gmail.com</a></div><div className="footer-nav"><a href="#explore">Explore</a><a href="#programs">Programs</a><a href="#mentors">Research fields</a><a href="#faq">FAQs</a><a href="#involved">Get involved</a></div></div><div className="shell footer-bottom"><div><p>Independent design concept by BotWeb.</p><p>Not the official MARS website. Visit the official site for current information.</p></div><a className="footer-notes" href="site-notes.html">Privacy, accessibility &amp; credits</a></div></footer>}
function App(){const [query,setQuery]=useState('');return <><MotionSystem/><div id="top" aria-hidden="true"/><a className="skip" href="#main">Skip to content</a><Header/><main id="main" tabIndex={-1}><Hero/><Programs/><ResearchExplorer onInterest={setQuery}/><ResearchJourney/><ResearchFields query={query} setQuery={setQuery}/><FAQs/><Involved/></main><Footer/></>}
window.ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
