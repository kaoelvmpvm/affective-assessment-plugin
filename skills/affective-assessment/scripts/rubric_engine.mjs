// deterministic structural checks; no automated student grading
export function createRubricEngine(routes){
 const map=new Map(routes.map(x=>[x.template_id+":"+x.construct_id,x])),G=["A","B","C","D","E"],fail=s=>{throw Error(s)},nonempty=x=>typeof x==="string"&&x.trim().length>0;
 function validateNumeric(n){
  if(!n||!Array.isArray(n.components)||!n.components.length||n.components.length>30||!nonempty(n.aggregation_rationale))fail("缺同構念分項及合計理由");
  let reachable=new Set([0]),ids=new Set();
  for(const c of n.components){if(!nonempty(c.id)||ids.has(c.id)||!nonempty(c.block_id)||!Array.isArray(c.scores)||!c.scores.length||c.scores.some(s=>!Number.isSafeInteger(s)||s<0||s>10000)||new Set(c.scores).size!==c.scores.length)fail("分項無效：整數分值、唯一編號與證據區塊");ids.add(c.id);const next=new Set();for(const a of reachable)for(const b of c.scores){next.add(a+b);if(next.size>20000)fail("可達分數空間超過檢查上限");}reachable=next;}
  if(!Array.isArray(n.bands)||n.bands.length!==5||!G.every((g,i)=>n.bands[i].grade===g))fail("須依A至E設定五級");
  const scores=[...reachable].sort((a,b)=>a-b),lo=scores[0],hi=scores.at(-1),count={};
  for(let i=0;i<5;i++){const b=n.bands[i];if(!Number.isSafeInteger(b.min)||!Number.isSafeInteger(b.max)||b.min>b.max||b.min<lo||b.max>hi)fail("界線無效 "+b.grade);if(i&&n.bands[i-1].min!==b.max+1)fail("界線重疊或缺口 "+b.grade);count[b.grade]=scores.filter(s=>s>=b.min&&s<=b.max).length;if(!count[b.grade])fail("不可達等級 "+b.grade);}
  if(n.bands[0].max!==hi||n.bands[4].min!==lo)fail("未覆蓋最小或最大可達分數");
  return{minimum:lo,maximum:hi,attainable_count:scores.length,attainable_by_grade:count};
 }
 function validateOrdinal(o){
  if(!o||!nonempty(o.block_id)||!Array.isArray(o.options)||o.options.length<5||!nonempty(o.direction_rationale))fail("序位需至少五個可區分的有效類別及方向理由");
  const labels=new Set(),ids=new Set();let last=-1;for(const x of o.options){if(!nonempty(x.id)||ids.has(x.id)||!nonempty(x.label)||labels.has(x.label)||!G.includes(x.grade)||G.indexOf(x.grade)<last)fail("選項重複、等級缺漏或排序錯誤");ids.add(x.id);labels.add(x.label);last=G.indexOf(x.grade);}
  if(!G.every(g=>o.options.some(x=>x.grade===g)))fail("五級未全覆蓋");return{option_count:o.options.length};
 }
 function validate(bundle){
  if(!bundle||bundle.status!=="teacher_confirmed_template_draft"||bundle.teacher_review_status!=="confirmed"||bundle.kb_version!=="2.0"||bundle.matching_rule_version!=="1.1"||!nonempty(bundle.topic))fail("工程四教師確認尚未完成");
  if(!Array.isArray(bundle.items)||!bundle.items.length||new Set(bundle.items.map(i=>i.item_id)).size!==bundle.items.length)fail("缺確認條目或編號重複");
  if(!Array.isArray(bundle.drafts)||!Array.isArray(bundle.rubrics))fail("缺模板或規準");
  const results=[];
  for(const i of bundle.items){
   if(!nonempty(i.item_id)||!nonempty(i.statement)||!nonempty(i.evidence_required))fail("條目資料不全");
   if(i.mode==="defer"){if(bundle.rubrics.some(r=>r.item_id===i.item_id))fail("暫緩項不得評分");continue;}
   const route=map.get(i.tool_id+":"+i.construct_id);if(i.mode!=="existing_tool"||!route||route.fit!==i.fit)fail("媒合不一致");
   if((route.fit!=="◎"||route.review_flag)&&!nonempty(i.adaptation_plan))fail("缺已確認轉化計畫");
   const d=bundle.drafts.find(d=>d.selected_template_id===i.tool_id);if(!d||d.teacher_review_status!=="confirmed"||!Array.isArray(d.blocks)||!Array.isArray(d.evidence_map)||new Set(d.blocks.map(b=>b.block_id)).size!==d.blocks.length)fail("模板未確認或區塊重複");
   const e=d.evidence_map.find(x=>x.item_id===i.item_id);if(!e||e.construct_id!==i.construct_id||e.review_status!=="confirmed"||!Array.isArray(e.block_ids)||!e.block_ids.length||new Set(e.block_ids).size!==e.block_ids.length||e.block_ids.some(id=>!d.blocks.some(b=>b.block_id===id&&["ordinal","open","mixed","sequence"].includes(b.response_type)&&Array.isArray(b.linked_item_ids)&&b.linked_item_ids.includes(i.item_id))))fail("缺可判讀證據映射");
   const rs=bundle.rubrics.filter(r=>r.item_id===i.item_id);if(rs.length!==1)fail("每條必須一份規準");
   const r=rs[0];if(r.construct_id!==i.construct_id||r.template_id!==i.tool_id||!route.default_modes.includes(r.mode)||!nonempty(r.criterion)||!nonempty(r.boundary_rationale)||!Array.isArray(r.evidence_block_ids)||r.evidence_block_ids.length!==e.block_ids.length||new Set(r.evidence_block_ids).size!==r.evidence_block_ids.length||r.evidence_block_ids.some(id=>!e.block_ids.includes(id)))fail("規準未對齊證據");
   if(!r.levels||!G.every(g=>nonempty(r.levels[g]))||new Set(G.map(g=>r.levels[g].trim())).size!==5)fail("五級描述缺漏或重複");
   if(r.missing_policy!=="NE_separate"||r.usage_considerations_reviewed!==true)fail("須區分缺答及檢查工具使用建議注意事項");
   let summary=null;
   if(r.mode==="numeric"){if(r.numeric?.components?.some(c=>!e.block_ids.includes(c.block_id))||r.numeric?.components?.some(c=>c.construct_id!==i.construct_id))fail("數值分項未對應同一構念證據");summary=validateNumeric(r.numeric);}
   if(r.mode==="ordinal"){if(!e.block_ids.includes(r.ordinal?.block_id)||!d.blocks.some(b=>b.block_id===r.ordinal.block_id&&b.response_type==="ordinal"&&Array.isArray(b.anchors_if_ordinal)&&b.anchors_if_ordinal.length===r.ordinal.options?.length&&b.anchors_if_ordinal.every((label,j)=>label===r.ordinal.options[j].label)))fail("量尺映射與教師確認選項不一致");summary=validateOrdinal(r.ordinal);}
   results.push({item_id:i.item_id,construct_id:i.construct_id,mode:r.mode,summary,status:"structural_pass_semantic_review_required"});
  }
  if(bundle.rubrics.length!==results.length||new Set(bundle.rubrics.map(r=>r.item_id)).size!==results.length)fail("規準含未確認或重複條目");
  return{status:"rubric_draft_structural_pass",items:results,limitations:"程式僅檢查結構與可達界線，語意、分值合理性及有效性須教師審查。"};
 }
 function confirm(bundle,decision){const v=validate(bundle);if(!decision||decision.teacher_confirmed!==true||decision.confirmation_status!=="confirmed"||!nonempty(decision.version)||!nonempty(decision.review_note)||decision.semantic_review_confirmed!==true||!Array.isArray(decision.item_ids)||decision.item_ids.length!==v.items.length||new Set(decision.item_ids).size!==v.items.length||v.items.some(i=>!decision.item_ids.includes(i.item_id)))fail("教師未逐條確認規準與語意");return{status:"teacher_confirmed_rubric_draft",version:decision.version,bundle,decision,validation:v,formal_validity:"not_established",quality_check_pending:true};}
 return{validateNumeric,validateOrdinal,validate,confirm};
}
