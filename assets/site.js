(()=>{const html=document.documentElement;try{const saved=localStorage.getItem('theme');if(saved==='light'||saved==='dark')html.dataset.theme=saved}catch{}const btn=document.getElementById('theme');btn?.addEventListener('click',()=>{const current=html.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');html.dataset.theme=current==='dark'?'light':'dark';try{localStorage.setItem('theme',html.dataset.theme)}catch{}});const fields=['search','year','category','award'].map(id=>document.getElementById(id));if(!fields.every(Boolean))return;const cards=[...document.querySelectorAll('.record')];const update=()=>{const [q,y,c,a]=fields.map(f=>f.value.trim());let n=0;for(const card of cards){const ok=(!q||card.textContent.toLocaleLowerCase().includes(q.toLocaleLowerCase()))&&(!y||card.dataset.year===y)&&(!c||card.dataset.category===c)&&(!a||card.dataset.award===a);card.hidden=!ok;if(ok)n++}document.getElementById('count').textContent=document.body.dataset.found+': '+n};fields.forEach(f=>f.addEventListener('input',update));})();

/* Progressive enhancement: turn the static language links into a native disclosure. */
(()=>{const old=document.querySelector('.language-switch');if(!old)return;
const links=[...old.querySelectorAll('a[hreflang]')];if(links.length!==3)return;
const names={en:'English',ru:'Русский',tg:'Тоҷикӣ'};
const current=links.find(a=>a.hasAttribute('aria-current'));if(!current)return;
const details=document.createElement('details');details.className='language-menu';
const summary=document.createElement('summary');summary.setAttribute('aria-label',(old.getAttribute('aria-label')||'Language')+': '+names[current.hreflang]);
const ns='http://www.w3.org/2000/svg';const svg=(cls,items)=>{const s=document.createElementNS(ns,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class',cls);s.setAttribute('aria-hidden','true');for(const [tag,attrs] of items){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);s.append(e)}return s};
const globe=svg('lang-icon',[['circle',{cx:'12',cy:'12',r:'10'}],['path',{d:'M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20'}]]);
const label=document.createElement('span');label.textContent=names[current.hreflang];label.lang=current.hreflang;
const chevron=svg('lang-chevron',[['path',{d:'m6 9 6 6 6-6'}]]);summary.append(globe,label,chevron);
const options=document.createElement('div');options.className='lang-options';
for(const link of links){const item=link.cloneNode(false);item.textContent=names[link.hreflang];if(link===current){const check=document.createElement('span');check.className='lang-check';check.setAttribute('aria-hidden','true');check.textContent='✓';item.append(check)}options.append(item)}
details.append(summary,options);old.replaceWith(details);
document.addEventListener('pointerdown',e=>{if(details.open&&!details.contains(e.target))details.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&details.open){details.open=false;summary.focus()}});
})();