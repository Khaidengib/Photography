(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let uid=0;
const MARK=()=>`<svg class="mark" viewBox="-110 -110 220 220" fill="currentColor" aria-hidden="true"><mask id="m__U__" maskUnits="userSpaceOnUse" x="-100" y="-100" width="200" height="200"><circle r="88" fill="#fff"/><circle cx="3" r="79" fill="#000"/><path d="M0 0L110 -110L130 0Z" fill="#000"/></mask><rect x="-100" y="-100" width="200" height="200" mask="url(#m__U__)"/><path d="M36 -1H87.8V6H36Z"/><path d="M-34 -48H-20V48H-34Z M-41 -50H-13V-46H-41Z M-41 46H-13V50H-41Z"/><path d="M-21 2L61 -69L65.5 -64.5L-21 14Z"/><path d="M-9 -8L4 -16L40 48H24Z M18 46H47V50H18Z"/></svg>`.replace(/__U__/g,'u'+(++uid));
const IMG=SITE.imageFolder==null?'img/':SITE.imageFolder;
const S=window.Site={C:SITE.categories,ar:{},list:[],sig:null,strip:false,
 cat:s=>SITE.categories.find(c=>c.slug===s),
 cover:c=>c.cover||c.photos[0],
 alt:id=>(SITE.alts||{})[id]||'',
 pad:n=>String(n).padStart(2,'0'),rom:n=>['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][n]||String(n),
 esc,$,$$,
 pic(id,cls=''){return `<img class="pic ${cls}" style="--ar:${S.ar[id]||1}" src="${IMG}${id}.jpg" alt="${esc(S.alt(id))}" data-id="${id}" decoding="async">`},
 /* group ids into rows. pattern = array of counts (repeats), else greedy fill to width W at row height H */
 group(ids,o){const rows=[];let i=0,k=0;
  if(o.pattern){while(i<ids.length){const n=o.pattern[k++%o.pattern.length];rows.push(ids.slice(i,i+n));i+=n}return rows}
  let cur=[],s=0;for(const id of ids){cur.push(id);s+=S.ar[id]||1;if(s*o.H+(cur.length-1)*o.gap>=o.W){rows.push(cur);cur=[];s=0}}
  if(cur.length)rows.push(cur);return rows},
 jrows(ids,o){ // o: {pattern|W,H,gap, cap(css length for max row height), cap1, caption(id,i)->html}
  let n=0;return S.group(ids,o).map(r=>{const sum=r.reduce((a,id)=>a+(S.ar[id]||1),0);
   const tiles=r.map(id=>{const i=n++;return `<a class="jt ph" style="flex:${S.ar[id]||1} 1 0" data-open="${id}" href="#${location.hash.slice(1)}">${S.pic(id)}${o.caption?o.caption(id,i):''}</a>`}).join('');
   return `<div class="jr" style="--s:${sum};--n:${r.length}">${tiles}</div>`}).join('')},
 go(h){location.hash=h},
 open(list,i){list=list||S.list;openViewer(list,i)},
 start:()=>init()
};
/* ---------- viewer ---------- */
const vw=document.createElement('dialog');vw.id='vw';
vw.innerHTML='<img alt=""><button class="vx" aria-label="Close">Close</button><button class="vp" aria-label="Previous">&#8249;</button><button class="vn" aria-label="Next">&#8250;</button><div class="vc"></div><div class="vs"></div>';
let vl=[],vi=0;
function show(i){vi=(i+vl.length)%vl.length;const id=vl[vi],im=$('img',vw);
 im.style.opacity=0;im.onload=()=>{im.style.opacity=1};im.alt=S.alt(id);im.src=`${IMG}${id}.jpg`;
 $('.vc',vw).textContent=S.pad(vi+1)+' / '+S.pad(vl.length);
 $$('.vs img',vw).forEach((t,k)=>{t.classList.toggle('on',k===vi)});
 [1,-1].forEach(d=>{const j=(vi+d+vl.length)%vl.length;new Image().src=`${IMG}${vl[j]}.jpg`})}
function openViewer(l,i){vl=l;vw.classList.toggle('hs',!!S.strip);
 $('.vs',vw).innerHTML=S.strip?l.map((id,k)=>`<img data-k="${k}" src="${IMG}${id}-t.jpg" alt="">`).join(''):'';
 show(Math.max(0,i));if(!vw.open)vw.showModal()}
vw.addEventListener('click',e=>{const t=e.target;
 if(t.matches('.vx')||t===vw||(t.matches('img')&&t.parentNode===vw&&false))vw.close();
 else if(t.matches('.vp'))show(vi-1);else if(t.matches('.vn'))show(vi+1);
 else if(t.matches('.vs img'))show(+t.dataset.k)});
vw.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(vi-1);if(e.key==='ArrowRight')show(vi+1)});
let tx=null;vw.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
vw.addEventListener('touchend',e=>{if(tx==null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(vi+(d<0?1:-1));tx=null});
document.addEventListener('click',e=>{const t=e.target.closest('[data-open]');if(!t)return;e.preventDefault();openViewer(S.list,Math.max(0,S.list.indexOf(t.dataset.open)))});
/* ---------- shell ---------- */
const IG=`<a class="ig" href="https://instagram.com/${encodeURIComponent(String(SITE.instagram||'').trim().replace(/^@/,''))}" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg></a>`;
const pages=()=>(SITE.pages||[]).filter(p=>p&&p.slug);
const copyText=()=>String(SITE.copyright||'\u00a9 {year} '+SITE.name+'. All rights reserved.').replace(/\{year\}/g,new Date().getFullYear());
function shell(){const nav=['<a href="#gallery" data-n="gallery">Gallery</a>','<a href="#about" data-n="about">About</a>'].concat(pages().filter(p=>p.menu!==false).map(p=>`<a href="#${esc(p.slug)}" data-n="${esc(p.slug)}">${esc(p.title)}</a>`),['<a href="#contact" data-n="contact">Contact</a>',IG]).join('');
 document.body.insertAdjacentHTML('afterbegin',`<div id="app"><header><a class="brand" href="#home" aria-label="${esc(SITE.name)}">${MARK()}<span>${esc(SITE.name)}</span></a><nav>${nav}</nav></header><main id="main"></main><footer id="ft">${esc(copyText())}</footer></div>`);document.body.append(vw)}
/* ---------- blocks (headings, text, photos, links you add in the editor) ---------- */
const safeUrl=u=>/^(https?:\/\/|mailto:|tel:|#|\/)/i.test(u||'')?u:'#';
const blockIds=a=>(a||[]).filter(b=>b&&b.type==='photo'&&b.id).map(b=>b.id);
function blocks(a){return (a||[]).map(b=>{if(!b)return '';
 if(b.type==='heading')return `<h2 class="bh">${esc(b.text)}</h2>`;
 if(b.type==='text')return `<div class="bt">${String(b.text||'').split(/\n\s*\n/).map(p=>`<p>${esc(p).replace(/\n/g,'<br>')}</p>`).join('')}</div>`;
 if(b.type==='photo'&&b.id)return `<figure class="bp"><a class="ph" data-open="${esc(b.id)}" href="#${esc(location.hash.slice(1))}">${S.pic(b.id)}</a>${b.caption?`<figcaption>${esc(b.caption)}</figcaption>`:''}</figure>`;
 if(b.type==='link'&&b.label){const u=safeUrl(b.url),ext=/^https?:/i.test(u);return `<p class="bl"><a href="${esc(u)}"${ext?' target="_blank" rel="noopener"':''}>${esc(b.label)}</a></p>`}
 return ''}).join('')}
S.blocks=blocks;S.blockIds=blockIds;
function page(m,p){S.list=blockIds(p.blocks);m.innerHTML=`<section class="pgw"><h1>${esc(p.title)}</h1>${blocks(p.blocks)}</section>`}
/* ---------- pages ---------- */
function home(m){
 m.innerHTML=`<section class="home" aria-label="Enter"><div class="hero">${S.pic(SITE.openingPhoto)}</div>${CONCEPT.homeExtra?CONCEPT.homeExtra():''}<div class="hbar"><div class="hname">${SITE.name.split(" ").map(w=>`<span>${esc(w)}</span>`).join(" ")}</div><a class="enter" href="#gallery">${esc(SITE.enterText)}</a></div></section>`;
 const o={signal:S.sig.signal},go=()=>S.go('gallery');let ty=null,lock=false;
 const once=()=>{if(lock)return;lock=true;go()};
 $('.home',m).addEventListener('click',once,o);
 addEventListener('wheel',e=>{if(e.deltaY>14)once()},{...o,passive:true});
 addEventListener('touchstart',e=>{ty=e.touches[0].clientY},{...o,passive:true});
 addEventListener('touchend',e=>{if(ty!=null&&ty-e.changedTouches[0].clientY>40)once();ty=null},o);
 addEventListener('keydown',e=>{if(['Enter','ArrowDown',' '].includes(e.key)){e.preventDefault();once()}},o)}
function about(m){const a=SITE.about;S.list=blockIds(a.extra);
 m.innerHTML=`<section class="about"><figure>${S.pic(a.photo)}</figure><div class="abt"><h1>About</h1>${a.paragraphs.map((p,i)=>`<p${i?'':' class="lead"'}>${esc(p)}</p>`).join('')}${a.facts?`<dl class="facts">${a.facts.map(f=>`<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>`:''}<div class="extra">${blocks(a.extra)}</div><div class="links"><a href="#contact">Contact</a></div></div></section>`}
function contact(m){const c=SITE.contact||{};S.list=blockIds(c.extra);
 const rows=[
  `<div><dt>Email</dt><dd>${SITE.email?`<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`:'<span class="ph2">your email here</span>'}</dd></div>`];
 if(SITE.phone)rows.push(`<div><dt>Phone</dt><dd>${esc(SITE.phone)}</dd></div>`);
 if(SITE.location)rows.push(`<div><dt>Based</dt><dd>${esc(SITE.location)}</dd></div>`);
 m.innerHTML=`<section class="contact"><div class="cf"><h1>Contact</h1><p class="lead">${esc(c.intro)}</p>
 <form novalidate><label>Name<input name="n" autocomplete="name"></label><label>Email<input name="e" type="email" autocomplete="email"></label>
 <label>Topic<select name="t">${(c.topics||[]).map(t=>`<option>${esc(t)}</option>`).join('')}</select></label>
 <label>Message<textarea name="m" rows="5"></textarea></label><input name="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0"><button type="submit">Send message</button><p class="st" role="status"></p></form>
 <dl class="det">${rows.join('')}</dl><div class="extra">${blocks(c.extra)}</div></div><figure>${S.pic(c.photo||SITE.about.photo)}</figure></section>`;
 const f=$('form',m),st=$('.st',m);
 f.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));
  if(d.hp)return;
  if(!d.n.trim()||!/\S+@\S+\.\S+/.test(d.e)||!d.m.trim()){st.textContent='Please add your name, a valid email and a message.';return}
  const body=`${d.m}\n\n${d.n}\n${d.e}`,subj=`${d.t} - ${d.n}`;
  const copy=()=>{const done=()=>{if(st.firstChild)st.firstChild.textContent='Copied. '};try{navigator.clipboard.writeText(`${subj}\n\n${body}`).then(done,()=>{})}catch(_){}};
  if(c.formEndpoint&&(c.formKey||!/web3forms/.test(c.formEndpoint))){
   const btn=$('button[type=submit]',f);btn.disabled=true;st.textContent='Sending...';
   const payload={name:d.n,email:d.e,topic:d.t,message:d.m,subject:`${subj} (website)`,from_name:`${SITE.name} website`};
   if(c.formKey)payload.access_key=c.formKey;
   fetch(c.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload)})
    .then(r=>r.json().catch(()=>({})).then(j=>{if(!r.ok||j.success===false||j.ok===false)throw new Error('send failed');return j}))
    .then(()=>{f.reset();st.textContent='Thank you. Your message has been sent.'})
    .catch(()=>{st.innerHTML=`Sorry, that did not send. ${SITE.email?'You can email '+esc(SITE.email)+' instead.':''} <button type="button">Copy message</button>`;$('button',st).onclick=copy})
    .finally(()=>{btn.disabled=false});
   return}
  st.innerHTML=SITE.email?'Your email app should open with the message ready. <button type="button">Copy message</button>':'Thank you. The email address is not set yet, so your message was not sent. <button type="button">Copy message</button>';
  $('button',st).onclick=copy;
  if(SITE.email)location.href=`mailto:${SITE.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`})}
/* ---------- router ---------- */
let first=true,lastW=innerWidth;
async function render(fade){
 const h=(location.hash||'#home').slice(1),m=$('#main');
 const fixed={home,about,contact,gallery:m=>CONCEPT.gallery(m)};const c=S.cat(h);
 const pg=pages().find(p=>p.slug===h);const view=fixed[h]?h:(c?'cat':(pg?'page':'home'));
 if(S.sig)S.sig.abort();S.sig=new AbortController();
 if(fade){m.classList.add('out');await sleep(230)}
 document.body.dataset.view=view;m.scrollTop=0;m.innerHTML='';
 if(view==='cat'){S.list=c.photos.concat(blockIds(c.extra));CONCEPT.category(m,c);document.title=`${c.name} | ${SITE.name}`}
 else if(view==='page'){page(m,pg);document.title=`${pg.title} | ${SITE.name}`}
 else{(fixed[h]||home)(m);document.title=view==='home'?`${SITE.name} Photography`:`${h[0].toUpperCase()+h.slice(1)} | ${SITE.name}`}
 $$('nav a[data-n]').forEach(a=>a.classList.toggle('on',a.dataset.n===h||(a.dataset.n==='gallery'&&view==='cat')));
 document.body.dataset.page=h;
 if(fade)requestAnimationFrame(()=>m.classList.remove('out'));
}
function measure(){const ids=new Set(SITE.categories.flatMap(c=>c.photos));[SITE.openingPhoto,SITE.about.photo,(SITE.contact||{}).photo].forEach(i=>i&&ids.add(i));
 [SITE.about.extra,(SITE.contact||{}).extra].concat(SITE.categories.map(c=>c.extra),pages().map(p=>p.blocks)).forEach(a=>blockIds(a).forEach(i=>ids.add(i)));
 return Promise.all([...ids].map(id=>new Promise(r=>{const i=new Image();let tried=0;i.onload=()=>{S.ar[id]=i.naturalWidth/i.naturalHeight;r()};i.onerror=()=>{if(tried++)r();else i.src=`${IMG}${id}.jpg`};i.src=`${IMG}${id}-t.jpg`})))}
async function init(){shell();await measure();await render(false);
 addEventListener('hashchange',()=>{if(vw.open)vw.close();render(true)});
 let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{if(Math.abs(innerWidth-lastW)>40){lastW=innerWidth;render(false)}},250)})}
})();
