from playwright.sync_api import sync_playwright
from pathlib import Path
import sys, json
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:5271/'
with sync_playwright() as pw:
 b=pw.chromium.launch()
 p=b.new_page(reduced_motion="reduce", viewport={'width':1366,'height':768})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r: errors.append([r.status,r.url]) if r.status>=400 else None)
 def verify(suffix,full):
  p.goto(url+suffix,wait_until='domcontentloaded',timeout=45000)
  p.wait_for_selector('#motionToggle')
  info=p.evaluate('''()=>[document.title,document.documentElement.className,document.querySelector('#motionToggle').innerText,document.querySelector('#opening').hidden,matchMedia('(prefers-reduced-motion: reduce)').matches,document.querySelectorAll('.tile').length]''')
  print(suffix,info,flush=True)
  assert info[1]==('full' if full else 'simple') and info[-1]==12 and p.locator(".thumb").count()==116 and info[-2]==True
  p.locator('#opening').wait_for(state='hidden')
 verify('',False)
 verify('?motion=full',True)
 verify('',True)
 for w,h in [(320,640),(360,740),(375,812),(393,852),(430,932),(768,1024),(1024,768),(1280,720),(1536,864),(1920,1080)]:
  p.set_viewport_size({'width':w,'height':h})
  p.evaluate('document.fonts.ready')
  a=p.evaluate('''()=>{let r=sel=>document.querySelector(sel).getBoundingClientRect();return [document.body.scrollWidth-innerWidth,r('nav').left-r('.brand').right,r('.extras').left-r('nav').right,innerWidth>750?r('.thumbnails').left-r('.controls').right:r('.thumbnails').top-r('.controls').bottom,r('.bottom').top-r('.pitch .actions').bottom]}''')
  print(w,a,flush=True)
  assert a[0]<=0 and min(a[1:])>=0
 verify('?motion=auto',False)
 verify('',False)
 p.goto(url+'#work-pond-skip')
 p.wait_for_selector('dialog[open]')
 p.locator('button.close').click()
 p.locator('#modal').wait_for(state='hidden')
 assert p.url.endswith('#works')
 print('deep link passed',p.url,errors)
 assert not errors
 b.close()
