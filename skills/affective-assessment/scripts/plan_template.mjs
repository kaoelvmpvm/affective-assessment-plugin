import {readFileSync} from "node:fs";
import {createTemplatePlanner} from "./template_planner.mjs";
const read=p=>JSON.parse(readFileSync(new URL("../"+p,import.meta.url),"utf8"));
const index=read("templates/index.json");
const planner=createTemplatePlanner(index.items.map(t=>read(t.path)),read("references/matching_matrix.json").items);
if(!process.argv[2]){console.error("Usage: node scripts/plan_template.mjs handoff.json");process.exitCode=2;}else console.log(JSON.stringify(planner.plan(JSON.parse(readFileSync(process.argv[2],"utf8"))),null,2));
