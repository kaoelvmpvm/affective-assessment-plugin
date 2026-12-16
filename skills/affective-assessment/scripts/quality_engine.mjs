// Structural and review-record gate; no automatic semantic certification.
export function createQualityEngine({catalog,matrix,templates,rubricEngine,rules}){
 const C=new Map(catalog.map(x=>[x.id,x])), M=new Map(matrix.map(x=>[x.tool_id+":"+x.construct_id,x])), T=new Map(templates.map(x=>[x.template_id,x]));
 const NE=x=>typeof x==="string"&&x.trim().length>0, arr=x=>Array.isArray(x)?x:[], unique=a=>new Set(a).size===a.length, eq=(a,b)=>canonical(a)===canonical(b);
 function canonical(x){if(x===undefined)return "undefined";if(x===null||typeof x!=="object")return JSON.stringify(x);if(Array.isArray(x))return "["+x.map(canonical).join(",")+"]";return "{"+Object.keys(x).sort().map(k=>JSON.stringify(k)+":"+canonical(x[k])).join(",")+"}";}
 const grades=["A","B","C","D","E"],hardRules=rules.filter(x=>x.kind==="hard"),itemRules=rules.filter(x=>x.kind==="item_review"),globalRules=rules.filter(x=>x.kind==="global_review");
 function inspect(input){
 const issues=[],checks=[],add=(id,ok,detail,item_id=null)=>{checks.push({id,status:ok?"pass":"fail",detail,item_id});if(!ok)issues.push({id,severity:"blocking",detail,item_id,return_stage:rules.find(r=>r.id===id)?.return_stage??"2–5"});};
 const s=input?.stage2,m=input?.stage3,h=input?.stage5,b=h?.bundle; const si=arr(s?.confirmed_items),mi=arr(m?.items),bi=arr(b?.items),ds=arr(b?.drafts),rs=arr(b?.rubrics),active=bi.filter(x=>x.mode==="existing_tool");
 const ids=a=>a.map(x=>x.item_id);
 const validSnapshots=s?.confirmation_status==="confirmed"&&s?.kb_version==="2.0"&&s?.rule_version==="1.0"&&m?.status==="confirmed_matching_handoff"&&m?.kb_version==="2.0"&&m?.matching_rule_version==="1.1"&&h?.status==="teacher_confirmed_rubric_draft"&&h?.quality_check_pending===true&&h?.formal_validity==="not_established"&&NE(h?.version)&&NE(s?.topic)&&s.topic===m.topic&&m.topic===b?.topic&&si.length>0&&unique(ids(si))&&unique(ids(mi))&&unique(ids(bi))&&eq(ids(si).sort(),ids(mi).sort())&&eq(ids(mi).sort(),ids(bi).sort())&&si.every(x=>x.status==="confirmed");
 add("V01",!!validSnapshots,"三階段確認紀錄、版本、主題、條目清單");
 for(const i of si){
  const x=mi.find(z=>z.item_id===i.item_id),y=bi.find(z=>z.item_id===i.item_id);
  add("V01",!!x&&!!y&&i.primary_construct_id===x.construct_id&&i.statement===x.statement&&i.evidence_required===x.evidence_required&&eq(x,y),"逐條保留原條目、證據及媒合決議",i.item_id);
  const c=C.get(i.primary_construct_id);
  add("V02",!!c&&i.construct_name===c.name_zh&&i.domain===c.domain&&eq(i.curriculum_mapping,c.curriculum_mapping),"V2.0構念名稱、分類、課綱映射",i.item_id);
  const fit=x&&M.get(x.tool_id+":"+x.construct_id)?.fit;
  add("V02",!!x&&(x.mode==="defer"||x.mode==="existing_tool"&&fit===x.fit&&fit!=="×"&&!!fit&&!["C01","C11","C13"].includes(x.construct_id)),"既有工具原矩陣與待開發政策",i.item_id);
 }
 const expectedTools=[...new Set(active.map(i=>i.tool_id))].sort();
 add("V03",eq(ds.map(d=>d.selected_template_id).sort(),expectedTools),"草案工具恰為已選既有工具；暫緩項不得另生成");
 for(const d of ds){
  const t=T.get(d.selected_template_id),blocks=arr(d.blocks),em=arr(d.evidence_map),items=active.filter(i=>i.tool_id===d.selected_template_id), allowed=items.map(i=>i.item_id);
  const sourceIds=blocks.map(x=>x.source_core_block_id_or_added), core=t?.core_blocks??[];
  add("V03",!!t&&NE(d.student_instructions)&&d.teacher_review_status==="confirmed"&&blocks.length>0&&unique(blocks.map(x=>x.block_id))&&core.every((c,j)=>sourceIds.includes(c.id)&&(j===0||sourceIds.indexOf(core[j-1].id)<sourceIds.indexOf(c.id))),"學生說明、核心區塊及首現順序："+d.selected_template_id);
  add("V03",blocks.every(x=>{const source=core.find(c=>c.id===x.source_core_block_id_or_added);return NE(x.block_id)&&NE(x.prompt)&&NE(x.response_space)&&((source&&source.response_type===x.response_type)||x.source_core_block_id_or_added==="added"&&["ordinal","open","mixed","sequence","stimulus","statement"].includes(x.response_type))&&Array.isArray(x.linked_item_ids)&&unique(x.linked_item_ids)&&x.linked_item_ids.every(id=>allowed.includes(id))&&(x.response_type!=="ordinal"||arr(x.anchors_if_ordinal).length>=2&&arr(x.anchors_if_ordinal).every(NE)&&unique(x.anchors_if_ordinal));}),"題目格式、來源區塊、量尺及條目外鍵："+d.selected_template_id);
  add("V03",unique(ids(em))&&eq(ids(em).sort(),[...allowed].sort())&&em.every(e=>{const i=items.find(x=>x.item_id===e.item_id);return !!i&&e.construct_id===i.construct_id&&e.evidence_required===i.evidence_required&&NE(e.adaptation_applied)&&e.review_status==="confirmed"&&arr(e.block_ids).length>0&&unique(e.block_ids)&&e.block_ids.every(id=>blocks.some(x=>x.block_id===id&&arr(x.linked_item_ids).includes(i.item_id)));})&&blocks.every(x=>arr(x.linked_item_ids).every(id=>em.some(e=>e.item_id===id&&arr(e.block_ids).includes(x.block_id)))),"題目、必要證據與條目雙向映射："+d.selected_template_id);
 }
 try{const v=rubricEngine.validate(b);const d=h?.decision;add("V04",d?.teacher_confirmed===true&&d?.confirmation_status==="confirmed"&&d?.semantic_review_confirmed===true&&d.version===h.version&&NE(d.review_note)&&eq(arr(d.item_ids).sort(),v.items.map(x=>x.item_id).sort()),"重新執行規準檢核與教師確認契約");}catch(e){add("V04",false,"規準檢核："+e.message);}
 for(const r of rs){
  const a=r.anchor_examples,bd=arr(r.boundary_examples);
  add("V05",a?.status==="synthetic"&&grades.every(g=>NE(a.examples?.[g]))&&unique(grades.map(g=>a.examples?.[g]))&&bd.length===4&&grades.slice(0,4).every((g,j)=>bd.some(x=>x.higher===g&&x.lower===grades[j+1]&&NE(x.example)&&NE(x.distinction)))&&NE(r.feedback_guidance)&&NE(r.interpretation_limits),"合成五級錨例、四組相鄰界線、回饋及解讀限制",r.item_id);
 }
 add("V05",active.length>0?rs.length===active.length:rs.length===0,"評分材料涵蓋全部非暫緩條目");
 const target={stage2:s,stage3:m,stage5:h};
 const review=input?.review, bound=!!review&&eq(review.reviewed_artifacts,target);
 const expected=[...active.flatMap(i=>itemRules.map(r=>({id:r.id,item_id:i.item_id}))),...(active.length?globalRules.map(r=>({id:r.id,item_id:null})):[])];
 const records=arr(review?.records);
 if(active.length&&(!bound||records.length!==expected.length||!unique(records.map(r=>r.id+":"+String(r.item_id??null)))))issues.push({id:"V05",severity:"pending",detail:"專業審查紀錄未完整綁定本次確認內容",return_stage:"6"});
 const semantic=[];
 for(const e of expected){
  const r=bound?records.find(x=>x.id===e.id&&(x.item_id??null)===e.item_id):null;
  const valid=!!r&&["pass","revise","pending"].includes(r.status)&&NE(r.observation)&&Array.isArray(r.evidence_refs)&&r.evidence_refs.length>0&&r.evidence_refs.every(NE);
  const status=valid?r.status:"pending";semantic.push({...e,status,observation:valid?r.observation:"尚未提供具體審查理由及證據位置",evidence_refs:valid?r.evidence_refs:[]});
  if(status!=="pass")issues.push({...e,severity:status==="revise"?"blocking":"pending",detail:valid?r.observation:"待AI與教師專業審查",return_stage:rules.find(x=>x.id===e.id)?.return_stage??"6"});
 }
 const final=review?.final_teacher_decision;
 const finalOk=bound&&final?.teacher_confirmed===true&&final?.status==="confirmed"&&final?.version===h?.version&&NE(final?.note);
 if(active.length&&!finalOk)issues.push({id:"V05",severity:"pending",detail:"教師尚未確認本版本品質審查結果",return_stage:"6"});
 const status=issues.some(x=>x.severity==="blocking")?"revision_required":!active.length?"deferred_only":issues.length?"review_pending":"ready_for_teacher_classroom_use";
 return{status,checks,semantic,issues,counts:{structural_pass:checks.filter(x=>x.status==="pass").length,structural_fail:checks.filter(x=>x.status==="fail").length,semantic_pass:semantic.filter(x=>x.status==="pass").length,semantic_pending:semantic.filter(x=>x.status==="pending").length,semantic_revise:semantic.filter(x=>x.status==="revise").length},formal_validity:"not_established",limitations:"結構檢核不驗證語意、健康事實、教師身分或信效度；專業審查紀錄及教師決議須真實取得，不可由AI自行填寫確認。"};
 }
 function packageMaterials(input){const result=inspect(input);if(result.status!=="ready_for_teacher_classroom_use")return {status:result.status,report:result,materials:null};
 const b=input.stage5.bundle;
 const student={topic:b.topic,forms:b.drafts.map(d=>({student_instructions:d.student_instructions,blocks:d.blocks.map(x=>({prompt:x.prompt,response_type:x.response_type,anchors:x.response_type==="ordinal"?x.anchors_if_ordinal:undefined,response_space:x.response_space}))}))};
 const teacher={topic:b.topic,version:input.stage5.version,items:b.items.filter(i=>i.mode==="existing_tool"),rubrics:b.rubrics,tool_usage:b.drafts.map(d=>({template_id:d.selected_template_id,usage_considerations:T.get(d.selected_template_id).usage_considerations})),evidence_maps:b.drafts.map(d=>({template_id:d.selected_template_id,evidence_map:d.evidence_map}))};
 const design={topic:b.topic,version:input.stage5.version,constructs:input.stage2.confirmed_items.map(i=>({item_id:i.item_id,statement:i.statement,construct_id:i.primary_construct_id,curriculum_mapping:i.curriculum_mapping})),matching:input.stage3.items,source_tools:b.drafts.map(d=>({template_id:d.selected_template_id,source:T.get(d.selected_template_id).source})),deferred:b.items.filter(i=>i.mode==="defer"),quality_report:result,formal_validity:"not_established"};
 return {status:result.status,report:result,materials:{student,teacher,design}};
 }
 return{inspect,packageMaterials};
}
