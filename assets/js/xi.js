const $=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s));
function icon(path){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>'}
const icons=['<path d="M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="3"/>','<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>','<path d="m1 9 11-6 11 6-11 6zM5 12v6q7 5 14 0v-6M22 10v7"/>','<path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"/>','<circle cx="12" cy="12" r="10"/><path d="M7 10v6M7 7h.1M11 8h2a4 4 0 0 1 0 8h-2z"/>'];
all('.contacts>*').forEach((a,i)=>a.insertAdjacentHTML('afterbegin',icon(icons[i])));
const sun='<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',moon='<path d="M21 13a9 9 0 1 1-10-10A8 8 0 0 0 21 13Z"/>';
$('mode').innerHTML=icon(moon);
$('mode').onclick=()=>{let d=document.documentElement.classList.toggle('dark');$('mode').innerHTML=icon(d?sun:moon);$('mode').setAttribute('aria-pressed',d)};
$('menu').innerHTML=icon('<path d="M3 6h18M3 12h18M3 18h18"/>');
function menu(on){$('nav').classList.toggle('open',on);$('menu').setAttribute('aria-expanded',on)}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
// Keep old homepage bookmarks working after the move to separate pages.
if ($('home')) {
 const routes={publications:'publications',awards:'awards',honors:'awards',biography:'biography',service:'services',services:'services'};
 const key=location.hash.slice(1);
 if(Object.prototype.hasOwnProperty.call(routes,key)) location.replace('./'+routes[key]+'/');
}
try { if(localStorage.getItem('xi-theme')==='dark') $('mode').click(); } catch {}
$('mode').addEventListener('click',()=>{
 try {localStorage.setItem('xi-theme',document.documentElement.classList.contains('dark')?'dark':'light')} catch {}
});
if ($('more')) $('more').onclick = () => {
  const expanded = $('more').getAttribute('aria-expanded') !== 'true';
  all('#news-list [data-earlier]').forEach(row => row.hidden = !expanded);
  $('more').textContent = expanded ? 'Show less ↑' : 'Earlier news ↓';
  $('more').setAttribute('aria-expanded', String(expanded));
};
all('.expand').forEach(b=>b.onclick=()=>{let show=b.getAttribute('aria-expanded')==='false';b.parentNode.children[0].hidden=show;b.parentNode.children[1].hidden=!show;b.textContent=show?'Show fewer':'All authors';b.setAttribute('aria-expanded',show)});

if ($('topic')) {
function drawYear(section,open){
 const btn=section.querySelector('.year-more'),topic=$('topic').value,year=$('year').value;
 let count=0;
 section.querySelectorAll('article').forEach(a=>{
  const match=(!topic||a.dataset.tags.split(' ').includes(topic))&&(!year||section.dataset.year===year);
  if(match)count++;
  a.hidden=!match||(!open&&count>6);
 });
 section.hidden=!count;btn.hidden=count<=6;
 btn.setAttribute('aria-expanded',String(open));
 btn.textContent=open?'Show fewer publications ↑':'More publications ('+Math.max(0,count-6)+') ↓';
 btn.setAttribute('aria-label',btn.textContent+' · '+section.dataset.year);
 return count;
}
all('[data-year]').forEach(section=>{
 const btn=document.createElement('button');btn.className='next year-more';section.append(btn);
 btn.onclick=()=>{
  const open=btn.getAttribute('aria-expanded')!=='true';
  drawYear(section,open);
  if(!open) section.scrollIntoView({block:'start'});
 };
});
function filter(){
 let count=0;
 all('[data-year]').forEach(section=>{count+=drawYear(section,false)});
 $('empty').hidden=count>0;$('clear').hidden=!($('topic').value||$('year').value);
}
filter();
$('topic').onchange=$('year').onchange=filter;$('clear').onclick=()=>{$('topic').value=$('year').value='';filter()};
}
