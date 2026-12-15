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
   assert.ok(["https://www.google.com/","https://en.wikipedia.org/wiki/Special:Random","https://www.nasa.gov/","https://archive.org/","https://www.ikea.com/","https://www.openstreetmap.org/","https://cat-bounce.com/","https://pointerpointer.com/","https://puginarug.com/","https://bongo.cat/","https://www.koalastothemax.com/","https://longdogechallenge.com/","https://checkboxrace.com/","https://theuselessweb.com/","https://neal.fun/","https://radio.garden/","https://zoomquilt.org/","https://sandspiel.club/","https://www.windows93.net/","https://weavesilk.com/","https://www.mapcrunch.com/","https://www.submarinecablemap.com/","https://xkcd.com/","https://www.spacejam.com/1996/","https://quickdraw.withgoogle.com/","https://neal.fun/deep-sea/","https://binarypiano.com/","https://www.asciiart.eu/"].includes(await go.getAttribute('href')));
   assert.equal(await go.getAttribute('referrerpolicy'),'no-referrer');
   assert.equal(await go.getAttribute('target'),'_blank');
   assert.equal(await go.getAttribute('rel'),'noopener noreferrer');
   assert.equal(context.pages().length,1,'External navigation must not occur without consent');
   // Simulate an opted-in departure without loading a third-party website.
   const firstDestination=await go.getAttribute('href');
   await go.evaluate(el=>el.addEventListener('click',e=>e.preventDefault(),{once:true}));
   await go.click();
   await page.getByRole('button',{name:'← BACK TO THE BAR',exact:true}).click();
   await page.locator('.travel-ticket62').waitFor();
   assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.randomWorld),new URL(firstDestination).hostname);
   await page.getByRole('button',{name:'Inspect travel souvenir'}).click();
   assert.ok(await page.evaluate(()=>window.__jnw.world.timeline.travelSouvenirName));
   await page.getByRole('button',{name:/^PASSPORT /}).click();
   assert.equal(await page.locator('.passport-stamp63.earned63').count(),1);
   await page.getByRole('button',{name:/^PASSPORT /}).click();
   await page.getByRole('button',{name:'What was that?',exact:true}).click();
   assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.travelReaction),'weird');
   await page.getByRole('button',{name:'ANOTHER TRIP',exact:true}).click();
   assert.notEqual(await go.getAttribute('href'),firstDestination);
   const firstTicket=await page.evaluate(()=>window.__jnw.world.timeline.randomWorld);
   await page.getByRole('button',{name:'BACK TO THE BAR',exact:true}).click();
   assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.randomWorld),firstTicket);
   assert.equal(await page.locator('.travel-stamped62').count(),1);
   await page.getByRole('button',{name:'ANOTHER TRIP',exact:true}).click();
   await go.evaluate(el=>el.addEventListener('click',e=>e.preventDefault(),{once:true}));
   await go.click();
   await page.locator('.travel62[data-mode=away]').waitFor();
   await page.evaluate(()=>{window.dispatchEvent(new Event('blur'));window.dispatchEvent(new Event('focus'))});
   await page.locator('.travel62[data-mode=return]').waitFor();
   assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.travelTrips),2);
   await page.getByRole('button',{name:'CONTINUE STORY',exact:true}).click();
   assert.equal(await page.locator('.vac-tag').textContent(),'PARTY OVER');
   await page.evaluate(()=>window.__jnw.reset());
   // Every adventure has a playable touch/keyboard-friendly path.
   const adventurePaths={gravity:['↶ Rotate left'],hole:['Pull the page back','Pull the page back'],construction:['Switch on the drill','Look inside'],cleaner:['Let him clean','Keep the old page'],railway:['Train to Nowhere'],flood:['Catch the key','Open the drain'],delivery:['Open package','Leave the lid open'],time:['Rewind time','Let time continue'],illustrator:['Draw a door'],afterhours:['Stay after closing','Turn on the light']};
   for(const [id,path] of Object.entries(adventurePaths)){
    await page.evaluate(id=>window.__jnw.adventure(id),id);
    await page.locator('.adventure57[data-adventure="'+id+'"]').waitFor();
    for(const label of path)await page.getByRole('button',{name:label,exact:true}).click();
    await page.locator('.normal-end56').waitFor();
   }
   await page.evaluate(()=>window.__jnw.reset());
   // Five original portal encounters, including the safe refusal route.
   const dimensions={eyeball:'Return the eye',noodle:'Untangle it',cube:'Round its corners',snail:'Give it a shortcut',echo:'Say absolutely nothing'};
   for(const [id,action] of Object.entries(dimensions)){
    await page.evaluate(id=>window.__jnw.dimension(id),id);
    await page.getByRole('button',{name:'Look through the portal',exact:true}).click();
    await page.locator('.portal-entered58').waitFor();
    await page.getByRole('button',{name:action,exact:true}).click();
    await page.locator('.normal-end56').waitFor();
    assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.portalDimension),id);
    assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.portalGuest),true);
   }
   await page.evaluate(()=>window.__jnw.dimension('cube'));
   await page.getByRole('button',{name:'Close the portal',exact:true}).click();
   await page.locator('.normal-end56').waitFor();
   assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.portalChoice),'closed');
   await page.evaluate(()=>window.__jnw.reset());
   await page.evaluate(()=>window.__jnw.continuity('key'));
   await page.getByRole('button',{name:'Inspect Fish key'}).click();
   await page.getByRole('button',{name:'RETURN TO WATER',exact:true}).click();
   await page.locator('.normal-end56').waitFor();
   assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.continuityResult),'returned');
   await page.evaluate(()=>window.__jnw.continuity('ticket'));
   await page.getByRole('button',{name:'Inspect Return ticket'}).click();
   await page.getByRole('button',{name:'RETURN TO WATER',exact:true}).click();
   await page.locator('.normal-end56').waitFor();
   assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.continuityResult),'misdelivered');
   await page.evaluate(()=>window.__jnw.dimension('cube'));
   await page.getByRole('button',{name:'Look through the portal',exact:true}).click();
   await page.getByRole('button',{name:'Investigate the smaller portal'}).click();
   assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.portalNested),true);
   await page.getByRole('button',{name:'Round its corners',exact:true}).click();
   await page.locator('.normal-end56').waitFor();
   await page.evaluate(()=>window.__jnw.reset());
   await page.evaluate(()=>window.__jnw.reality('fold'));
   await page.locator('.reality60[data-kind="fold"]').waitFor();
   await page.getByRole('button',{name:'Interfere with reality'}).click();
   await page.locator('.normal-end56').waitFor();
   assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.realityIntervened),true);
   await page.evaluate(()=>window.__jnw.reset());
   await page.evaluate(()=>window.__jnw.goto('gateway'));
   await page.getByRole('button',{name:'Open the real website'}).click();
   await page.locator('.normal-end56').waitFor({state:'visible'});
   assert.equal(await page.locator('.end-receipt56').textContent(),'You successfully pressed a button.');
   assert.equal(await page.locator('.archive-shell').count(),0);
   await page.locator('.normal-end56 .s-red').click();
   assert.equal(await page.locator('.s-line').textContent(),'Please stop.');
   await page.evaluate(()=>window.__jnw.reset());
   assert.equal(await page.locator('#entry45 strong').textContent(),'Press to enter.');
   // Observe an autonomous room visitor, then discover the clue chain.
   await page.evaluate(()=>window.__jnw.goto('room'));
   await page.getByRole('button',{name:'YES',exact:true}).click();
   await page.getByRole('button',{name:'YES',exact:true}).click();
   await page.locator('.mouse-test').waitFor({state:'visible'});
   await page.locator('.wheel').click();
   await page.locator('.county66').waitFor({state:'visible'});
   await page.getByRole('button',{name:'Visit The Last Click Café'}).click();
   await page.getByRole('button',{name:'Order coffee'}).click();
   await page.getByRole('button',{name:'Visit Scroll Central'}).click();
   await page.getByRole('button',{name:'Deliver coffee'}).click();
   assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.countyTrain),true);
   await page.getByRole('button',{name:'Ride the train'}).click();
   await page.getByRole('button',{name:'Visit Cursor Heights'}).click();
   await page.getByRole('button',{name:'Enter apartment'}).click();
   await page.locator('.house').waitFor({state:'visible'});
   await page.locator('.shut').waitFor({state:'visible'});
   await page.getByRole('button',{name:'Open the little basement door'}).click();
   await page.getByRole('button',{name:/Laundry$/}).click();
   await page.getByRole('button',{name:'Sock 1: White'}).click();
   await page.getByRole('button',{name:'Sock 2: White'}).click();
   await page.getByRole('button',{name:'Sock 2: Red'}).click();
   await page.getByRole('button',{name:'Sock 3: White'}).click();
   assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.laundrySolved),true);
   await page.getByRole('button',{name:'← Hall',exact:true}).click();
   await page.getByRole('button',{name:/Vending$/}).click();
   await page.getByRole('button',{name:'One tomorrow',exact:true}).click();
   await page.getByRole('button',{name:'← Hall',exact:true}).click();
   await page.getByRole('button',{name:/Radio$/}).click();
   for(const n of ['00','01','06'])await page.getByRole('button',{name:n,exact:true}).click();
   await page.getByRole('button',{name:'← Hall',exact:true}).click();
   await page.locator('.secret-door64').click();
   assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.annexSecret),true);
   await page.getByRole('button',{name:'Knock on the planet'}).click();
   await page.getByRole('button',{name:'Take the sideways lift'}).click();
   await page.getByRole('button',{name:'−∞ · Socks',exact:true}).click();
   await page.getByRole('button',{name:'Grant citizenship'}).click();
   await page.getByRole('button',{name:'← Lift'}).click();
   await page.getByRole('button',{name:'+1 day',exact:true}).click();
   await page.getByRole('button',{name:'Keep the letter'}).click();
   await page.getByRole('button',{name:'← Lift'}).click();
   await page.getByRole('button',{name:'Cloud 9',exact:true}).click();
   await page.getByRole('button',{name:'Rain',exact:true}).click();
   await page.getByRole('button',{name:'← Lift'}).click();
   await page.getByRole('button',{name:'OUTSIDE ?',exact:true}).click();
   assert.equal(await page.evaluate(()=>window.__jnw.world.timeline.roofFound),true);
   await page.getByRole('button',{name:'← Lift'}).click();
   await page.getByRole('button',{name:'← Hall',exact:true}).click();
   await page.getByRole('button',{name:'← Apartment',exact:true}).click();
   assert.equal(await page.locator('.annex-panel64').isVisible(),false);
   await page.locator('.house.guest-wait48').waitFor({state:'visible',timeout:30000});
   await tap('.room-guest48');
   assert.equal(await page.locator('.house.guest-in48').count(),1);
   await tap('.room-guest48');
   await tap('.room-case48');
   assert.equal(await page.locator('.house.case-open48').count(),1);
   await tap('.room-radio48');
   assert.equal(await page.locator('.house.radio-on48').count(),1);
   await page.getByRole('button',{name:'Explore world'}).click();
   await page.locator('.county66').waitFor({state:'visible'});
   await page.getByRole('button',{name:'Website ↗',exact:true}).click();
   await page.getByRole('button',{name:'Open the real website'}).click();
   await page.locator('.normal-end56').waitFor({state:'visible'});
   await page.evaluate(()=>window.__jnw.reset());
   for(const [hash,selector] of [['#behind','.lab-prompt'],['#archive','.normal-end56'],['#finale','.s-finale'],['#evil-finger','#hit']]){
    await page.goto(url+'?preview='+hash.slice(1)+hash);
    await page.locator(selector).first().waitFor({state:'visible'});
   }
   assert.deepEqual(errors,[],JSON.stringify({viewport,errors}));
   await context.close();
   console.log('PASS',viewport);
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
