const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
function toast(m,bad){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';document.body.append(t)}
 const d=document.createElement('div');d.textContent=m;if(bad)d.className='err';t.append(d);setTimeout(()=>d.remove(),2800)}
function res(r){toast(r.msg,!r.ok);return r}
const fmt=ts=>new Date(ts).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
function shell(){const el=$('header.top');if(!el)return;const b=document.body.dataset.base||'';
 const L=[['index.html','Home'],['pages/kiosk.html','Kiosk'],['pages/public-display.html','Display'],['pages/cashier.html','Cashier'],['pages/analytics.html','Analytics']];
 const here=location.pathname.split('/').pop()||'index.html';
 el.innerHTML=`<h1>🎓 NTC Tuition Queue Management System</h1><time id="clock"></time><nav>${L.map(([h,n])=>`<a href="${b}${h}" class="${h.endsWith(here)?'on':''}">${n}</a>`).join('')}<a href="#" id="reset">Reset Demo Data</a></nav>`;
 $('#reset').onclick=e=>{e.preventDefault();if(confirm('Reset all queue data?')){Q.reset();toast('Demo data reset')}};
 const tick=()=>$('#clock').textContent=new Date().toLocaleString([],{dateStyle:'full',timeStyle:'medium'});tick();setInterval(tick,1000)}
document.addEventListener('DOMContentLoaded',shell);
