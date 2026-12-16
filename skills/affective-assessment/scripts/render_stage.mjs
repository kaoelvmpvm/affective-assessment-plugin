import {readFileSync} from 'node:fs';
function renderStage(spec,report){
 const phase=spec.stages.find(s=>s.phase===report.phase);
 if(!phase)throw Error("未知階段");
 const plain=x=>String(x??"待確認").replace(/\r?\n/g," ").replace(/\|/g,"\\|").replace(/\bNE\b/g,"證據不足（待補充）");
 const cells=(r,n)=>Array.from({length:n},(_,i)=>plain(r?.[i]));
 let lines=[`# ${plain(report.topic)}｜${phase.name}`,"","01 條目設計 → 02 工具媒合 → 03 題目轉化 → 04 評分規準 → 05 品質檢核 → 06 文件交付","",`目前階段：${phase.name}｜版本：${plain(report.version)}｜狀態：${plain(report.status)}`,""];
 if(!Array.isArray(report.sections)||report.sections.length!==phase.sections.length)throw Error("固定章節數不符");
 phase.sections.forEach(([heading,cols],idx)=>{
 const s=report.sections[idx];if(s.heading!==heading)throw Error("章節順序錯誤："+heading);
 lines.push("## "+heading,"");
 if(cols.length){if(!Array.isArray(s.rows)||s.rows.some(r=>!Array.isArray(r)||r.length!==cols.length))throw Error("欄位數錯誤："+heading);
 lines.push("| "+cols.join(" | ")+" |","| "+cols.map(()=> "---").join(" | ")+" |");for(const r of (s.rows.length?s.rows:[cols.map((_,i)=>i===0?"無":"—")]))lines.push("| "+cells(r,cols.length).join(" | ")+" |");
 }else{if(typeof s.content!=="string")throw Error("缺內容："+heading);lines.push(s.content.replace(/\bNE\b/g,"證據不足（待補充）").replace(/^#{1,2}\s+/gm,"### "));}
 lines.push("");
 });
 lines.push(`資料來源：${plain(report.source)}｜驗證方式：${plain(report.validation)}｜下一步：${plain(report.next_step)}`);
 return lines.join("\n")+"\n";
}
if(!process.argv[2]){console.error('Usage: node scripts/render_stage.mjs report.json');process.exitCode=2;}else{const spec=JSON.parse(readFileSync(new URL('../rules/output_templates.json',import.meta.url),'utf8'));const report=JSON.parse(readFileSync(process.argv[2],'utf8'));process.stdout.write(renderStage(spec,report));}
