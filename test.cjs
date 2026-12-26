const pw=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const b=await pw.chromium.launch({channel:'msedge'});try{
const p=await b.newPage({viewport:{width:960,height:676}});
p.on('pageerror',e=>console.error(e));await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href);
const snap=async n=>{await p.waitForTimeout(150);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n)};
const click=async i=>p.locator('nav button').nth(i).click();
await snap('cover');await click(0);await p.locator('dialog button').click();await click(1);await snap('cabin');
await p.setViewportSize({width:390,height:844});await snap('phone');
await p.setViewportSize({width:844,height:390});await click(0);
const wait=async()=>p.waitForFunction('!busy');
await wait();await snap('wide');
for(let i=0;i<6;i++){
await p.keyboard.press(await p.evaluate('change?"ArrowRight":"ArrowLeft"'));
assert.equal(await p.evaluate('state'),'right');
if(await p.evaluate('!!change')){await click(0);await click(0)}
await click(-1);await wait()
}
assert.equal(await p.evaluate('state'),'win');await click(-1);await click(0);await wait();
for(let i=0;i<3;i++){await click(await p.evaluate('change?0:1'));await click(-1);await wait()}
assert.equal(await p.evaluate('state'),'lose');await click(0);assert.equal(await p.evaluate('state'),'cover');
await p.evaluate("for (let a of Object.keys(changes)) cabin(0,a)");console.log('Passed')
}finally{await b.close()}
})()
