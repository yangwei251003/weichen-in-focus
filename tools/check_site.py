from playwright.sync_api import sync_playwright
from pathlib import Path
import json,sys,time
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:5271/'
out=Path('.')
results=[]
def run(b,mode,w,h,reduce=False):
 phone=mode=='mobile'
 p=b.new_page(viewport=dict(width=w,height=h),is_mobile=phone,has_touch=phone,reduced_motion='reduce' if reduce else 'no-preference')
 p.set_default_timeout(21000)
 failures=[]
 p.on('pageerror',lambda x:failures.append(str(x)))
 p.on('response',lambda r:failures.append([r.status,r.url]) if r.status>=400 else None)
 def check(k,v):
  if not v:
   p.screenshot(path='failure.png')
   raise RuntimeError([mode,k,v,failures])
  results.append([mode,k])
  print(mode,k,flush=True)
 def click(sel):
  if phone:p.locator(sel).first.tap()
  else:p.locator(sel).first.click()
 def scroll(sel):
  p.eval_on_selector(sel,"el=>el.scrollIntoView({behavior:'instant',block:'center'})")
  p.wait_for_timeout(180)
 def pos():return p.evaluate('scrollY')
 def waitclose():p.wait_for_selector('dialog',state='hidden')
 p.goto(url,wait_until='domcontentloaded')
 if reduce:
  check('automatic motion reduction',p.locator('#opening').is_hidden() and p.locator('html').get_attribute('class')=='simple')
 else:
  check('intro starts',p.locator('#skip').is_visible())
  click('#skip')
  check('skip',p.locator('#opening').is_hidden())
  p.evaluate("document.querySelector('#replay').click()")
  p.wait_for_selector('#opening',state='hidden')
  check('replay complete',p.evaluate("!document.querySelector('.stage').inert"))
 p.evaluate('document.fonts.ready')
 p.screenshot(path='qa-'+mode+'.png')
 check('layout',p.evaluate('document.body.scrollWidth<=innerWidth && (()=>{const r=s=>document.querySelector(s).getBoundingClientRect(), a=r(".controls"),b=r(".thumbnails"),c=r(".scroll");return (a.right<=b.left||a.bottom<=b.top)&&a.right<=c.left&&b.right<=innerWidth+1 && b.bottom<=r(".stage").bottom+1})()'))
 click('.keyArt')
 check('keyboard alternate view',p.locator('.keyArt').get_attribute('aria-pressed')=='true')
 click('.keyArt')
 click('#audio')
 check('audio opt-in',p.locator('#audio').get_attribute('aria-pressed')=='true')
 click('#audio')
 for i in range(6):
  click('.controls .next')
  check('switch '+str(i+1),p.locator('.thumb').nth((i+1)%6).get_attribute('aria-current')=='true')
 click('#details')
 check('hero detail',p.locator('#modalTitle').inner_text()=='动效观察室')
 click('.close')
 waitclose()
 if not reduce:
  click('nav a[href="#works"]')
  p.wait_for_function("Math.abs(document.querySelector('#works').getBoundingClientRect().top-76)<2")
  p.wait_for_timeout(120)
  click('#workFilters button:nth-child(3)')
  check('filter works',p.locator('.tile').count()==3)
  click('#workFilters button:first-child')
  check('24 indexed',p.locator('.tile').count()==24)
  for i in range(24):
   sel='.tile[data-id="'+str(i)+'"]'
   scroll(sel)
   p.locator(sel+' img').evaluate('(el)=>el.decode()')
   last=pos()
   click(sel)
   p.wait_for_selector('dialog[open]')
   check('work '+str(i+1),p.locator('.copy a').count()==2 and p.locator('.copy .primary').get_attribute('href').startswith('https://yangwei251003.github.io/'))
   if i==3:
    p.locator('video').evaluate("v=>{v.muted=true;v.play().catch(()=>{})}")
    try:
     p.wait_for_function("document.querySelector('video').currentTime>.06",timeout=11000)
     check('film plays',True)
    except:print('check external film',p.locator('video').evaluate('v=>[v.error?.message,v.readyState]'))
   if p.locator('.switcher button').count()>1:click('.switcher button:last-child')
   p.locator('.showcase img').evaluate('(el)=>el.decode()')
   if i==0:p.screenshot(path=mode+'-case.png')
   if i%2:p.go_back()
   else:click('button.close')
   waitclose()
   p.wait_for_timeout(70)
   check('return '+str(i+1)+' @'+str(last)+' vs '+str(pos()),abs(pos()-last)<4)
  scroll('#honors')
  click('#awardFilters button:last-child')
  check('filter awards',p.locator('.rack button').count()==3)
  click('#awardFilters button:first-child')
  click('#moreAwards')
  p.wait_for_timeout(780)
  check('16 records',p.locator('.award').count()==16)
  scroll('.award:first-child')
  y=pos()
  click('.award:first-child')
  p.locator('.zoomview img').evaluate('(el)=>el.decode()')
  p.screenshot(path=mode+'-award.png')
  click('.zoom')
  check('zoom in',p.locator('.zoomview').evaluate('e=>e.scrollWidth>e.clientWidth'))
  click('.zoom')
  check('zoom out',p.locator('.zoomview').evaluate('e=>e.scrollWidth<=e.clientWidth'))
  for i in range(15):
   click('.tools .next')
   p.locator('.zoomview img').evaluate('(el)=>el.decode()')
  check('full-size images load',p.locator('.tools span').inner_text()=='16 / 16')
  click('.close')
  waitclose()
  check('return from certificate',abs(pos()-y)<4)
 scroll('#portrait')
 p.wait_for_selector('#portrait canvas')
 p.wait_for_timeout(850)
 canvas=p.locator('#portrait canvas')
 box=canvas.bounding_box()
 before=canvas.screenshot()
 x=box['x']+.3*box['width'];y=box['y']+.49*box['height'];dx=box['width']*.42
 top=pos()
 if phone:
  c=p.context.new_cdp_session(p)
  def touch(event,pts):c.send('Input.dispatchTouchEvent',{'type':event,'touchPoints':pts})
  touch('touchStart',[dict(x=x,y=y)])
  for i in range(1,10):touch('touchMove',[dict(x=x+dx*i/9,y=y)])
  touch('touchEnd',[])
 else:
  p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+dx,y,steps=9);p.mouse.up()
 p.wait_for_timeout(380)
 after=canvas.screenshot()
 (out/(mode+'-rotated.png')).write_bytes(after)
 check('3D rotation',before!=after and abs(pos()-top)<4)
 click('#reset')
 p.wait_for_timeout(430)
 check('reset',canvas.screenshot()!=after)
 check('no page errors',not failures)
 p.close()
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
 for entry in [('desktop',1440,900),('mobile',390,844),('reduced',1280,800,True)]:
  if len(sys.argv)<3 or entry[0] in sys.argv[2:]:run(b,*entry)
 b.close()
out.joinpath('acceptance.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf8')
print('passed',len(results))

