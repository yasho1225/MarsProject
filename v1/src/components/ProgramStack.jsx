// Three full-screen panels stack as you scroll (native sticky, smoothed by Lenis).
// Each panel carries the thing a student works with, and it opens as the panel arrives (GSAP ScrollTrigger drives --open).
// The stacking idea follows React Bits' ScrollStack; this is an original, lighter implementation.
import { links } from '../content.js';
const React = window.React;
const {useRef,useLayoutEffect} = React;
const {gsap} = window;

// What a student might draw from the eyepiece: one pennate diatom, its rows of pores and two labels.
function Sketch(){
  const half=y=>42*Math.pow(Math.max(0,1-Math.pow(Math.abs(y)/112,2.2)),.75);
  const rows=Array.from({length:23},(_,i)=>(i-11)*9);
  const side=s=>Array.from({length:33},(_,i)=>{const y=-112+i*7;return `${(s*half(y)).toFixed(1)} ${y}`});
  return <svg className="sketch" viewBox="38 14 196 236" aria-hidden="true"><g transform="translate(112 132) rotate(17)" fill="none" stroke="#031634" strokeLinecap="round" strokeLinejoin="round">
    <path d={'M'+[...side(1),...side(-1).reverse()].join('L')+'Z'} strokeWidth="3"/>
    <path d="M0-98C3-60-2-30 0-10M0 98C-3 60 2 30 0 10" strokeWidth="2.4"/><ellipse rx="6" ry="8" fill="#cdb380" strokeWidth="2.4"/>
    {rows.filter(y=>Math.abs(y)>9).map(y=>{const w=half(y)-7;return w>9&&<path key={y} d={`M7 ${y}L${w.toFixed(1)} ${y-3}M-7 ${y}L${(-w).toFixed(1)} ${y-3}`} strokeWidth="1.7"/>})}
  </g><g fill="none" stroke="#031634" strokeWidth="1.5"><path d="M118 132H176M147 60L176 48"/></g><g className="sketch-words"><text x="181" y="137">center</text><text x="181" y="52">pores</text></g></svg>;
}
function Notebook(){
  return <div className="thing" role="img" aria-label="Illustration of an open research notebook with an ink drawing of a diatom and a question to investigate"><div className="book">
    <div className="book-page"><p className="hand">What lives in a drop of river water?</p><p>Start with curiosity. Refine an idea into a question you can investigate.</p></div>
    <div className="book-cover">
      <div className="book-front"><span>Research notes</span></div>
      <div className="book-inside"><Sketch/></div>
    </div>
  </div></div>;
}
// The board's result, printed again as the paper's figure.
function Chart(){
  return <svg viewBox="0 0 200 120" aria-hidden="true"><path d="M14 6V106H194" fill="none" stroke="#031634" strokeWidth="2.5"/>{[[30,34],[62,52],[94,46],[126,74],[158,90]].map(([x,h],i)=><rect key={x} x={x} y={105-h} width="20" height={h} fill={i===4?'#cdb380':'#1c2d49'}/>)}</svg>;
}
function Board(){
  return <div className="thing" role="img" aria-label="Illustration of a three-panel science fair board about streams and the algae in them"><div className="board">
    <div className="board-centre"><h4>Do cleaner streams hold more kinds of algae?</h4><Chart/></div>
    <div className="board-wing board-left"><div className="board-face"><h5>Question</h5><p>Does clean water hold more life?</p><h5>Method</h5><p>Sample five streams. Count species and test the water.</p></div><div className="board-back"/></div>
    <div className="board-wing board-right"><div className="board-face"><h5>Evidence</h5><p>Kinds of algae counted at each stream.</p><h5>Findings</h5><p>What did you see? What else could explain it?</p></div><div className="board-back"/></div>
  </div></div>;
}
export function Paper({blank}){
  if(blank)return <div className="thing" role="img" aria-label="Illustration of a blank first page, headed with your question"><div className="paper"><div className="sheet sheet-3"/><div className="sheet sheet-2"/><div className="sheet sheet-1 sheet-blank"><h4>{blank}</h4></div></div></div>;
  return <div className="thing" role="img" aria-label="Illustration of a research paper about algae in streams"><div className="paper">
    <div className="sheet sheet-3"/><div className="sheet sheet-2"/>
    <div className="sheet sheet-1"><h4>Do cleaner streams hold more kinds of algae?</h4><div className="sheet-columns"><div><h5>Abstract</h5><p>We counted algae from five streams under a microscope.</p></div><div><Chart/></div></div></div>
  </div></div>;
}
const things=[Notebook,Board,Paper];

export default function ProgramStack({tracks,reduced}){
  const ref=useRef(null);
  useLayoutEffect(()=>{
    if(reduced)return;
    const ctx=gsap.context(()=>{
      const marks=gsap.utils.toArray('.stack-mark'),panels=gsap.utils.toArray('.stack-panel');
      panels.forEach((panel,i)=>{
        // It cracks open on the way in, then opens fully while the panel holds still.
        const pinned=getComputedStyle(panel).position==='sticky';
        gsap.timeline({scrollTrigger:{trigger:marks[i],start:pinned?'top 72%':'top 88%',end:pinned?'top -38%':'top 18%',scrub:.4}})
          .fromTo(panel.querySelector('.thing'),{'--open':0},{'--open':pinned?.3:.45,duration:.55,ease:'none'}).to(panel.querySelector('.thing'),{'--open':1,duration:.45,ease:'power1.out'});
        // The covered panel settles back so the new one reads as arriving on top.
        if(i<panels.length-1)gsap.to(panel.querySelector('.stack-inner'),{scale:.93,ease:'none',scrollTrigger:{trigger:marks[i+1],start:'top bottom',end:'top top',scrub:true}});
      });
    },ref);
    return()=>ctx.revert();
  },[reduced]);
  // Tabbing into a panel that another one covers brings it back into view.
  const uncover=e=>{
    const panel=e.currentTarget,mark=panel.previousElementSibling;
    if(!e.target.matches(':focus-visible')||getComputedStyle(panel).position!=='sticky')return;
    const top=mark.getBoundingClientRect().top-parseFloat(getComputedStyle(panel).top);
    if(Math.abs(top)>innerHeight*.3)window.scrollBy({top:top+8,behavior:'instant'});
  };
  return <div className="stack" ref={ref}>
    {tracks.map((t,i)=>{const Thing=things[i];return <React.Fragment key={t.id}>
      <div className="stack-mark" aria-hidden="true"/>
      <article className={'stack-panel stack-'+t.id+(i===1?' stack-dark':'')} onFocus={uncover}><div className="shell stack-inner">
        <div className="stack-text"><p className="stack-type">{t.type}</p><h3>{t.name}</h3><p className="stack-lead">{t.desc}</p><ul>{t.outcomes.map(o=><li key={o}>{o}</li>)}</ul><p className="stack-meta">{t.meta}</p><a className="text-link" href={links.student} aria-label={'Apply for '+t.name+' on the official site'}>Apply on the official site</a></div>
        <Thing/>
      </div></article>
    </React.Fragment>})}
    <div className="stack-hold" aria-hidden="true"/>
  </div>;
}
