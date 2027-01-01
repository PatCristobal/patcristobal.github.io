/* Phone menu, shared by every page: adds the ☰ button to the header and the panel it opens. */
{
const css=document.createElement('style');css.textContent=`
.mset{display:none}
#menu{border:0;margin:12px 12px auto auto;width:min(356px,calc(100vw - 24px));max-width:none;padding:20px 20px 24px;border-radius:16px;background:#fff;color:#000;overflow:visible}
#menu::backdrop{background:rgba(0,0,0,.55)}
#menu>div{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:18px;letter-spacing:-.02em;margin-bottom:18px}
#menu a{display:block;padding:9px 0;font-size:28px;line-height:1.25;font-weight:800;letter-spacing:-.04em;text-decoration:none;color:#000}
#menu a[aria-current]{color:#6b6b6b}
#menu button,.mbtn{position:static;display:grid;place-items:center;flex:none;width:44px;height:44px;min-height:0;padding:0;border:0;border-radius:50%;background:#000;color:#fff;cursor:pointer}
#menu svg,.mbtn svg{width:18px;height:18px;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;fill:none}
@media(max-width:860px){.mset{display:flex;align-items:center;gap:10px}}
@media(min-width:861px){#menu{display:none}}`;document.head.append(css);
const here=location.pathname.split('/').pop()||'index.html';
const d=document.createElement('dialog');d.id='menu';d.setAttribute('aria-label','Menu');
d.innerHTML=`<div>Pat Cristobal<button type="button" aria-label="Close menu"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15"/></svg></button></div><nav aria-label="Pages">${[['index.html','Home'],['work.html','All work'],['about.html','About'],['contact.html','Contact']].map(([h,t])=>`<a href="${h}"${h===here?' aria-current="page"':''}>${t}</a>`).join('')}</nav>`;
document.body.append(d);
const b=document.createElement('button');b.type='button';b.className='mbtn';b.setAttribute('aria-label','Open menu');b.setAttribute('aria-haspopup','dialog');b.innerHTML='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 4h14M2 9h14M2 14h14"/></svg>';
const set=document.createElement('span');set.className='mset';set.append(b);
const talk=document.querySelector('header .btn:not(.ghost)');talk?talk.before(set):document.querySelector('header').append(set);
/* keep the button next to "Let's talk" when the header has no nav wrapper */
if(talk&&talk.parentElement.tagName==='HEADER')set.style.marginLeft='auto';
b.onclick=()=>d.showModal();d.onclick=e=>{if(e.target===d||e.target.closest('button,a'))d.close()};
matchMedia('(min-width:861px)').addEventListener('change',e=>{if(e.matches&&d.open)d.close()});
}
