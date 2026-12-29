const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/catalan-arc-atelier/";
const known=new Set(fs.readdirSync(root,{recursive:true})
  .filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});

async function run(browser,url,width,motion){
  const c=await browser.newContext({viewport:{width,height:900},
    hasTouch:width<=390,reducedMotion:motion});
  const p=await c.newPage(),errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  assert.equal((await p.goto(url)).status(),200);
  await p.getByRole("link",{name:"Enter the path lab ↗"}).click();
  const read=id=>p.locator("#"+id).textContent();
  const value=id=>p.locator("#"+id).inputValue();
  const click=async id=>{
    if(width<=390)await p.locator("#"+id).tap();
    else await p.locator("#"+id).click();
  };
  await p.waitForFunction(()=>document.querySelector("#graph .vertex"));
  const steps=id=>p.locator("#"+id+" line[data-step]").evaluateAll(els=>
   els.map(el=>["data-value","x1","y1","x2","y2"].map(k=>el.getAttribute(k))));
  const original=await steps("graph");
  assert.equal(original.length,8);assert.deepEqual(original[0],["U","24","151","63","121"]);
  assert.deepEqual(original[3],["U","141","61","180","31"]);
  assert.equal(await read("applied-receipt"),"open 6 · completions 14 · first UUUUDDDD");
  assert.deepEqual(await p.locator("#rows tr").first().locator("td").allTextContents(),["1","UUUUDDDD","4"]);
  assert.equal(await p.locator("#graph .fixed").count(),2);
  await p.locator("#step-0").selectOption("D");
  assert.equal(await read("draft-receipt"),"open 6 · completions 0 · first none");
  assert.deepEqual(await steps("graph"),original);
  await click("apply");assert.equal(await read("history"),"1");
  assert.equal((await steps("graph")).length,0);
  await click("undo");assert.deepEqual(await steps("graph"),original);
  await p.locator("#step-1").focus();await p.keyboard.press("ArrowDown");
  assert.equal(await value("step-1"),"U");
  assert.equal(await read("draft-receipt"),"open 5 · completions 9 · first UUUUDDDD");
  await click("preset-1");await click("apply");assert.equal(await p.locator("#rows tr").count(),14);
  assert.equal(await p.locator("#graph .fixed").count(),0);
  await click("preset-2");await click("apply");
  assert.equal(await read("applied-receipt"),"open 4 · completions 1 · first UUUUDDDD");
  await click("preset-3");await click("apply");assert.equal((await steps("graph")).length,0);
  await click("preset-4");await click("apply");assert.equal(await p.locator("#graph .fixed").count(),8);
  assert.deepEqual((await steps("graph"))[1],["D","63","121","102","151"]);
  await click("preset-5");await click("apply");assert.equal(await p.locator("#rows tr").count(),3);
  await click("reset");assert.equal(await read("history"),"0");assert.deepEqual(await steps("graph"),original);
  const layout=await p.evaluate(()=>({viewport:innerWidth,width:document.documentElement.scrollWidth,
    table:document.querySelector(".tablewrap").clientWidth,
    tableScroll:document.querySelector(".tablewrap").scrollWidth}));
  assert.ok(layout.width<=layout.viewport,JSON.stringify({width,motion,layout}));
  if(width===320)assert.ok(layout.tableScroll>layout.table);
  for(const route of ["","work.html","notes.html"]){
    assert.equal((await p.goto(url+route)).status(),200);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await c.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    for(const width of [1280,768,390,320]){
      for(const motion of ["reduce","no-preference"]){
        await run(browser,"http://127.0.0.1:"+server.address().port+prefix,width,motion);
      }
    }
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
