let level,lane;
const go=id=>{$$('.step').forEach(s=>s.classList.toggle('on',s.id===id))};
$$('[data-level]').forEach(b=>b.onclick=()=>{level=b.dataset.level;go('s-lane')});
$$('[data-lane]').forEach(b=>b.onclick=()=>{
 lane=b.dataset.lane;
 try{const t=Q.issue(level,lane);
  $('#tnum').textContent=t.id;$('#tinfo').textContent=`${level} · ${lane==='P'?'Priority':'Regular'} lane`;
  $('#test').textContent=`Estimated wait: about ${t.est} min`;$('#tdate').textContent=new Date().toLocaleString();
  go('s-ticket');toast(`Ticket ${t.id} generated`)}catch(e){toast('Could not generate ticket',true)}});
$('#print').onclick=()=>window.print();
$$('[data-home]').forEach(b=>b.onclick=()=>{level=lane=null;go('s-welcome')});
$('#start').onclick=()=>go('s-level');
$('#back').onclick=()=>go('s-level');
