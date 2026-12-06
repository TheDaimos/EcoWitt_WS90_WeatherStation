const assert = require('node:assert/strict');
const { chromium } = require('playwright');
async function waitReady(context){
 for(let i=0;i<60;i++){if(await context.evaluate(()=>Boolean(window.demoCard?.shadowRoot && window.nativeDemo?.simulated===true)))return;await new Promise(r=>setTimeout(r,500));}
 throw new Error('Demo did not initialize');
}
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
  const page=await browser.newPage({viewport:{width:1440,height:1000}});
  const errors=[],failed=[],external=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)failed.push(r.status()+' '+r.url());});
  await page.route('**/*',r=>{const u=new URL(r.request().url());if(u.origin==='http://127.0.0.1:8765'||['data:','blob:','about:'].includes(u.protocol))return r.continue();external.push(u.href);return r.abort();});
  const base='http://127.0.0.1:8765/EcoWitt_WS90_WeatherStation/';
  await page.goto(base);
  await page.locator('.hero-visual img').evaluate(img=>img.decode());
  assert.equal(await page.locator('.hero-visual img').evaluate(img=>img.naturalWidth),1024);
  assert.equal(await page.locator('#demo-mount iframe').count(),0);
  assert.equal(await page.locator('#experience article').count(),8);
  assert.equal(await page.locator('a[href*="WeatherStation_Pub"]').count(),0);
  await page.locator('[data-set-lang=en]').click();
  assert.equal(await page.locator('html').getAttribute('lang'),'en');
  await page.locator('[data-set-lang=de]').click();
  await page.locator('#demo-toggle').click();
  const iframe=await page.locator('#demo-mount iframe').elementHandle();
  const frame=await iframe.contentFrame();
  await waitReady(frame);
  await frame.locator('#weathertest').click();
  assert.match(await frame.locator('#weathertest').textContent(),/Regen/);
  const old=await frame.evaluate(()=>window.demoHass.states['sensor.demo_wind_direction'].state);
  await frame.locator('#windtest').click();
  assert.notEqual(await frame.evaluate(()=>window.demoHass.states['sensor.demo_wind_direction'].state),old);
  await frame.locator('#solartest').click();
  assert.match(await frame.locator('#solartest').textContent(),/2.000/);
  await page.locator('#demo-toggle').click();
  assert.equal(await page.locator('#demo-mount iframe').count(),0);
  await page.goto(base+'demo/demo.html');
  await waitReady(page);
  await page.goto(base);
  await page.setViewportSize({width:390,height:844});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'mobile overflow');
  assert.deepEqual(errors,[],'browser errors');
  assert.deepEqual(failed,[],'missing resources');
  assert.deepEqual(external,[],'external requests');
  console.log('PASS: official emblem, features, language, simulated demo controls, direct demo, mobile width and local requests.');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
