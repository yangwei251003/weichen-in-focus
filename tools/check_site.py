from playwright.sync_api import sync_playwright
import json,sys,time
from pathlib import Path
base=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:5271/'
base=base.rstrip('/')+'/'
pw=sync_playwright().start()
b=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
for w,h,m in [(1265,786,False),(390,844,True)]:
 p=b.new_page(viewport={'width':w,'height':h},is_mobile=m,has_touch=m,device_scale_factor=1,reduced_motion='reduce')
 p.set_default_timeout(13000)
 err=[]
 p.on('pageerror',lambda e:err.append(str(e)))
 p.on('response',lambda r: err.append(str(r.status)+r.url[:110]) if r.status>=400 else None)
 p.on("requestfailed",lambda r:print(r.failure[:50],r.url[-32:],flush=True) if r.failure not in ["net::ERR_ABORTED"] else None)
 p.goto(base+'?motion=full#works')
 p.wait_for_selector('.tile')
 def click(s):
  l=p.locator(s).first
  l.tap() if m else l.click()
 # Confirm the new collection, search, and return path before the full census.
 click('#latest')
 assert 'batch=20261229' in p.url
 assert p.locator('.tile').count()==11 and p.locator('#workFilters small').first.inner_text()=='11'
 p.locator('#searchbox').fill('羽毛球')
 assert p.locator('.tile').count()==2
 p.locator('#searchbox').fill('BOM')
 assert p.locator('.tile').count()==1
 click('.open-card')
 assert p.locator('#modalTitle').inner_text()=='选价'
 assert p.locator('.copy .primary').get_attribute('href')=='https://github.com/yangwei251003/xuanjia-local'
 click('#modal .close')
 p.wait_for_selector('#modal',state='hidden')
 assert p.locator('.tile').count()==1
 click('#latest')
 assert 'batch=' not in p.url and not p.locator('#searchbox').input_value()
 click('#allAtOnce')
 p.wait_for_function("document.querySelectorAll('.tile').length==107")
 results=p.evaluate("""async()=>{
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], issues=[]
 async function check(urls){
 let pool=[...new Set(urls)]
 for(let k=0;k<pool.length;k+=5)await Promise.all(pool.slice(k,k+5).map(async s=>{const el=new Image();el.src=s;try{await el.decode()}catch(e){try{const r=await fetch(s);await createImageBitmap(await r.blob())}catch(x){issues.push(s.slice(-36)+' '+x.message)}}}))
}
 const srcs=[...new Set($$('.tile .visual img,.rack img').map(x=>x.src))]
 await check(srcs)
 const order=$$('.tile').map(t=>t.dataset.id)
 for(const f of $$('#workFilters button').slice(1)){
  f.click(); if($$('.tile').length!==Number(f.querySelector('small').innerText))issues.push(f.innerText)
 }
 $('#workFilters button').click()
 const list=$$('.tile')
 for(const tile of list){
   tile.querySelector('button').click()
   if($('#modalTitle').textContent!==tile.querySelector('b').textContent)issues.push('detail:'+tile.dataset.id)
   if(!$('.copy a').href.startsWith('https://')&&!$('.localPlay')?.hash.startsWith('#play-'))issues.push('url:'+tile.dataset.id)
   for(const button of $$('.switcher button')){button.click();const im=$('.showcase img');if(im&&!im.src.includes('data:'))srcs.push(im.src)}
 }
 await check(srcs)
 return {images:new Set(srcs).size,items:new Set(order).size,issues}
}""")
 print(w,results,flush=True)
 click('#modal .close')
 p.wait_for_selector('#modal',state='hidden')
 click('#tour')
 p.wait_for_selector('.ex-art')
 p.wait_for_selector('#portrait canvas')
 click('#soundInRoom')
 click('#quiet')
 scenes=p.evaluate("""async()=>{
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], issues=[], states=[], slugs=[]
 const menu=$('#whichWork')
 for(let i=0;i<menu.options.length;i++){
   menu.value=i;menu.dispatchEvent(new Event('change'))
   const id=$('#bench').dataset.slug
   slugs.push(id)
   const output=$('.experiment output'),stage=$('#scene .ex-art')
   if(!stage||!output||!output.textContent||location.hash!=='#play-'+id){issues.push('missing '+id);continue}
   const a=stage.innerHTML+output.textContent
   $('#hint').click()
   if($('#insight').hidden||!$('#insight').innerText||$('#insight').innerText.includes('undefined')||a!==stage.innerHTML+output.textContent)issues.push('hint '+id)
   $('#hint').click();$('#doIt').click()
   const b=stage.innerHTML+output.textContent
   if(b===a)issues.push('unchanged '+id)
   if(b.includes('NaN')||b.includes('undefined'))issues.push('invalid '+id)
   if($('#tourRoom').scrollWidth>$('#tourRoom').clientWidth+2)issues.push('width '+id)
   if(!$('#undo').disabled){
     $('#undo').click()
     if(stage.innerHTML+output.textContent!==a)issues.push('undo '+id)
   }
   $('#rewind').click()
   states.push([id,stage.getAttribute('aria-label'),a.length,b.length])
   if(i%9===8)await new Promise(requestAnimationFrame)
 }
 return {count:new Set(slugs).size,states,issues}
}""")
 print(w,scenes['count'],scenes['issues'][:14],len(scenes['issues']),flush=True)
 click('#endTour')
 p.wait_for_selector('#tourRoom',state='hidden')
 click('#moreAwards')
 click('.award')
 p.wait_for_selector('.zoomview img')
 certs=p.evaluate("""async()=>{let failed=[];let visited=new Set;let text=0;for(let i=0;i<48;i++){
 let a=document.querySelector('.zoomview img'),zoom=document.querySelector('.zoom');if(a){visited.add(a.src)
 try{await a.decode()}catch{failed.push(a.src)}
 zoom.click();if(!a.parentElement.classList.contains('large'))failed.push(i);zoom.click()}else if(!zoom&&document.querySelector('.written .ledger'))text++;else failed.push(i)
 document.querySelector('.tools .next').click()
 }return {count:visited.size,text,failed}}""")
 print('awards',certs,err[:5],flush=True)
 Path('coverage-'+str(w)+'.json').write_text(json.dumps([results,scenes,certs,err],ensure_ascii=False),encoding='utf8')
 assert results['items']==107 and not results['issues'],results
 assert scenes['count']==107 and not scenes['issues'],scenes['issues']
 assert certs['count']==40 and certs['text']==8 and not certs['failed'] and not err,[certs,err]
 p.close()
b.close()
pw.stop()
