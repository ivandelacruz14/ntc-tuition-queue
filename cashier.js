function render(){const s=Q.state,w=Q.waiting();
 $('#wins').innerHTML=s.w.map(x=>`<div class="card cwin"><h3>Window ${x.id}<span class="pill ${x.open?'open':'closed'}">${x.open?'OPEN':'CLOSED'}</span></h3>
 <div class="cur">${x.cur||'—'}</div><div class="row">
 <button class="btn gold" data-a="call" data-w="${x.id}" ${!x.open||x.cur?'disabled':''}>Call Next</button>
 <button class="btn green" data-a="done" data-w="${x.id}" ${x.cur?'':'disabled'}>Complete</button>
 <button class="btn red" data-a="skip" data-w="${x.id}" ${x.cur?'':'disabled'}>Skip</button>
 <button class="btn ghost" data-a="tog" data-w="${x.id}">${x.open?'Close':'Open'}</button></div></div>`).join('');
 const ord=[...w.filter(t=>t.lane==='P'),...w.filter(t=>t.lane==='R')];
 $('#wait').innerHTML=ord.length?ord.map(t=>`<li><b>${t.id}</b><span>${t.level} <span class="pill ${t.lane}">${t.lane==='P'?'Priority':'Regular'}</span></span></li>`).join(''):'<li class="empty">No tickets waiting</li>';
 $('#hist').innerHTML=s.h.length?s.h.slice(0,15).map(h=>`<li><span>${h.m}</span><span>${fmt(h.at)}</span></li>`).join(''):'<li class="empty">No activity yet</li>'}
document.addEventListener('DOMContentLoaded',()=>{
 $('#wins').onclick=e=>{const b=e.target.closest('button');if(!b)return;const w=+b.dataset.w,a=b.dataset.a;
  res(a==='call'?Q.call(w):a==='done'?Q.finish(w,'done'):a==='skip'?Q.finish(w,'skipped'):Q.toggle(w));render()};
 Q.on(render);render()});
