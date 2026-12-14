import {chromium} from 'playwright'
import sharp from 'sharp'
import assert from 'node:assert'
const browser=await chromium.launch({channel:'chrome'})
try{
for(const width of [1440,390,820]){
const p=await browser.newPage({viewport:{width,height:900}})
const errors=[]
p.on('pageerror',err=>errors.push(err.message))
await p.goto(process.argv[2]||new URL('Fling.html',import.meta.url).href)
await p.waitForSelector('.card')
await p.evaluate(()=>document.fonts.ready)
const snap=async name=>sharp(await p.screenshot()).resize(Math.min(950,width)).png().toFile(name+width+'.png')
const titles=['Britannia Two-Step','Canadian Barn Dance','The Gay Gordons','Strip the Willow']
assert.deepEqual(await p.locator('.info strong').allTextContents(),titles)
await snap('home')
for(const button of await p.locator('[data-story]').all()){
 await button.click()
 await p.locator('.print img').evaluate(img=>img.decode())
 assert(await p.locator('.print img').evaluate(img=>img.naturalWidth>500))
 await p.click('#dismissStory')
}
await p.click('#begin')
await p.click('#pulse')
await p.click('#pulse')
for(let j=0;j<7;j++)await p.click('#continue')
assert.equal(await p.inputValue('#pick'),'0')
assert(await p.locator('#stage canvas').isVisible())
await p.check('#music')
if(width===1440){
 // Simulate a frame stamped just before the pointer event.
 await p.evaluate(()=>{
   const raf=window.requestAnimationFrame
   window.requestAnimationFrame=callback=>{
     window.requestAnimationFrame=raf
     const earlier=performance.now()-5
     return raf(()=>callback(earlier))
   }
   document.querySelector('#play').click()
 })
 await p.waitForSelector('#counts button:nth-child(2)[aria-pressed=true]',{timeout:3500})
}else await p.click('#play')
await p.click('#play')
await p.click('#reset')
await p.click('#ahead')
assert.equal(await p.innerText('#lesson'),'Half turn')
await p.waitForSelector('#lesson:text("Back up")',{timeout:4500})
assert.equal((await p.innerText('#play')).trim(),'Play')
await p.click('#reset')
for(const view of ['Group','Front','Feet','Hands','Above','Behind']){
 await p.click('[data-view='+view+']')
 assert.equal(await p.locator('#stage canvas').isVisible(),view!=='Group')
}
await snap('lessonHall')
await p.click('#close')
await p.click('.mark');await p.click('#saved');assert.equal(await p.locator('.card').count(),1)
await p.click('#all');await p.click('#start')
assert.equal(await p.inputValue('#pick'),'3')
assert.deepEqual(await p.locator('#pick option').allTextContents(),titles.map((title,i)=>(i+1)+'/4 · '+title))
await snap('lesson')
for(let i=0;i<4;i++){
await p.selectOption('#pick',{index:i})
assert(await p.locator('#stage canvas').isVisible())
const selected=new Set()
assert.deepEqual(await p.locator('[data-film]').allTextContents(),['Learn it','See it','Experience it'])
await p.click('#play')
for(const purpose of ['See it','Experience it','Learn it']){
 await p.getByRole('button',{name:purpose,exact:true}).click()
 assert.equal((await p.innerText('#play')).trim(),'Play')
 assert.equal(await p.innerText('[data-film][aria-pressed=true]'),purpose)
 const clip=p.locator('.clip:visible')
 assert.equal(await clip.count(),1)
 assert((await clip.locator('p').innerText()).length>40)
 const url=new URL(await clip.locator('a').getAttribute('href'))
 assert.equal(url.origin,'https://www.youtube.com')
 assert.equal(url.searchParams.get('v').length,11)
 selected.add(url.searchParams.get('v'))
}
assert.equal(selected.size,3)
await p.check('#music')
await p.click('#small')
assert.equal(await p.locator('#small').getAttribute('aria-pressed'),'true')
assert(await p.isChecked('#music'))
await p.click('[data-view=Group]')
assert.equal(await p.locator('#floor text').count(),2)
await p.click('[data-view=Above]')
await p.click('#play')
await p.waitForTimeout(150)
await p.click('#play')
await p.click('#full')
assert.equal(await p.locator('#full').getAttribute('aria-pressed'),'true')
await p.click('#reset')
await p.locator('#turns button').first().click()
assert.match(await p.innerText('#part'),/Slow preview/i)
await p.click('#reset')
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
await p.selectOption('#pick','3')
await p.check('#lead')
await p.selectOption('#speed','128')
await p.click('#sound')
await p.click('#play')
await p.waitForSelector('#lesson:text("Start in")',{timeout:1200})
await p.waitForTimeout(2150)
assert.equal(await p.locator('#lesson').innerText(),'Heel, toe, left')
}
await p.click('#close')
assert.deepEqual(errors,[])
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
console.log('OK',width)
}
}finally{await browser.close()}
