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
      await page.locator('.vault-prank46.thrust46').waitFor({state:'visible'});
      await page.locator('.vault-caption46.on').waitFor({state:'visible'});
      assert.equal(await page.locator('.vault-caption46').textContent(),'ALL FOR THIS?');
      await page.locator('.vault-prank46').waitFor({state:'detached'});
      await page.waitForFunction(()=>!document.querySelector('.s-coffee').disabled);
      assert.equal(await page.locator('.s-coffee').isEnabled(),true);
    }
    await page.evaluate(()=>window.__jnw.reset());
   }
   await page.evaluate(()=>window.__jnw.goto('lawyer'));
   await page.locator('.court-stage.ready').waitFor();
   await page.locator('.court-paper').click();
   await page.getByRole('button',{name:'SWAP EVIDENCE',exact:true}).click();
   assert.equal(await page.locator('.court-paper strong').textContent(),'THE BUTTON vs. THE BUTTON');
   await page.getByRole('button',{name:'STAMP VERDICT',exact:true}).click();
   assert.equal(await page.locator('.court-stamp').textContent(),'JUDGE GUILTY');
   await page.evaluate(()=>window.__jnw.reset());
   // UFO controls: real input, alternate results and safe return.
   await page.evaluate(()=>window.__jnw.goto('ufo'));
   await page.locator('.s-fly .s-red').click();
   await page.locator('.ufo-console47 button').first().waitFor({state:'visible'});
   const specimen=page.locator('.ufo-machine .ufo-specimen .s-red');
   await page.locator('.ufo-machine.scanning').waitFor();
   async function assertSpecimen(){
    const visible=await specimen.evaluate(el=>{
     const r=el.getBoundingClientRect(),m=el.closest('.ufo-machine').getBoundingClientRect(),p=el.parentElement;
     const center=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
     return {width:r.width,height:r.height,opacity:Number(getComputedStyle(el).opacity)*Number(getComputedStyle(p).opacity),inside:r.left>=m.left-1&&r.right<=m.right+1&&r.top>=m.top-1&&r.bottom<=m.bottom+1,painted:el===center||el.contains(center)};
    });
    assert.ok(visible.width>=28&&visible.height>=24&&visible.opacity>=.95&&visible.inside&&visible.painted,JSON.stringify(visible));
   }
   await assertSpecimen();
   await page.getByRole('button',{name:'Toggle spacecraft gravity'}).click();
   assert.equal(await page.locator('.gravity-off47').count(),1);
   await assertSpecimen();
   await page.getByRole('button',{name:'Change specimen classification'}).click();
   assert.equal(await page.locator('.ufo-status strong').textContent(),'100% HUMAN');
   await assertSpecimen();
   await page.getByRole('button',{name:'Eject specimen'}).click();
   assert.equal(await page.locator('.ufo-status small').textContent(),'OPERATOR EJECTED');
   await page.locator('.customs-sticker').waitFor({state:'visible'});
   assert.equal(await page.locator('.customs-sticker').textContent(),'OOPS');
   await page.evaluate(()=>window.__jnw.reset());
   // Exercise existing resort interactions via actual hit-tested pointer positions.
   async function visiblePoint(selector){
    return page.locator(selector).evaluate(el=>{
     const r=el.getBoundingClientRect();
     for(const y of [.5,.2,.8,.1,.9])for(const x of [.5,.2,.8,.1,.9]){
      const px=r.left+r.width*x,py=r.top+r.height*y;
      if(el.contains(document.elementFromPoint(px,py)))return {x:px,y:py};
     }
     return null;
    });
   }
   async function tap(selector){
    const point=await visiblePoint(selector);assert.ok(point,'No usable hit area: '+selector);
    if(viewport.width===1280)await page.mouse.click(point.x,point.y);else await page.touchscreen.tap(point.x,point.y);
   }
   async function resort(){
    await page.evaluate(()=>{window.__jnw.reset();window.__jnw.goto('vacation')});
    await page.waitForTimeout(1100);
   }
   await resort();
   await tap('.vac-guest .s-red');
   assert.equal(await page.locator('.vac-ruined').count(),0,'First click must not end resort');
   await tap('.resort40 .s-drink');
   assert.equal(await page.locator('.resort-puddle40.on').count(),1);
   await tap('.vac-guest .s-red');
   assert.equal(await page.locator('.vac-tag').textContent(),'MINIBAR INCIDENT');
   await resort();
   await tap('.resort40 .vac-sea');
   assert.equal(await page.locator('.wave-break40').count(),1);
   await resort();
   if(viewport.width===1280){
    const q=await visiblePoint('.resort40 .s-towel');assert.ok(q,'Towel inaccessible');
    await page.mouse.move(q.x,q.y);await page.mouse.down();await page.mouse.move(q.x+65,q.y,{steps:6});await page.mouse.up();
   }else await tap('.resort40 .s-towel');
   assert.equal(await page.locator('.towel-gone40').count(),1);
   await page.evaluate(()=>window.__jnw.reset());
   // Party travel is opt-in; inspect the real external link without visiting it.
   await resort();
   await tap('.party-sign43');
   await page.locator('.tipsy43').waitFor({state:'visible'});
   await tap('.vac-guest .s-red');
   await page.locator('.party-prompt43').waitFor({state:'visible'});
   const go=page.locator('.party-go43');
   assert.ok(['https://cat-bounce.com/','https://pointerpointer.com/','https://puginarug.com/','https://bongo.cat/'].includes(await go.getAttribute('href')));
   assert.equal(await go.getAttribute('target'),'_blank');
   assert.equal(await go.getAttribute('rel'),'noopener noreferrer');
   assert.equal(context.pages().length,1,'External navigation must not occur without consent');
   await page.locator('.party-stay43').click();
   assert.equal(await page.locator('.vac-tag').textContent(),'PARTY OVER');
   await page.evaluate(()=>window.__jnw.reset());
   await page.evaluate(()=>window.__jnw.goto('gateway'));
   await page.getByRole('button',{name:'Open the real website'}).click();
   await page.locator('.access53').waitFor();
   async function solveAccess(){
    const panel=page.locator('.access53');const kind=await panel.getAttribute('data-kind');
    if(kind==='dock'){
     const cells=panel.locator('.access-cell53');const goal=Number(await panel.locator('.target53').getAttribute('data-cell'));
     let pos=Number(await cells.filter({hasText:'🛸'}).getAttribute('data-cell'));
     while(pos%3!==goal%3){const left=pos%3>goal%3;await panel.getByRole('button',{name:'Move '+(left?'left':'right')}).click();pos+=left?-1:1}
     while(Math.floor(pos/3)!==Math.floor(goal/3)){const up=pos>goal;await panel.getByRole('button',{name:'Move '+(up?'up':'down')}).click();pos+=up?-3:3}
    }else{
     const targets=await panel.locator('.access-reference53 span').evaluateAll(els=>els.map(e=>e.getAttribute('aria-label')));
     if(kind==='circuit'){const buttons=panel.locator('.access-options53 button');for(let i=0;i<6;i++){const btn=buttons.nth(i),label=await btn.getAttribute('aria-label'),on=(await btn.getAttribute('aria-pressed'))==='true';if(on!==targets.includes(label))await btn.click()}}
     else for(const label of targets)await panel.getByRole('button',{name:label,exact:true}).click();
    }
   }
   await solveAccess();
   await page.locator('.archive-shell').waitFor({state:'visible'});
   assert.equal(await page.locator('.ar-content h1').textContent(),'You made it.');
   assert.equal(await page.locator('.normal-app55').count(),8);
   await page.getByRole('button',{name:'Ask Red'}).click();
   await page.locator('.guide55:not([hidden])').waitFor();
   await page.getByRole('button',{name:'Next tip',exact:true}).click();
   assert.ok((await page.locator('.guide-line55').textContent()).includes('live network'));
   await page.locator('.guide55').getByRole('button',{name:'Close',exact:true}).click();
   await page.getByRole('button',{name:'NØRMAL Radio',exact:true}).click();
   await page.getByRole('button',{name:'Switch radio on',exact:true}).click();
   assert.equal(await page.locator('.radio55.tuned55').count(),1);
   await page.getByRole('button',{name:'Next frequency',exact:true}).click();
   assert.equal(await page.locator('.radio-channel55').textContent(),'404.0 FM');
   await page.getByRole('button',{name:'← Home',exact:true}).click();
   await page.getByRole('button',{name:'Toggle decorative animations'}).click();
   assert.equal(await page.locator('.normal55.motion-off55').count(),1);
   await page.getByRole('button',{name:'Toggle decorative animations'}).click();
   await page.evaluate(()=>window.__jnw.reset());
   assert.equal(await page.locator('#entry45 strong').textContent(),'Press to enter.');
   // Observe an autonomous room visitor, then discover the clue chain.
   await page.evaluate(()=>window.__jnw.goto('room'));
   await page.getByRole('button',{name:'YES',exact:true}).click();
   await page.getByRole('button',{name:'YES',exact:true}).click();
   await page.locator('.mouse-test').waitFor({state:'visible'});
   await page.locator('.wheel').click();
   await page.locator('.house').waitFor({state:'visible'});
   await page.locator('.house.guest-wait48').waitFor({state:'visible',timeout:30000});
   await tap('.room-guest48');
   assert.equal(await page.locator('.house.guest-in48').count(),1);
   await tap('.room-guest48');
   await tap('.room-case48');
   assert.equal(await page.locator('.house.case-open48').count(),1);
   await tap('.room-radio48');
   assert.equal(await page.locator('.house.radio-on48').count(),1);
   await page.evaluate(()=>window.__jnw.reset());
   for(const [hash,selector] of [['#behind','.lab-prompt'],['#archive','.access53'],['#finale','.s-finale'],['#evil-finger','#hit']]){
    await page.goto(url+'?preview='+hash.slice(1)+hash);
    await page.locator(selector).first().waitFor({state:'visible'});
   }
   await page.goto(url+'#debug');
   await page.evaluate(()=>window.__jnw.goto('archive'));
   await page.getByRole('button',{name:'Live',exact:true}).click();
   await page.locator('.live-post51').first().waitFor({timeout:15000});
   await page.getByRole('button',{name:'Meet the residents →'}).click();
   await page.getByRole('button',{name:/Kevin · Plant/}).click();
   await page.getByRole('button',{name:'Offer help',exact:true}).click();
   assert.equal(await page.locator('.ar-reply').textContent(),'🌿');
   await page.evaluate(()=>window.__jnw.goto('backstage'));
   await page.getByRole('button',{name:'Look behind it'}).click();
   await page.locator('.archive-shell').waitFor();
   assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.backstage),'exposed');
   await page.evaluate(()=>{for(let i=0;i<6;i++)window.__jnw.society.advance(5)});
   await page.getByRole('button',{name:'NØRMAL News',exact:true}).click();
   assert.ok(await page.getByText('EXCLUSIVE: Website has a back',{exact:true}).count());
   await page.getByRole('button',{name:'← Home',exact:true}).click();
   await page.getByRole('button',{name:'NØRMAL Mail',exact:true}).click();
   await page.getByRole('button',{name:'Open message',exact:true}).first().click();
   assert.ok(await page.locator('.dispatch54 article p').count());
   await page.getByRole('button',{name:'Home',exact:true}).click();
   await page.getByRole('button',{name:'Explore the district →'}).click();
   assert.equal(await page.locator('.district-card52').count(),6);
   await page.getByRole('button',{name:'Open request board →'}).click();
   await page.getByRole('button',{name:'Defend Milo',exact:true}).click();
   await page.waitForFunction(()=>document.querySelector('[data-job52="rent"]')?.textContent.includes('visit anytime'),{},{timeout:15000});
   assert.equal(await page.evaluate(()=>window.__jnw.society.jobs().find(j=>j.id==='rent').status),'closed');
   await page.evaluate(()=>window.__jnw.reset());
   assert.equal(await page.evaluate(()=>window.__jnw.society.feed().length),0);
   assert.deepEqual(errors,[],JSON.stringify({viewport,errors}));
   await context.close();
   console.log('PASS',viewport);
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
