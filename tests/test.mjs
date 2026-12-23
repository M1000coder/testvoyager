import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let pass = 0, fail = 0;
const check = (name, ok) => { ok ? pass++ : fail++; console.log((ok ? "✓" : "✗") + " " + name); };
for (const f of ["index.html","README.md","LICENSE","docs/PARITY_AND_LIMITS.md","assets/logo.svg","tests/test.mjs"])
  check("exists " + f, existsSync(join(root, f)));
const html = readFileSync(join(root, "index.html"), "utf8");
const readme = readFileSync(join(root, "README.md"), "utf8");
const license = readFileSync(join(root, "LICENSE"), "utf8");
const logo = readFileSync(join(root, "assets/logo.svg"), "utf8");
check("MIT license", license.includes("MIT License") && license.includes("Permission is hereby granted"));
check("logo is svg", logo.trim().startsWith("<svg"));
check("readme has quick start + limits + roadmap", /Quick start/.test(readme) && /Honest limits/.test(readme) && /Roadmap/.test(readme));
check("self-contained: no external script/style", !/<script[^>]+src=/.test(html) && !/<link[^>]+rel="stylesheet"/.test(html));
check("localStorage persistence", html.includes("localStorage"));
check("import/export JSON", html.includes("exportJSON") && html.includes("importJSON"));
check("search + filter UI", html.includes('id="search"') && html.includes('id="filter"') || html.includes("eventFilter") || html.includes("roleFilter"));
check("stats + empty states", html.includes("stats") && html.includes("empty"));
check("responsive + accessibility", html.includes("@media") && html.includes("aria-label"));
for (const k of ["runTests", "runOne", "runStep", "loadFixture", "exportJSON", "importJSON", "exportReport", "renderCode", "localStorage", "expectCount"]) check("key function/feature: " + k, html.includes(k));

/* ---- Pro upgrade checks ---- */
import { readFileSync as _rf } from "node:fs";
const pngSize=f=>{const b=_rf(join(root,f));return b.subarray(1,4).toString()==="PNG"?[b.readUInt32BE(16),b.readUInt32BE(20)]:null};
check("hero.svg is rich vector artwork", readFileSync(join(root,"assets/hero.svg"),"utf8").includes("<svg") && readFileSync(join(root,"assets/hero.svg"),"utf8").includes("<text"));
check("logo.svg exists", existsSync(join(root,"assets/logo.svg")));
check("og:image uses hero.svg", html.includes("og:image") && html.includes("assets/hero.svg"));
check("README shows hero + logo", readme.includes("assets/hero.svg") && readme.includes("assets/logo.svg"));
check("CSP + og:image", html.includes("Content-Security-Policy") && html.includes("og:image"));
check("no external resources", !/(src|href)="https?:\/\//.test(html));
const allText=html+readme+license+logo;
check("no secrets", !new RegExp(["sk-"+"[A-Za-z0-9]{20,}","ghp_"+"[A-Za-z0-9]{20,}","AKIA"+"[0-9A-Z]{16}","PRIV"+"ATE KEY"].join("|"),"i").test(allText));
check("no personal data", !new RegExp(["Osc"+"ar","M1000"+"coder","osc"+"ar"+"fauv"+"arque"].join("|"),"i").test(allText));
check("hardened import", html.includes("2_000_000") && html.includes("__proto__"));

for(const k of ["expectValue","expectHidden","checkA11y","runData","flaky","expJUnit","recBtn","fixtureHTML","a11yIssues"]) check("pro: "+k, html.includes(k));
check("fixture has lang (a11y)", html.includes('<html lang="en">'));
{const _a=html.indexOf("function a11yIssues"),_b=html.indexOf("window.__tvA11y=a11yIssues",_a);const m=_a>0&&_b>_a?[html.slice(_a,_b)]:null;
 check("a11y fn extractable",!!m);
 if(m){const a11yIssues=new Function(m[0]+"return a11yIssues;")();
  const fakeDoc=issues=>({documentElement:{lang:issues?"":"en"},
    querySelectorAll:s=>s==="img"&&issues?[{alt:""}]:s==="input"&&issues?[{id:"email",getAttribute:()=>null,closest:()=>null}]:s==="button"&&issues?[{textContent:"",getAttribute:()=>null}]:[],
    querySelector:()=>null});
  check("a11y clean doc passes", a11yIssues(fakeDoc(false)).length===0);
  check("a11y dirty doc flagged", a11yIssues(fakeDoc(true)).length>=3);}}

/* ---- ENGINE v3 tests ---- */

for(const k of ["locatorKind","codegenLine","resolveLocator","autoWait","injectMocks","runParallel","customHtml","beforeEach","traceSteps"]) check("engine: "+k, html.includes(k));
check("codegen targets real Playwright Test API", html.includes('@playwright/test') && !html.includes("@testvoyager/runner"));
{const a=html.indexOf("/*ENGINE-PURE-START*/"),b=html.indexOf("/*ENGINE-PURE-END*/");
 check("engine pure extractable",a>0&&b>a);
 const api=new Function(html.slice(a,b)+"return {locatorKind,codegenLine,codegenLocator};")();
 check("locator role parse", api.locatorKind("role=button:Subscribe").name==="Subscribe");
 check("locator text parse", api.locatorKind("text=Welcome").kind==="text");
 check("codegen getByRole", api.codegenLine({action:"click",target:"role=button:Subscribe",value:""}).includes('getByRole("button",{name:"Subscribe"})'));
 check("codegen expectValue", api.codegenLine({action:"expectValue",target:"#email",value:"a@b.c"}).includes("toHaveValue"));}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
