// Three full-screen panels stack as you scroll (native sticky, smoothed by Lenis).
// Each panel carries the thing a student works with, and it opens as the panel arrives (GSAP ScrollTrigger drives --open).
// The stacking idea follows React Bits' ScrollStack; this is an original, lighter implementation.
import { links } from '../content.js';
const React = window.React;
const {useRef,useLayoutEffect} = React;
const {gsap} = window;

function Notebook(){
  return <div className="thing" role="img" aria-label="Illustration of an open research notebook with a photo of algae and a question to investigate"><div className="book">
    <div className="book-page"><p className="hand">What lives in a drop of river water?</p><p>Start with curiosity. Refine an idea into a question you can investigate.</p></div>
    <div className="book-cover">
      <div className="book-front"><span>Research notes</span></div>
      <div className="book-inside"><img src="assets/diatoms.jpg" alt="" loading="lazy" decoding="async"/></div>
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
