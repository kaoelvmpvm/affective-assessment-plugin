import {readFileSync} from "node:fs";
import {createRubricEngine} from "./rubric_engine.mjs";
import {createQualityEngine} from "./quality_engine.mjs";
const read=p=>JSON.parse(readFileSync(new URL("../"+p,import.meta.url),"utf8"));
const sources=[...read("rules/item_generation_sources.json").items,...read("rules/scoring_sources.json").items];
const urls=sources.flatMap(s=>[...JSON.stringify(s).matchAll(/https?:\/\/[^\s"'<>\\，。；、）】]+/g)].map(m=>m[0].replace(/[).,;]+$/,"")));
const sourceConfig={sourceIds:[...new Set(sources.map(s=>s.id))],bundlePaths:(()=>{try{return read("references/bundle_manifest.json").files.map(f=>f.path)}catch{return read("skills/affective-assessment/references/bundle_manifest.json").files.map(f=>f.path)}})(),urls};
const engine=createQualityEngine({catalog:read("references/constructs.json").items,matrix:read("references/matching_matrix.json").items,templates:read("templates/index.json").items.map(t=>read(t.path)),rubricEngine:createRubricEngine(read("rubrics/routing.json").items),rules:read("rules/quality_check.json").rules,sourceConfig});
if(!process.argv[2]){console.error("Usage: node scripts/check_quality.mjs input.json [--package]");process.exitCode=2;}else{const x=JSON.parse(readFileSync(process.argv[2],"utf8"));console.log(JSON.stringify(process.argv.includes("--package")?engine.packageMaterials(x):engine.inspect(x),null,2));}
