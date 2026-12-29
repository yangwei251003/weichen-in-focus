from playwright.sync_api import sync_playwright
import json,sys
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
 checks=Path(__file__).with_name('check_v5.mjs').read_text(encoding='utf-8').replace('export ','')
 def check(name,**options):
  # Each routine also runs independently in a browser console.
  script='async()=>{\n'+checks+'\nreturn await '+name+'('+json.dumps(options)+')\n}'
  result=p.evaluate(script)
  print(w,name,result,flush=True)
  assert not result.get('errors'),result
  return result
 p.goto(base+'?motion=reduced#ai')
 p.wait_for_selector('.testbed input')
 workshop=check('checkWorkshop')
 p.goto(base+'?motion=reduced#works')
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
 results=check('checkArchive',images=not m)
 click('#modal .close')
 p.wait_for_selector('#modal',state='hidden')
 click('#tour')
 p.wait_for_selector('.ex-art')
 p.wait_for_selector('#portrait canvas')
 scenes=check('checkRooms')
 click('#endTour')
 p.wait_for_selector('#tourRoom',state='hidden')
 click('#moreAwards')
 click('.award')
 p.wait_for_selector('.zoomview img')
 certs=check('checkRecords')
 assert results['titles']==results['prompts']==results['checks']==109
 assert scenes['tours']==scenes['notes']==109
 assert certs['photos']==40 and certs['written']==8
 click('#modal .close')
 p.wait_for_selector('#modal',state='hidden')
 click('nav a[href="#about"]')
 p.wait_for_selector('#homeBase canvas')
 assert p.is_visible('#aiIntro') and p.is_hidden('#flightStrip')
 click('#profileMode [data-mode=flight]')
 motor=check('checkMotor')
 click('#profileMode [data-mode=ai]')
 assert p.is_visible('#aiIntro') and p.is_hidden('#flightStrip')
 summary=dict(workshop=workshop,archive=results,rooms=scenes,honors=certs,motor=motor,errors=err)
 Path('coverage-'+str(w)+'.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2),encoding='utf8')
 assert not err,err
 p.close()
b.close()
pw.stop()
