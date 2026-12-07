const Q=(()=>{
const KEY='ntc_queue_v1',bc=('BroadcastChannel'in window)?new BroadcastChannel('ntc_queue'):null;
const fresh=()=>({n:{R:0,P:0},t:[],w:[1,2,3,4].map(i=>({id:i,open:i<3,cur:null})),h:[],scn:'base'});
let s=load(),subs=[];
function load(){try{return JSON.parse(localStorage.getItem(KEY))||fresh()}catch(e){return fresh()}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}if(bc)bc.postMessage('u')}
function sync(){s=load();subs.forEach(f=>f())}
if(bc)bc.onmessage=sync;
addEventListener('storage',e=>{if(e.key===KEY||e.key===null)sync()});
const log=m=>{s.h.unshift({m,at:Date.now()});s.h=s.h.slice(0,50)};
const waiting=()=>s.t.filter(x=>x.st==='waiting').sort((a,b)=>a.at-b.at);
const err=m=>({ok:false,msg:m}),ok=m=>{save();return{ok:true,msg:m}};
const get=id=>s.t.find(x=>x.id===id);
return{
 get state(){return s},on:f=>subs.push(f),reload:sync,waiting:()=>waiting(),
 issue(level,lane){s=load();const k=lane==='P'?'P':'R';s.n[k]++;
  const id=k+'-'+String(s.n[k]).padStart(3,'0');
  const open=Math.max(1,s.w.filter(w=>w.open).length);
  const t={id,lane:k,level,st:'waiting',at:Date.now(),est:Math.max(2,Math.ceil((waiting().length+1)*3/open))};
  s.t.push(t);log(`Ticket ${id} issued (${level})`);save();return t},
 call(w){s=load();const win=s.w[w-1];
  if(!win.open)return err(`Window ${w} is closed`);
  if(win.cur)return err(`Window ${w} is busy. Complete or skip first`);
  const q=waiting(),t=q.find(x=>x.lane==='P')||q[0];
  if(!t)return err('No tickets waiting');
  t.st='serving';t.win=w;t.called=Date.now();win.cur=t.id;log(`Window ${w} called ${t.id}`);return ok(`Now serving ${t.id}`)},
 finish(w,status){s=load();const win=s.w[w-1];
  if(!win.cur)return err(`Window ${w} has no active ticket`);
  const t=get(win.cur);t.st=status;t.done=Date.now();win.cur=null;
  log(`Window ${w} ${status==='done'?'completed':'skipped'} ${t.id}`);return ok(`${t.id} ${status==='done'?'completed':'skipped'}`)},
 toggle(w){s=load();const win=s.w[w-1];
  if(win.cur&&win.open)return err('Finish the active transaction before closing');
  win.open=!win.open;log(`Window ${w} ${win.open?'opened':'closed'}`);return ok(`Window ${w} ${win.open?'OPEN':'CLOSED'}`)},
 setScn(k){s=load();s.scn=k;save()},
 reset(){s=fresh();save();subs.forEach(f=>f())},
 liveAvg(){const d=s.t.filter(x=>x.called);return d.length?d.reduce((a,x)=>a+(x.called-x.at),0)/d.length/60000:null}
}})();
