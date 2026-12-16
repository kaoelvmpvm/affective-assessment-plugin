// deterministic design brief only; no AI-generated questionnaire.
export function createTemplatePlanner(templates,matrix){
 const tm=new Map(templates.map(t=>[t.template_id,t])), mm=new Map(matrix.map(x=>[x.tool_id+":"+x.construct_id,x]));
 const fail=s=>{throw Error(s)};
 function plan(h){
  if(!h||h.status!=="confirmed_matching_handoff"||h.kb_version!=="2.0"||h.matching_rule_version!=="1.1")fail("須取得工程三V1.1第二決議");
  if(!Array.isArray(h.items)||!h.items.length||new Set(h.items.map(i=>i.item_id)).size!==h.items.length||typeof h.topic!=="string"||!h.topic.trim())fail("交接不完整");
  const deferred=[],groups=new Map();
  for(const i of h.items){
   if(["item_id","statement","evidence_required","construct_id","note"].some(k=>typeof i[k]!=="string"||!i[k].trim()))fail("條目交接缺必要欄位");
   if(i.mode==="defer"){if(i.template_status!=="deferred")fail("暫緩狀態錯誤");deferred.push({item_id:i.item_id,construct_id:i.construct_id,statement:i.statement,reason:i.defer_reason??"teacher_or_feasibility_deferred",note:i.note});continue;}
   if(i.mode!=="existing_tool"||i.template_status!=="pending_stage4")fail("本版只允許既有T模板");
   const t=tm.get(i.tool_id),e=mm.get(i.tool_id+":"+i.construct_id),ad=t?.construct_adaptations.find(x=>x.construct_id===i.construct_id);
   if(!t||!e||e.fit==="×"||i.fit!==e.fit||!ad||ad.fit!==e.fit)fail("工具構念適用性不一致");
   if((e.fit!=="◎"||ad.review_flag)&&!(typeof i.adaptation_plan==="string"&&i.adaptation_plan.trim()))fail("缺教師確認補證計畫");
   if(!groups.has(t.template_id))groups.set(t.template_id,{template_id:t.template_id,name:t.name,purpose:t.purpose,core_blocks:t.core_blocks,replaceable_slots:t.replaceable_slots,default_design:t.default_design,usage_considerations:t.usage_considerations,usage_considerations_label:t.usage_considerations_label,source:t.source,scoring_handoff:t.scoring_handoff,items:[]});
   groups.get(t.template_id).items.push({item_id:i.item_id,construct_id:i.construct_id,statement:i.statement,evidence_required:i.evidence_required,fit:e.fit,source_reason:e.reason,adaptation:ad.adaptation,teacher_adaptation_plan:i.adaptation_plan??null,teacher_note:i.note,review_flag:ad.review_flag,evidence_mapping_status:"pending_item_to_block_mapping"});
  }
  if(h.template_generation_allowed!==!!groups.size)fail("交接生成權限不一致");
  return{status:groups.size?"template_design_brief":"deferred_only",topic:h.topic,template_rule_version:"1.0",templates:[...groups.values()],deferred_items:deferred,student_draft_status:"not_generated",rubric_status:"pending_stage5",teacher_review_required:true};
 }
 return{plan};
}
