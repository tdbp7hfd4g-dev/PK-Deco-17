(()=>{'use strict';
const titles=new Set(['Profil nurkowania','RunTime','Czasy','Czas i głębokość zmiany prędkości wynurzania dzwonu','RunTime Dzwonu','Profil Nurkowania - Wykres']);
const states=new Map();let seq=0;
function setup(){for(const h of document.querySelectorAll('#airSheet:not([hidden]) .card > h2,#otherSheet:not([hidden]) .card > h2')){
const title=h.textContent.trim();if(!titles.has(title)||h.dataset.pkCollapse)continue;
const key=(h.closest('#airSheet')?'Profil Powietrze':h.closest('#otherSheet').dataset.renderedSheet)+'|'+title;
const body=document.createElement('div');body.className='pkCardBody';body.id='pkCardBody'+(++seq);
while(h.nextSibling)body.append(h.nextSibling);h.after(body);
const b=document.createElement('button');b.type='button';b.className='pkCardToggle';b.setAttribute('aria-controls',body.id);b.textContent=title;h.replaceChildren(b);h.dataset.pkCollapse='1';
function apply(open){body.hidden=!open;b.setAttribute('aria-expanded',String(open));h.classList.toggle('pkClosed',!open);}
apply(states.get(key)!==false);b.addEventListener('click',()=>{const open=body.hidden;states.set(key,open);apply(open);});
}}
setup();document.querySelectorAll('[data-sheet]').forEach(b=>b.addEventListener('click',setup));
new MutationObserver(setup).observe(document.getElementById('otherSheet'),{childList:true});
})();
