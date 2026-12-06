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
  const selector=page.locator('#demo-version'),button=page.locator('#demo-toggle'),direct=page.locator('#demo-direct');
  assert.equal(await selector.inputValue(),'3.0.11');
  assert.equal(await page.locator('#demo-mount iframe').count(),0);
  assert.equal(await selector.locator('option').count(),2);
  assert.equal(await page.locator('.hero-visual img').evaluate(async img=>{await img.decode();return img.naturalWidth;}),1024);
  for(const [version,path] of [['3.0.11','demos/v3.0.11/demo.html'],['3.0.10','demo/demo.html']]){
    await selector.selectOption(version);
    assert.equal(await page.locator('#demo-mount iframe').count(),0);
    assert.equal(await direct.evaluate(a=>a.href),base+path);
    assert.match(await page.locator('#demo-version-title').textContent(),new RegExp(version.replaceAll('.','\\.')));
    await button.click();
    const iframe=await page.locator('#demo-mount iframe').elementHandle();
    const frame=await iframe.contentFrame();
    await waitReady(frame);
    assert.equal(frame.url(),base+path);
    assert.match(await frame.title(),new RegExp(version.replaceAll('.','\\.')));
    assert.equal(await frame.evaluate(()=>window.nativeDemo.status().backend_version),version);
    await frame.locator('#weathertest').click();
    assert.match(await frame.locator('#weathertest').textContent(),/Regen/);
    const old=await frame.evaluate(()=>window.demoHass.states['sensor.demo_wind_direction'].state);
    await frame.locator('#windtest').click();
    assert.notEqual(await frame.evaluate(()=>window.demoHass.states['sensor.demo_wind_direction'].state),old);
    await frame.locator('#solartest').click();
    assert.match(await frame.locator('#solartest').textContent(),/2.000/);
    console.log('PASS: V'+version+' actual runtime, weather, wind, light');
  }
  await selector.selectOption('3.0.11');
  assert.equal(await page.locator('#demo-mount iframe').count(),0);
  await page.locator('[data-set-lang=en]').click();
  assert.equal(await page.locator('html').getAttribute('lang'),'en');
  assert.match(await button.innerText(),/Start demo/);
  await page.locator('[data-set-lang=de]').click();
  await page.setViewportSize({width:390,height:844});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'mobile overflow');
  await button.click();
  const mobileFrame=await (await page.locator('#demo-mount iframe').elementHandle()).contentFrame();
  await waitReady(mobileFrame);
  await button.click();
  assert.equal(await page.locator('#demo-mount iframe').count(),0);
  for(const path of ['demo/demo.html','demos/v3.0.11/demo.html']){
    await page.goto(base+path);await waitReady(page);
  }
  assert.deepEqual(errors,[],'browser errors');
  assert.deepEqual(failed,[],'missing resources');
  assert.deepEqual(external,[],'external requests');
  console.log('PASS: archive selector, version switching, direct links, language, mobile, local resources');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
