// Run: node qa.mjs /absolute/path/to/temporary/node_modules output.json
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const require = createRequire(resolve(process.argv[2], '../package.json'));
const { chromium } = require('playwright');
const axe = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const base = 'http://127.0.0.1:8876/';
const routes = new Set(['home','products','solutions','applications','capabilities','library','company','contact',
  ...['mesi-v1','mgwi-v1','mgaw-v1'].flatMap(id=>[`product/${id}`,`library/${id}`,`contact/${id}`,`contact/${id}/demo`]),
  'solution/signals','solution/alerts','contact/support','contact/capabilities/demo',
  ...['platform','cloud','ai','end-to-end'].map(id=>`cap-${id}`)]);
const report = { date: new Date().toISOString(), browser: browser.version(),
  versions: Object.fromEntries(['playwright','axe-core','lighthouse'].map(n=>[n,require(`${n}/package.json`).version])),
  results: [], errors: [], warnings: [], failedRequests: [], badResponses: [], externalLinks: [], anchors: [] };
const external = new Set();
for (const width of [1440,390]) for (const lang of ['vi','en']) {
  const page = await browser.newPage({viewport:{width,height:width===1440?900:844}});
  page.on('pageerror', e=>report.errors.push({url:page.url(),message:e.message}));
  page.on('console', m=>{ if(['error','warning'].includes(m.type())) report[m.type()==='error'?'errors':'warnings'].push({url:page.url(),message:m.text()}); });
  page.on('requestfailed', r=>report.failedRequests.push({url:r.url(),message:r.failure()?.errorText}));
  page.on('response', r=>{if(r.status()>=400)report.badResponses.push({url:r.url(),status:r.status()});});
  for (const route of routes) {
    await page.goto('about:blank');
    const response = await page.goto(`${base}?variant=D&lang=${lang}#${route}`);
    await page.waitForLoadState('networkidle');
    // Scroll lazy images into view before checking their actual decoded state.
    await page.evaluate(async()=>{await Promise.all([...document.images].map(async img=>{img.loading='eager';await Promise.race([img.decode().catch(()=>{}),new Promise(r=>setTimeout(r,10000))]);}));});
    await page.evaluate(()=>scrollTo(0,0));
    const dom = await page.evaluate(()=>({
      locale:document.documentElement.lang,h1:[...document.querySelectorAll('h1')].map(e=>e.textContent),
      overflow:document.documentElement.scrollWidth>innerWidth,mainChars:document.querySelector('main').textContent.length,
      brokenImages:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src),
      links:[...document.querySelectorAll('a[href]')].map(a=>({href:a.getAttribute('href'),localAnchor:!!document.getElementById(a.hash.slice(1)),scrollOnly:!!a.closest('.cp-nav')||a.hasAttribute('data-scroll')}))
    }));
    for (const link of dom.links) {
      if(link.href.startsWith('#') && !link.scrollOnly && !link.localAnchor)routes.add(link.href.slice(1));
      if(/^https?:/.test(link.href))external.add(link.href);
    }
    await page.evaluate(axe);
    const accessibility = await page.evaluate(async()=>{const r=await axe.run(document,{reporter:'v2'});return {violations:r.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,help:v.help,helpUrl:v.helpUrl,nodes:v.nodes.map(n=>({target:n.target,html:n.html,failureSummary:n.failureSummary}))})),incomplete:r.incomplete.map(v=>({id:v.id,impact:v.impact,count:v.nodes.length})),passes:r.passes.length};});
    report.results.push({width,lang,route,status:response.status(),...dom,accessibility});
    if(route==='home') {
      await page.locator('a.skip').focus();
      await page.keyboard.press('Enter');
      await page.waitForTimeout(50);
      report.anchors.push({width,lang,kind:'skip',hash:await page.evaluate(()=>location.hash),h1:await page.locator('h1').allTextContents(),focus:await page.evaluate(()=>document.activeElement.id)});
    }
    if(routes.size>100)throw new Error('Unexpected route discovery loop');
    writeFileSync(process.argv[3],JSON.stringify({...report,routes:[...routes]},null,2)+'\n');
    console.log(`${width} ${lang} ${route}: HTTP ${response.status()}, axe ${accessibility.violations.length}, images ${dom.brokenImages.length}`);
  }
  await page.close();
}
for (const url of external) {
  try { const response=await fetch(url,{signal:AbortSignal.timeout(15000)});report.externalLinks.push({url,status:response.status,urlAfterRedirect:response.url}); }
  catch(e){report.externalLinks.push({url,error:e.message});}
}
report.routes=[...routes];
writeFileSync(process.argv[3],JSON.stringify(report,null,2)+'\n');
await browser.close();
