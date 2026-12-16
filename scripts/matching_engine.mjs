// Deterministic reference engine; no external dependencies.
export function createMatcher(kb){
 const fail=s=>{throw Error(s)}, F=["×","△","○","◎"];
 const C=new Map(kb.constructs.map(x=>[x.id,x])), P=new Map(kb.prototypes.map(x=>[x.id,x])), T=new Map(kb.tools.map(x=>[x.id,x])), R=new Map(kb.constructRules.map(x=>[x.construct_id,x])), L=new Map(kb.prototypeLinks.map(x=>[x.construct_id,x])), M=new Map(kb.matrix.map(x=>[x.tool_id+":"+x.construct_id,x]));
 const tids=[...T.keys()].sort(), get=(t,c)=>M.get(t+":"+c);
 if(kb.manifest.version!=="2.0"||C.size!==17||P.size!==12||T.size!==10||M.size!==170||kb.matrix.length!==170||L.size!==17||R.size!==17)fail("知識庫版本或筆數錯誤");
 for(const c of C.keys()){const l=L.get(c);if(!l||!R.has(c)||[...l.primary,...l.auxiliary].some(p=>!P.has(p))||new Set([...l.primary,...l.auxiliary]).size!==l.primary.length+l.auxiliary.length)fail("原型關聯錯誤 "+c);for(const t of tids){const e=get(t,c);if(!e||!F.includes(e.fit)||!e.reason)fail("矩陣錯誤 "+t+":"+c);}}
 function lookup(c){
  if(!C.has(c))fail("未知構念 "+c);
  const groups=Object.fromEntries([...F].reverse().map(f=>[f,tids.filter(t=>get(t,c).fit===f).map(t=>{const e=get(t,c),o=T.get(t);return {tool_id:t,tool_name:o.name,template_name:o.template_name,fit:e.fit,reason:e.reason,source:e.source,analysis_file:o.source.analysis_file,source_location:o.source.location_in_latest_analysis,primary_prototypes:o.primary_prototypes,auxiliary_prototypes:o.auxiliary_prototypes,review_flag:t==="T01"&&["C03","C05"].includes(c)?"總表○、原分析部分／轉化，須審核":null,action:{"◎":"核對具體條目及證據；不沿用原評分","○":"補足提問或獨立證據","△":"實質轉化題幹、作答或評分","×":"不推薦"}[f]};})]));
  const l=L.get(c),pm=id=>({id,name:P.get(id).name_zh,purpose:P.get(id).purpose});
  return{construct_id:c,construct_name:C.get(c).name_zh,groups,gap:groups["◎"].length?"direct_available":groups["○"].length||groups["△"].length?"adaptation_only":"no_existing_candidate",prototype_candidates:{...l,primary:l.primary.map(pm),auxiliary:l.auxiliary.map(pm)}};
 }
 function match(input){
  if(!input||input.confirmation_status!=="confirmed")fail("第一決議未確認");
  if(input.kb_version!=="2.0"||input.rule_version!=="1.0")fail("版本不相容");
  if(typeof input.topic!=="string"||!input.topic.trim())fail("缺主題");
  const items=input.confirmed_items,max=input.max_tools??2;
  if(!Array.isArray(items)||!items.length||new Set(items.map(x=>x.item_id)).size!==items.length)fail("缺條目或編號重複");
  if(!Number.isInteger(max)||max<1||max>10)fail("工具上限須1至10");
  const details=items.map(i=>{
   const c=C.get(i.primary_construct_id);
   if(!c||i.construct_name!==c.name_zh||i.domain!==c.domain)fail("構念名稱或分類不符V2.0");
   if(i.status!=="confirmed"||["item_id","statement","evidence_required"].some(k=>typeof i[k]!=="string"||!i[k].trim()))fail("未確認或缺必要欄位");
   if(!["適切","條件式","不適切","appropriate","conditional","inappropriate","candidate_with_scope","conditional_only"].includes(i.feasibility))fail("未知可行性");
   let blocked=null;
   if(["不適切","inappropriate"].includes(i.feasibility))blocked="不適切，返回工程二";
   else if(c.id==="C11"&&!(i.longitudinal_confirmed===true&&typeof i.longitudinal_plan==="string"&&i.longitudinal_plan.trim()))blocked="C11未確認縱向評量機會";
   else if(["條件式","conditional","conditional_only"].includes(i.feasibility)&&!(i.conditions_confirmed===true&&typeof i.conditions_note==="string"&&i.conditions_note.trim()))blocked="尚未確認可行性條件";
   return{...lookup(c.id),item_id:i.item_id,statement:i.statement,evidence_required:i.evidence_required,feasibility:i.feasibility,blocked_reason:blocked,construct_boundary:R.get(c.id).limits,semantic_review:"須逐條核對實際情境、證據、原任務及時程；矩陣僅供構念層級候選。"};
  });
  const active=details.filter(x=>!x.blocked_reason), candidates=tids.filter(t=>active.some(x=>get(t,x.construct_id).fit!=="×")),plans=[];
  const vector=ids=>active.map(x=>Math.max(0,...ids.map(t=>F.indexOf(get(t,x.construct_id).fit))));
  function enumerate(start,ids){if(ids.length){const v=vector(ids);if(ids.every((_,i)=>{const w=vector(ids.filter((_,j)=>j!==i));return v.some((n,j)=>n>w[j]);}))plans.push({ids,v});}if(ids.length<max)for(let i=start;i<candidates.length;i++)enumerate(i+1,[...ids,candidates[i]]);}
  enumerate(0,[]);
  const dom=(a,b)=>a.ids.length<=b.ids.length&&a.v.every((n,i)=>n>=b.v[i])&&(a.ids.length<b.ids.length||a.v.some((n,i)=>n>b.v[i]));
  const groups=new Map();
  for(const q of plans.filter(b=>!plans.some(a=>dom(a,b)))){
   const key=q.ids.length+":"+q.v.join("");
   if(!groups.has(key))groups.set(key,{tool_count:q.ids.length,quality_vector:q.v.map(n=>F[n]),direct_candidate_count:q.v.filter(n=>n===3).length,partial_count:q.v.filter(n=>n===2).length,adaptation_count:q.v.filter(n=>n===1).length,uncovered_count:q.v.filter(n=>n===0).length,alternatives:[]});
   groups.get(key).alternatives.push({tool_ids:q.ids,assignments:active.map((x,i)=>({item_id:x.item_id,construct_id:x.construct_id,best_fit:F[q.v[i]],candidate_tool_ids:q.v[i]===0?[]:q.ids.filter(t=>F.indexOf(get(t,x.construct_id).fit)===q.v[i])}))});
  }
  return{status:"draft_for_second_teacher_decision",topic:input.topic,kb_version:"2.0",matching_rule_version:"1.0",max_tools:max,max_tools_is_default:input.max_tools===undefined,item_details:details,active_item_order:active.map(x=>x.item_id),plan_groups:[...groups.values()].sort((a,b)=>b.direct_candidate_count-a.direct_candidate_count||b.partial_count-a.partial_count||b.adaptation_count-a.adaptation_count||a.tool_count-b.tool_count||a.quality_vector.join("").localeCompare(b.quality_vector.join(""))),coverage:{confirmed_item_count:details.length,blocked_items:details.filter(x=>x.blocked_reason).map(x=>x.item_id),no_existing_candidate_items:active.filter(x=>x.gap==="no_existing_candidate").map(x=>x.item_id),adaptation_only_items:active.filter(x=>x.gap==="adaptation_only").map(x=>x.item_id),all_items_have_direct_candidate:active.length===details.length&&active.every(x=>x.gap==="direct_available"),all_items_directly_reachable_within_budget:active.length===details.length&&plans.some(q=>q.v.every(n=>n===3))},limitations:["不以序位相加、平均或百分比代表效度。兩個○不可合併成◎。","同工具多條目須獨立證據，不重複計分。","所有方案均須語意審查與教師決議；新P只是研發方向。"]};
 }
 function confirm(result,d){
  if(!result||result.status!=="draft_for_second_teacher_decision"||result.kb_version!=="2.0"||result.matching_rule_version!=="1.0"||!d||d.confirmation_status!=="confirmed"||d.teacher_confirmed!==true)fail("第二決議未確認");
  if(!Array.isArray(d.items)||d.items.length!==result.item_details.length||new Set(d.items.map(x=>x.item_id)).size!==d.items.length)fail("逐條決議不得遺漏");
  const final=result.item_details.map(x=>{
   const z=d.items.find(y=>y.item_id===x.item_id),base={item_id:x.item_id,construct_id:x.construct_id,statement:x.statement,evidence_required:x.evidence_required};
   if(!z||!["existing_tool","new_prototype","defer"].includes(z.mode)||typeof z.note!=="string"||!z.note.trim())fail("缺決議理由");
   if(x.blocked_reason&&z.mode!=="defer")fail("未滿足條件須暫緩");
   if(z.mode==="defer")return{...base,mode:z.mode,note:z.note,template_status:"deferred"};
   if(z.semantic_review_confirmed!==true)fail("尚未確認具體證據");
   const plan=typeof z.adaptation_plan==="string"&&z.adaptation_plan.trim();
   if(z.mode==="existing_tool"){const e=[...x.groups["◎"],...x.groups["○"],...x.groups["△"]].find(q=>q.tool_id===z.tool_id);if(!e)fail("不得選×或未知工具");if((e.fit!=="◎"||e.review_flag)&&!plan)fail("須補證／轉化計畫");return{...base,mode:z.mode,tool_id:e.tool_id,fit:e.fit,adaptation_plan:z.adaptation_plan??null,note:z.note,template_status:"pending_stage4"};}
   const allowed=[...x.prototype_candidates.primary,...x.prototype_candidates.auxiliary].map(q=>q.id);
   if(!Array.isArray(z.prototype_ids)||!z.prototype_ids.length||new Set(z.prototype_ids).size!==z.prototype_ids.length||z.prototype_ids.some(id=>!allowed.includes(id))||!plan)fail("新原型須合適編碼及研發計畫");
   return{...base,mode:z.mode,prototype_ids:z.prototype_ids,adaptation_plan:z.adaptation_plan,note:z.note,template_status:"new_design_pending_stage4"};
  });
  if(new Set(final.filter(x=>x.mode==="existing_tool").map(x=>x.tool_id)).size>result.max_tools)fail("超過工具上限");
  return{status:"confirmed_matching_handoff",topic:result.topic,kb_version:"2.0",matching_rule_version:"1.0",items:final,template_generation_allowed:final.some(x=>x.mode!=="defer"),limitations:"教師決議不等於效度證明"};
 }
 return{lookup,match,confirm};
}
