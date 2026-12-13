// Fictional policy. A human must sign off even on routine requests.
function assess(r) {
  const reasons = [];
  if (!['Public','Internal','Confidential'].includes(r.data) ||
      typeof r.approved !== 'boolean' || typeof r.external !== 'boolean' ||
      !Number.isInteger(r.days) || r.days < 0) return ['Invalid intake'];
  if (!r.approved) reasons.push('Tool approval missing');
  if (r.data === 'Confidential') reasons.push('Confidential source');
  if (r.external && r.data !== 'Public') reasons.push('Non-public material sent externally');
  return reasons;
}
function decide(r,action) {
  if (r.status !== 'Open' || !['Clear','Escalate'].includes(action) ||
      (action==='Clear' && assess(r).length)) throw Error('Decision blocked');
  return {...r,status:action==='Clear'?'Cleared':'Escalated'};
}
function promptFor(r) {
  return 'Review request '+r.id+'. Classification: '+r.data+'. Flags: '+
    (assess(r).join(', ')||'none')+'. List missing evidence and questions for a human reviewer. Do not infer approval or request source documents.';
}
if(typeof module!=='undefined') module.exports={assess,decide,promptFor};
