const select = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const filters = all('[data-filter]');
function filter(key) {
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===key)));
  all('.paper').forEach(p=>p.hidden=key!=='all' && key!==p.dataset.topic);
}
select('.filters').hidden=false;
filters.forEach(b=>b.onclick=()=>filter(b.dataset.filter));
select('.morelink').onclick=()=>filter('all');
function syncHash(){
  const id=location.hash.slice(1);
  const target=document.getElementById(id);
  if (target?.hidden && target.matches('.paper')) {
    filter('all');
    target.scrollIntoView();
  }
  const lang=select('.lang');
  lang.hash=target ? id : '';
}
syncHash();
window.addEventListener('hashchange',syncHash);
const links=all('nav a');
function update(){
  const edge=select('header').offsetHeight+65;
  const last=links.filter(l=>select(l.hash).getBoundingClientRect().top<=edge).pop();
  let active=last||links[0];
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-3) active=links.at(-1);
  const lang=select('.lang');
  const paper=select('.paper:target');
  if(paper && !paper.hidden && paper.getBoundingClientRect().top<innerHeight && paper.getBoundingClientRect().bottom>edge) lang.hash=paper.id;
  else lang.hash=active===links[0]?'':active.hash;
  links.forEach(l=>l===active?l.setAttribute('aria-current','location'):l.removeAttribute('aria-current'));
}
window.addEventListener('scroll',update,{passive:true});
window.addEventListener('resize',update);
window.addEventListener('load',update);
update();
const en=document.documentElement.lang==='en';
all('[data-copy]').forEach(b=>{
  b.hidden=false;
  const label=b.innerHTML;
  b.setAttribute('aria-live','polite');
  b.onclick=async()=>{
    const pre=b.nextElementSibling;
    try{
      await navigator.clipboard.writeText(pre.textContent);
      b.textContent=en?'Copied':'已复制';
    }catch{
      const selection=window.getSelection();
      const range=document.createRange();
      range.selectNodeContents(pre);
      selection.removeAllRanges();
      selection.addRange(range);
      b.textContent=en?'Selected. Copy the highlighted text.':'已选中，请复制高亮文本';
    }
    setTimeout(()=>b.innerHTML=label,2400);
  };
});
