const {test}=require('node:test'), assert=require('node:assert/strict');
const {assess,decide,promptFor}=require('./policy');
const base={id:'AI-1',status:'Open',data:'Public',approved:true,external:false,days:1};
for(const data of ['Public','Internal','Confidential'])
 for(const external of [true,false])
  for(const approved of [true,false])
   test([data,external,approved].join('/'),()=>{
     const r={...base,data,external,approved};
     const safe=approved&&(data==='Public'||(data==='Internal'&&!external));
     assert.equal(assess(r).length===0,safe);
     if(safe) assert.equal(decide(r,'Clear').status,'Cleared');
     else assert.throws(()=>decide(r,'Clear'));
     assert.equal(decide(r,'Escalate').status,'Escalated');
   });
test('invalid classification',()=>assert.throws(()=>decide({...base,data:null},'Clear')));
test('no repeat decisions',()=>assert.throws(()=>decide(decide(base,'Clear'),'Escalate')));
test('exclude raw notes',()=>assert.ok(!promptFor({...base,notes:'PRIVATE'}).includes('PRIVATE')));
