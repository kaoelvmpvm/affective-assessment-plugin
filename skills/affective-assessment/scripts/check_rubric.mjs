import {readFileSync} from "node:fs";
import {createRubricEngine} from "./rubric_engine.mjs";
const routes=JSON.parse(readFileSync(new URL("../rubrics/routing.json",import.meta.url),"utf8")).items;
const engine=createRubricEngine(routes);if(!process.argv[2]){console.error("Usage: node scripts/check_rubric.mjs bundle.json");process.exitCode=2;}else console.log(JSON.stringify(engine.validate(JSON.parse(readFileSync(process.argv[2],"utf8"))),null,2));
