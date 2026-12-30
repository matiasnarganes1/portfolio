import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, existsSync} from 'node:fs'
import {resolve,dirname} from 'node:path'
import {email,github,linkedin,site} from './data.js'
import {resume} from './resume.js'

for(const [file,lang] of [['index.html','en'],['en/index.html','en'],['es/index.html','es']]) {
 const html=readFileSync(file,'utf8')
 const local=url=>resolve(dirname(file),url.split('?')[0])
 test(file+' local files and fragments',()=>{
   const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])
   assert.equal(ids.length,new Set(ids).size)
   for(const [,url] of html.matchAll(/ (?:href|src)="([^"]*)"/g)){
     assert.ok(url&&url!=='#')
     if(url.startsWith('#')) assert.ok(ids.includes(url.slice(1)),url)
     else if(!/^(https:|mailto:)/.test(url)) assert.ok(existsSync(local(url)),url)
   }
   for(const [,url] of html.matchAll(/([^ "\n,]+\.webp) \d+w/g)) assert.ok(existsSync(local(url)))
 })
 test(file+' contact, demos and translations',()=>{
   for (const url of ['mailto:'+email,linkedin,github]) assert.ok(html.includes('href="'+url+'"'))
   assert.ok(!html.includes('gmail.com.com'))
   for(const [slug,name] of [['pack-it','Pack It'],['movie-randomizer','Movie Randomizer'],['qr-io','QR·IO']]){
     assert.ok(html.includes('/'+slug+'/"><strong>'+name+'</strong>'))
   }
   assert.equal(html.match(/<h1>/g).length,1)
   assert.equal(html.match(/<details>/g).length,3)
   assert.ok(html.includes('<html lang="'+lang+'">'))
   assert.ok(html.includes('rel="canonical" href="'+site+lang+'/"'))
   assert.equal(JSON.parse(html.match(/ld\+json">(.*?)<\/script>/)[1])['@type'],'Person')
 })
 test(file+' matching CV',()=>{
   const path=html.match(/download href="([^"]+)"/)[1]
   assert.ok(path.endsWith('_'+lang.toUpperCase()+'.pdf'))
   assert.deepEqual(readFileSync(local(path)),resume(lang))
 })
}

test('case studies animate in both directions, reverse mid-transition and respect reduced motion', async () => {
  const {runInNewContext}=await import('node:vm')
  const motion={matches:false,addEventListener(){}}
  let click, current, closing=false
  const summary={addEventListener:(_,handler)=>click=handler,getBoundingClientRect:()=>({height:46})}
  const panel={
    open:false,querySelector:()=>summary,
    classList:{contains:()=>closing,toggle:(_,value)=>closing=value,remove:()=>closing=false},
    getBoundingClientRect:()=>({height:current?110:panel.open?350:46}),
    animate:frames=>current={frames,cancel:()=>current=null}
  }
  runInNewContext(readFileSync('assets/site.js','utf8'),{
    location:{hash:''},window:{matchMedia:()=>motion,addEventListener(){}},
    document:{querySelectorAll:selector=>selector==='details'?[panel]:[]}
  })
  const activate=()=>click({preventDefault(){}})
  activate()
  assert.equal(current.frames[0].height,'46px')
  assert.equal(current.frames[1].height,'350px')
  activate()
  assert.equal(current.frames[0].height,'110px')
  assert.equal(current.frames[1].height,'46px')
  current.onfinish()
  assert.equal(panel.open,false)
  activate()
  current.onfinish()
  assert.equal(panel.open,true)
  motion.matches=true
  click({preventDefault:()=>assert.fail('Expected native toggle')})
  assert.equal(current,null)
})
