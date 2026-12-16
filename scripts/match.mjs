import {readFileSync} from "node:fs";
import {createMatcher} from "./matching_engine.mjs";
const read=p=>JSON.parse(readFileSync(new URL("../"+p,import.meta.url),"utf8"));
const matcher=createMatcher({manifest:read("references/manifest.json"),constructs:read("references/constructs.json").items,prototypes:read("references/prototypes.json").items,tools:read("references/assessment_tools.json").items,matrix:read("references/matching_matrix.json").items,constructRules:read("rules/construct_generation.json").items,prototypeLinks:read("rules/construct_prototype_matching.json").items});
const [cmd,a,b]=process.argv.slice(2),file=p=>JSON.parse(readFileSync(p,"utf8"));
if(cmd==="lookup")console.log(JSON.stringify(matcher.lookup(a),null,2));else if(cmd==="match")console.log(JSON.stringify(matcher.match(file(a)),null,2));else if(cmd==="confirm")console.log(JSON.stringify(matcher.confirm(file(a),file(b)),null,2));else{console.error("Usage: lookup C16 | match input.json | confirm result.json decision.json");process.exitCode=2;}
