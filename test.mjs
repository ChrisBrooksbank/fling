import {chromium} from 'playwright'
import sharp from 'sharp'
import assert from 'node:assert'
const browser=await chromium.launch({channel:'chrome'})
try{
for(const width of [1440,390,820]){
const p=await browser.newPage({viewport:{width,height:900}})
p.on('pageerror',err=>console.log(err))
await p.goto(process.argv[2]||new URL('Fling.html',import.meta.url).href)
await p.waitForSelector('.card')
await p.evaluate(()=>document.fonts.ready)
const snap=async name=>sharp(await p.screenshot()).resize(Math.min(950,width)).png().toFile(name+width+'.png')
await snap('home')
await p.click('.mark');await p.click('#saved');assert.equal(await p.locator('.card').count(),1)
await p.click('#all');await p.click('#start')
await snap('lesson')
for(let i=0;i<4;i++){
await p.selectOption('#pick',{index:i})
await p.click('#guide summary');await p.click('#guide summary')
await p.click('#loop');await p.click('#next')
await p.click('#play')
await p.waitForTimeout(100)
await p.click('#play')
await p.click('#ahead')
await p.click('#prev')
await p.click('#reset')
assert.equal(await p.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth),true)
}
if(width===1440){
await p.check('#lead')
await p.selectOption('#speed','128')
await p.click('#sound')
await p.click('#play')
await p.waitForSelector('#lesson:text("Start in")',{timeout:1200})
await p.waitForTimeout(2150)
assert.equal(await p.locator('#lesson').innerText(),'Heel, toe, left')
}
await p.click('#close')
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
console.log('OK',width)
}
}finally{await browser.close()}
