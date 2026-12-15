const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const start=html.indexOf('function createWorld(initial)');
const end=html.indexOf('let world=createWorld',start);
assert.ok(start>=0&&end>start);
const createWorld=vm.runInNewContext('('+html.slice(start,end).trim()+')');
const initial={guestCode:false,roomBroadcast:false,guestParcel:false,ufoExit:'normal',roomGuest:'none',coffee:'untouched',roomMug:false,courtOutcome:'none',receipt:false,hatReturned:false,truce:'none',mouseMouse:false,loop:false};
let w=createWorld(initial);
assert.equal(w.cases().length,0);
const pairs=[['101',{coffee:'spilled'},{roomMug:true}],['404',{ufoExit:'operator'},{roomGuest:'alien',guestParcel:true}],['016',{guestCode:true},{roomBroadcast:true,guestParcel:true}],['204',{courtOutcome:'reversed'},{receipt:true}],['301',{hatReturned:true},{truce:'accepted'}],['502',{mouseMouse:true},{loop:true}]];
for(const [id,a,b] of pairs){for(const [first,second] of [[a,b],[b,a]]){w=createWorld(initial);Object.assign(w.timeline,first);assert.equal(w.resolve(id),false);Object.assign(w.timeline,second);assert.equal(w.cases().find(c=>c.id===id).status,'ready');assert.equal(w.resolve(id),true);assert.equal(w.resolve(id),false);assert.equal(w.cases().find(c=>c.id===id).status,'closed');}}
w=createWorld(initial);w.enter('safe');w.timeline.coffee='spilled';assert.equal(w.events().at(-1).scene,'safe');const copy=w.events();copy[0].key='tampered';assert.notEqual(w.events()[0].key,'tampered');for(let i=0;i<300;i++)w.timeline.roomMug=!!(i%2);assert.equal(w.events().length,160);assert.equal(initial.coffee,'untouched');assert.equal(createWorld(initial).cases().length,0);console.log('PASS world engine: six causal cases, both orders, idempotency, ledger bounds, isolation');
