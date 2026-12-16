// Validate the rendered static output. This test has no network dependency.
const {readFileSync,existsSync} = require("node:fs");
const assert=require("node:assert/strict");
const root="https://wdmarketing.co.uk";
const map=readFileSync("out/sitemap.xml","utf8");
const pages=[...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
const routes=new Map(),titles=new Set(),descriptions=new Set();
let images=0,links=0;
for(const path of pages) {
  const html=readFileSync("out"+(path==="/"?"/index":path)+".html","utf8");
  const unique=(pattern,kind)=>{const rows=[...html.matchAll(pattern)];assert.equal(rows.length,1,kind+" "+path);return rows[0][1]};
  unique(/<h1\b/g,"h1");
  const title=unique(/<title>(.*?)<\/title>/g,"title"),description=unique(/<meta name="description" content="([^"]+)"/g,"description");
  assert.equal(new URL(unique(/<link rel="canonical" href="([^"]+)"/g,"canonical")).href,root+path);
  assert.ok(!titles.has(title),"Duplicate title "+title);titles.add(title);
  assert.ok(!descriptions.has(description),"Duplicate description "+description);descriptions.add(description);
  assert.ok(!pages.includes("/HOME")&&!path.includes("?"));
  const hrefs=[...html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)].map(m=>m[1].replaceAll("&amp;","&"));
  assert.ok(!hrefs.some(h=>h.startsWith("/HOME")));
  routes.set(path,{html,hrefs});
  for(const [,src] of html.matchAll(/<img\b[^>]*?\bsrc="(\/[^"]+)"/g)){
    assert.ok(existsSync("out"+new URL(src,root).pathname),src);images++;
  }
}
for(const [page,{hrefs}] of routes){
  for(const href of hrefs.filter(h=>h.startsWith("/")||h.startsWith("#"))){
    const url=new URL(href,root+page);
    if(url.origin!==root)continue;
    const target=routes.get(url.pathname);
    assert.ok(target||existsSync("out"+url.pathname),page+" → "+href);
    if(url.hash && target)assert.ok(target.html.includes('id="'+url.hash.slice(1)+'"'),page+" → "+href);
    if(url.pathname==="/contact") assert.ok(!href.includes("utm_"),href);
    links++;
  }
}
const services={
  "paid-acquisition":"google-ads","meta-ads":"meta-ads","web-conversion":"website","ecommerce-web-design":"ecommerce",
  "social-media-management":"social","conversion-rate-optimisation":"cro","growth-infrastructure":"crm",
  "seo":"seo","technical-seo-london":"seo","local-seo-london":"seo"
};
function check(path,id) {
  assert.ok(routes.get(path).hrefs.includes("/contact?service="+id),path+" needs "+id);
}
for(const [slug,id] of Object.entries(services))check("/services/"+slug,id);
for(const id of ["website","website&plan=monthly","google-ads","meta-ads","ecommerce","social"])check("/pricing",id);
check("/services/web-conversion","ecommerce");
for(const option of ["new","existing"])check("/services/paid-acquisition","google-ads&campaign="+option);
check("/work/bunyan-london","website"); check("/work/exp-auto-parts","ecommerce");
check("/work/classic-kitchens-bathrooms-crm","crm");check("/work/classic-kitchens-bathrooms-crm","meta-ads");
const stages = ["stone-pro-worktops","bunyan-london","classic-kitchens-bathrooms-crm","marble-stone-polishing","london-marble-stone","exp-auto-parts"];
for (const slug of stages) {
  const page = routes.get("/work/"+slug);
  const art = page.html.match(/data-project-art="([a-z]+)"/)?.[1];
  assert.ok(art, "Missing project artwork for "+slug);
  for (const size of ["","-small"]) assert.ok(existsSync("out/images/studio/"+art+size+".webp"),slug+" artwork missing "+size);
  assert.ok(page.html.includes("Illustrative background"),slug+" needs artwork context");
}
console.log({pages:pages.length,uniqueTitles:titles.size,uniqueDescriptions:descriptions.size,links,images});
