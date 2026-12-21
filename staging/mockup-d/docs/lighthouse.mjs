// Run: node lighthouse.mjs /absolute/path/to/temporary/node_modules output.json
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
const require=createRequire(resolve(process.argv[2],'../package.json'));
const {default:lighthouse}=await import(require.resolve('lighthouse'));
const {default:desktopConfig}=await import(require.resolve('lighthouse/core/config/desktop-config.js'));
const {launch}=await import(require.resolve('chrome-launcher'));
const results=[];
for(const device of ['desktop','mobile'])for(const lang of ['vi','en'])for(const route of ['home','applications']){
 const chrome=await launch({chromeFlags:['--headless=new','--no-first-run','--disable-background-networking']});
 try{
  const desktop=device==='desktop';
  const {lhr}=await lighthouse(`http://127.0.0.1:8876/?variant=D&lang=${lang}#${route}`,{
   port:chrome.port,output:'json',onlyCategories:['performance'],logLevel:'error',
   formFactor:device,screenEmulation:{mobile:!desktop,width:desktop?1440:390,height:desktop?900:844,deviceScaleFactor:1,disabled:false},
   throttling:desktop?{rttMs:40,throughputKbps:10240,cpuSlowdownMultiplier:1,requestLatencyMs:0,downloadThroughputKbps:0,uploadThroughputKbps:0}:undefined
  },desktop?desktopConfig:undefined);
  const metrics=Object.fromEntries(['largest-contentful-paint','cumulative-layout-shift','total-blocking-time','first-contentful-paint','speed-index'].map(id=>[id,{value:lhr.audits[id].numericValue,display:lhr.audits[id].displayValue,score:lhr.audits[id].score}]));
  results.push({device,lang,route,fetchTime:lhr.fetchTime,lighthouseVersion:lhr.lighthouseVersion,userAgent:lhr.userAgent,score:lhr.categories.performance.score,runtimeError:lhr.runtimeError,warnings:lhr.runWarnings,metrics,settings:lhr.configSettings});
  console.log(device,lang,route,metrics);
 }catch(e){results.push({device,lang,route,error:e.message});console.log('ERROR',device,lang,route,e.message);}
 finally{await chrome.kill();}
 writeFileSync(process.argv[3],JSON.stringify(results,null,2)+'\n');
}
