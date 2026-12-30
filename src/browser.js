import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch()
try {
 for(const width of [320,375,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',response=>{if(response.status()>=400) errors.push(response.url())})
  for(const lang of ['en','es']){
   await page.goto('http://127.0.0.1:8047/'+lang+'/')
   assert.equal(await page.locator('html').getAttribute('lang'),lang)
   const fits=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+' '+width)
   await fits()
   await page.screenshot({path:'test-results/'+lang+width+'.png',fullPage:true})
   await page.locator('nav a[href="#work"]').click()
   await page.waitForURL('**/#work')
   for (const item of await page.locator('details').all()){
    await item.locator('summary').click()
    assert.ok(await item.locator('p').first().isVisible())
    await fits()
    await item.locator('summary').click()
   }
   const other=lang==='en'?'es':'en'
   await page.locator('.lang a[lang="'+other+'"]').click()
   await page.waitForURL('**/'+other+'/index.html#work')
   assert.deepEqual(errors,[])
  }
  await page.close()
 }
} finally {await browser.close()}
