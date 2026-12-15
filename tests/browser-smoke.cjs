const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const html = fs.readFileSync('index.html');
const server = http.createServer((req,res)=>{res.setHeader('Content-Type','text/html');res.end(html)});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port+'/';
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
 try {
  for(const viewport of [{width:390,height:844},{width:844,height:390},{width:1280,height:800}]){
   const context=await browser.newContext({viewport,hasTouch:viewport.width!==1280,reducedMotion:viewport.width===844?'reduce':'no-preference'});
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(url+'#debug');
   await page.waitForFunction(()=>window.__jnw?.st.phase===0);
   await page.locator('#hit').click();
   await page.waitForTimeout(2400);
   await page.evaluate(()=>window.__jnw.reset());
   assert.equal(await page.evaluate(()=>window.__jnw.st.phase),0);
   for(const scene of ['lawyer','vacation','clones','ufo','safe','finale','room','archive']){
    await page.evaluate(n=>window.__jnw.goto(n),scene);
    await page.waitForTimeout(700);
    assert.equal(await page.evaluate(()=>window.__jnw.st.scene),scene);
    assert.ok(await page.locator('#storyLayer').count() || await page.locator('.s-line').count() || scene==='archive');
    if(scene==='safe'){
      for(let i=0;i<3;i++){
       const target=Number((await page.locator('.s-sub').textContent()).match(/CODE \d+\/3 · (\d+)/)[1]);
       for(let j=0;j<10;j++){if(Number(await page.locator('.s-dial b').textContent())===target)break;await page.locator('.s-safe-help button').last().click();}
       await page.locator('.s-safe-help button').nth(1).click();
      }
      await page.waitForTimeout(2250);
      assert.equal(await page.locator('.s-coffee').isEnabled(),true);
    }
    await page.evaluate(()=>window.__jnw.reset());
   }
   for(const [hash,selector] of [['#behind','.lab-prompt'],['#archive','.archive-shell'],['#finale','.s-finale'],['#evil-finger','#hit']]){
    await page.goto(url+'?preview='+hash.slice(1)+hash);
    await page.locator(selector).first().waitFor({state:'visible'});
   }
   assert.deepEqual(errors,[],JSON.stringify({viewport,errors}));
   await context.close();
   console.log('PASS',viewport);
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
