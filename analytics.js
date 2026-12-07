const SC={base:['Baseline',45.1,'4:14',79,87.7],A:['Scenario A',32.4,'3:50',61,84.2],B:['Scenario B',21.8,'3:20',44,80.1],C:['Scenario C',14.2,'2:55',31,76.5],D:['Scenario D',9.6,'2:30',22,71.3]};
const curve=avg=>Array.from({length:30},(_,i)=>+(avg*(.5+.9*Math.sin(Math.PI*(i+2)/34))+((i*7)%5)*avg*.02).toFixed(1));
function render(){const k=Q.state.scn in SC?Q.state.scn:'base',[n,avg,ms,mq,ut]=SC[k];
 $$('.tabs .btn').forEach(b=>b.classList.toggle('on',b.dataset.s===k));
 $('#kpis').innerHTML=[['Average Wait Time',avg+' min'],['Target Wait Time','≤ 15 min'],['Min Served',ms],['Max Queue',mq],['Cashier Utilization',ut+'%']]
  .map(([a,b])=>`<div class="card"><div class="kpi">${b}<small>${a}</small></div></div>`).join('');
 const d=curve(avg),mx=Math.max(...d,20);
 $('#chart').innerHTML=d.map((v,i)=>`<div class="bar ${v>15?'hi':''}" style="height:${v/mx*100}%" title="Min ${i+1}: ${v} min"></div>`).join('')+`<div class="target" style="bottom:${15/mx*100}%"></div>`;
 $('#ctitle').textContent=`30-Minute Wait Timeline: ${n} (dashed line = 15 min target; gold bars exceed it)`;
 const l=Q.liveAvg();$('#live').textContent=l===null?'No live tickets served yet. Use the Kiosk and Cashier to generate data.':`Live demo average wait: ${l.toFixed(2)} min across ${Q.state.t.filter(t=>t.called).length} called ticket(s).`}
document.addEventListener('DOMContentLoaded',()=>{
 $('#tabs').innerHTML=Object.entries(SC).map(([k,v])=>`<button class="btn ghost" data-s="${k}">${v[0]}</button>`).join('');
 $('#tabs').onclick=e=>{const b=e.target.closest('button');if(b){Q.setScn(b.dataset.s);render();toast('Showing '+SC[b.dataset.s][0])}};
 Q.on(render);render()});
