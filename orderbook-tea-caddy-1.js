/* The cover is a door onto the existing benches, never a second save system. */
(() => {
'use strict';
const book=document.querySelector('#orderBook'), bench=document.querySelector('#workingBench'), back=document.querySelector('#backToBook');
const stockTitles={run:'Joinery round',ferry:'Ferry kiosk',lyric:'Lyric cinema',organ:'Street organ',knot:'Orchard stool',loom:'Loom frame',apothecary:'Apothecary cabinet',window:'Window seat',packing:'Clockmaker’s case',dresser:'Dollhouse dresser',caddy:'Tea caddy',practice:'Practice cuts'};
const deskButtons=Array.from(book.querySelectorAll('[data-bench]'));
let lastDesk=null;
function stamp(){
  // Special stock is a later commission: don't change the first-visit menu.
  let hasWork=mode==='knot'||Object.hasOwn(sessionByMode,'knot');
  if(!hasWork) for(const [id,bench] of Object.entries(sessionByMode)){
    if(!Object.hasOwn(contracts,id))continue;
    try{if(JSON.parse(bench.state).total>0){hasWork=true;break;}}catch{}
  }
  document.querySelector('#deskKnot').hidden=!hasWork;
  // The new material arrives once you've filed a marked board.
  document.querySelector('#deskLoom').hidden=!(bests.knot||mode==='loom'||Object.hasOwn(sessionByMode,'loom'));
  document.querySelector('#deskApothecary').hidden=!(bests.loom||mode==='apothecary'||Object.hasOwn(sessionByMode,'apothecary'));
  document.querySelector('#deskWindow').hidden=!(bests.apothecary||mode==='window'||Object.hasOwn(sessionByMode,'window'));
  document.querySelector('#deskPacking').hidden=!(bests.window||mode==='packing'||Object.hasOwn(sessionByMode,'packing'));
  document.querySelector('#deskDresser').hidden=!(bests.packing||mode==='dresser'||Object.hasOwn(sessionByMode,'dresser'));
  document.querySelector('#deskCaddy').hidden=!(bests.dresser||mode==='caddy'||Object.hasOwn(sessionByMode,'caddy'));
  for(const b of deskButtons) {
    const id=b.dataset.bench, jobs=id==='practice'?practice:contracts[id].jobs;
    const record=id===mode?benchSnapshot():sessionByMode[id];
    let state;try{state=record&&JSON.parse(record.state);}catch{}
    const j=state?.j,started=Number.isInteger(j)&&j>=0&&j<jobs.length&&(state.total||state.cuts||state.bought||j>0||state.idx>0||state.mark!==1||state.axis!=='V');
    const finished=!!started&&j===jobs.length-1&&state.idx===jobs[j].parts.length;
    const label=finished?'Filed':started?'Resume '+(j+1)+'/'+jobs.length:id==='practice'?'Three short tickets':jobs.length+' jobs';
    b.querySelector('.stubstate, #practiceState').textContent=label;
    b.setAttribute('aria-label',stockTitles[id]+', '+label);
  }
}
function isBench(){return location.hash==='#bench'}
function show(focus=false){
  const play=isBench();book.hidden=play;bench.hidden=!play;document.body.classList.toggle('desk-open',!play);
  if(!play)stamp();
  else {const prior=history.state?.offcutDesk;if(prior&&Object.hasOwn(stockTitles,prior)&&prior!==mode)switchMode(prior);
    document.querySelector('#benchBrand').textContent=stockTitles[mode]||'Offcut Orders';}
  if(focus){
    const target=play?document.querySelector('#job'):(deskButtons.find(button=>button.dataset.bench===mode)||lastDesk||deskButtons[0]);
    if(play)target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
  }
  window.scrollTo({top:0,behavior:'instant'});
}
function navigate(hash){
  try{history.pushState({offcutDesk:mode},'',location.pathname+location.search+hash);show(true)}
  catch{location.hash=hash;show(true)}
}
for(const b of deskButtons)b.addEventListener('click',()=>{
  lastDesk=b;
  const id=b.dataset.bench;
  if(id==='practice') document.querySelector('#classicMode').click();
  else {const picker=document.querySelector('#commission');picker.value=id;picker.dispatchEvent(new Event('change',{bubbles:true}));}
  navigate('#bench');
});
back.onclick=()=>navigate('#orders');
window.addEventListener('popstate',()=>show(true));
window.addEventListener('hashchange',()=>show(true));
document.addEventListener('keydown',e=>{
  if(book.hidden&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();navigate('#orders');return;}
  if(!book.hidden && !e.altKey&&!e.ctrlKey&&!e.metaKey && ['r','z','arrowleft','arrowright','arrowup','arrowdown'].includes(e.key.toLowerCase()))e.stopImmediatePropagation();
},true);
show(false);
})();
