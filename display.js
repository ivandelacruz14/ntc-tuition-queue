let sound=false,prev={};
function beep(){try{const c=new AudioContext(),o=c.createOscillator();o.connect(c.destination);o.frequency.value=880;o.start();o.stop(c.currentTime+.4)}catch(e){}}
function render(){Q.reload&&0;const s=Q.state,w=Q.waiting();
 $('#wins').innerHTML=s.w.map(x=>`<div class="card win ${x.cur?'busy':''}"><h3>Window ${x.id}</h3><div class="big">${x.open?(x.cur||'—'):'CLOSED'}</div><span class="pill ${x.open?'open':'closed'}">${x.open?(x.cur?'Serving':'Available'):'Closed'}</span></div>`).join('');
 s.w.forEach(x=>{if(sound&&x.cur&&prev[x.id]!==x.cur)beep();prev[x.id]=x.cur});
 const li=(a)=>a.length?a.map(t=>`<li><b>${t.id}</b><span>${t.level}</span></li>`).join(''):'<li class="empty">No one waiting</li>';
 $('#reg').innerHTML=li(w.filter(t=>t.lane==='R'));$('#pri').innerHTML=li(w.filter(t=>t.lane==='P'));
 const up=[...w.filter(t=>t.lane==='P'),...w.filter(t=>t.lane==='R')].slice(0,6);
 $('#up').innerHTML=up.length?up.map(t=>`<li><b>${t.id}</b><span class="pill ${t.lane}">${t.lane==='P'?'Priority':'Regular'}</span></li>`).join(''):'<li class="empty">Queue is empty</li>'}
Q.on(render);document.addEventListener('DOMContentLoaded',()=>{render();setInterval(()=>Q.reload(),3000);
 $('#snd').onclick=e=>{sound=!sound;e.target.textContent='Sound: '+(sound?'ON':'OFF');if(sound)beep();toast('Sound '+(sound?'enabled':'disabled'))};
 $('#fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>toast('Fullscreen unavailable',true))});
