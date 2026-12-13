const el=id=>document.getElementById(id);
let rows=Array.from({length:120},(_,i)=>({
  id:'AI-'+(1001+i),task:['Draft audit summary','Classify policy updates','Summarize meeting','Prepare training notes','Review vendor responses'][i%5],
  data:['Confidential','Public','Internal','Public'][i%4],approved:i%7!==0,external:i%3===0,days:(i*7+4)%9,status:'Open'
}));
const historyLog=[], flagged=r=>assess(r).length>0, openCase=r=>r.status==='Open';
function metrics(){
  const pending=rows.filter(openCase);
  el('mins').value=el('rate').value;
  el('stats').innerHTML=[['Open requests',pending.length],['Flagged · open',pending.filter(flagged).length],
  ['Overdue · open',pending.filter(r=>r.days>3).length],['Potential hours', (rows.filter(r=>!flagged(r)).length*el('rate').value/60).toFixed(1)]]
  .map(([k,v])=>'<article>'+k+'<strong>'+v+'</strong></article>').join('');
}
function render(id){
  metrics();
  const matches=rows.filter(r=>({Open:openCase(r),Flagged:openCase(r)&&flagged(r),Overdue:openCase(r)&&r.days>3,Completed:!openCase(r),All:true})[el('filter').value]);
  const r=matches.find(x=>x.id===id)||matches[0];
  el('list').innerHTML=matches.map(x=>'<li><button class="'+(x===r?'active':'')+'" onclick="render(\''+x.id+'\')"><em>'+(!openCase(x)?x.status:flagged(x)?'Flagged':'Routine')+'</em>'+x.task+'<br><span>'+x.id+' · '+x.data+' · '+x.days+'d at intake review</span></button></li>').join('');
  if(!r){el('detail').textContent='No matching requests';return}
  el('detail').innerHTML='<small>'+r.id+' / '+r.status+'</small><h2>'+r.task+'</h2><p>'+r.data+' data · '+(r.external?'External':'Internal')+' audience<br>Tool approval '+(r.approved?'confirmed':'missing')+'</p><b>Policy checks</b><p>'+(assess(r).join('<br>')||'No exceptions detected')+'</p><b>Metadata-only prompt</b><p>Preview only. No data leaves this page.</p><textarea readonly aria-label="Review prompt">'+promptFor(r)+'</textarea><nav></nav>';
  if(openCase(r)) for(const action of ['Clear','Escalate']){
    const b=document.createElement('button');b.textContent=action;b.disabled=action==='Clear'&&flagged(r);
    if(!b.disabled)b.className='primary';
    b.onclick=()=>{
      const next=decide(r,action);
      rows[rows.indexOf(r)]=next;
      historyLog.push({timestamp:new Date().toISOString(),reviewer:'Demo reviewer',...next,reasons:assess(r)});
      render();
    };
    document.querySelector('aside nav').append(b);
  }
}
function download(name,value){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([value],{type:'application/octet-stream'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
el('csv').onclick=()=>download('requests.csv',['id,task,data,approved,external,days,status,flags',...rows.map(r=>[...Object.values(r),assess(r).join(' | ')].join(','))].join('\r\n'));
el('log').onclick=()=>download('decisions.json',JSON.stringify(historyLog,null,2));
el('rate').oninput=metrics;el('filter').onchange=()=>render();render();
