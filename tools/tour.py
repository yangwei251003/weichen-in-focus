"""Real input and navigation checks for the portfolio. Run against the built site."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
url=(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:5271').rstrip('/')+'/'
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
 for name,w,h,m in [('desktop',1440,900,False),('mobile',390,844,True)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=m,has_touch=m,reduced_motion='reduce',device_scale_factor=1)
  p.set_default_timeout(12000)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  def click(s):
   v=p.locator(s).first
   if m:v.tap()
   else:v.click()
  def pic(label,delay=330):
   p.wait_for_timeout(delay)
   p.screenshot(path=name+label+'.png')
  def closed(s):
   p.wait_for_selector(s,state='hidden')
  def goto(hash):
   p.goto(url+'?motion=full'+hash,timeout=30000)
   p.wait_for_selector('.thumb',state='attached')
  goto('')
  if p.locator('#skip').is_visible():click('#skip')
  closed('#opening')
  p.evaluate('document.fonts.ready')
  pic('')
  assert p.locator('html.full').count()
  click('#audio')
  p.wait_for_selector('#audio[aria-pressed=true]')
  pic('-mix')
  click('#quiet')
  click('.keyArt')
  assert p.locator('.keyArt').get_attribute('aria-pressed')=='true'
  assert not p.eval_on_selector('#top','e=>e.scrollLeft')
  click('.keyArt')
  click('.spark')
  click('.controls .next')
  click('.hostFace')
  p.wait_for_selector('#portrait canvas')
  p.wait_for_selector('.ex-art')
  assert 'dianqi-practice-lab' in p.url
  click('#doIt')
  pic('-solar',640)
  bounds=p.locator('#portrait canvas').bounding_box()
  x,y=bounds['x']+bounds['width']*.42,bounds['y']+bounds['height']*.5
  if m:
   cd=p.context.new_cdp_session(p)
   def touch(t,xs):
    cd.send('Input.dispatchTouchEvent',dict(type='touch'+t,touchPoints=[dict(x=i,y=y,id=a) for a,i in enumerate(xs)]))
   touch('Start',[x])
   for k in range(10):touch('Move',[x+(k+1)*14])
   touch('End',[])
  else:
   p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+200,y,steps=12);p.mouse.up()
  pic('-turn')
  click('#reset')
  click('#endTour')
  closed('#tourRoom')
  click('nav a[href="#works"]')
  p.wait_for_timeout(800)
  pic('-index')
  if m:click('#filterControl')
  click('#workFilters button:nth-child(2)')
  assert p.locator('.tile').count()==3
  pic('-boards')
  click('[data-pin=chess-study-atelier]')
  click('[data-pin=xiangqi-study-studio]')
  click('#runList')
  p.wait_for_selector('#bench[data-slug=chess-study-atelier] .ex-art')
  click('.ex-input button:nth-child(2)')
  assert 'd4' in p.locator('#scene output').inner_text()
  pic('-international',550)
  click('#forwardOne')
  assert 'xiangqi-study-studio' in p.url
  click('#doIt')
  pic('-game',620)
  click('#toWork')
  p.wait_for_selector('#modal[open]')
  assert '中国象棋' in p.locator('#modalTitle').inner_text()
  pic('-detail',570)
  click('.switcher button:nth-child(2)')
  click('.inspect')
  assert p.locator('.showcase.large').count()
  click('.inspect')
  click('#modal details summary')
  click('#modal .close')
  closed('#modal')
  click('#clearList')
  click('#rows')
  p.locator('#searchbox').fill('未来庭院')
  assert p.locator('.tile').count()==1
  click('.open-card')
  p.wait_for_selector('#modal[open]')
  click('.liveDemo')
  p.wait_for_selector('#bench[data-slug=ai3d-future-courtyard] .ex-art')
  click('#doIt')
  p.go_back()
  closed('#tourRoom')
  assert p.locator('#modal').is_visible()
  p.go_back()
  closed('#modal')
  assert p.locator('#searchbox').input_value()=='未来庭院'
  assert p.evaluate("document.activeElement.classList.contains('open-card')")
  click('#tiles')
  p.locator('#searchbox').fill('')
  click('#pages button:last-child')
  assert p.locator('.tile').count()==2
  click('nav a[href="#honors"]')
  pic('-honors',1050)
  click('.look')
  click('.zoom')
  assert p.locator('.zoomview.large').count()
  if m:
   r=p.locator('.zoomview').bounding_box()
   x=r['x']+r['width']/2;y=r['y']+r['height']/2
   touch('Start',[x-33,x+33]);touch('Move',[x-74,x+74]);touch('End',[])
  click('.zoom')
  click('#modal .close')
  closed('#modal')
  click('nav a[href="#about"]')
  pic('-about',1150)
  goto('#record-6')
  p.wait_for_selector('.zoomview')
  assert '机器人' in p.locator('#modalTitle').inner_text()
  click('#modal .close')
  closed('#modal')
  goto('#work-wrong-address')
  p.wait_for_selector('#missing-link')
  assert p.url.endswith('#works')
  print(name,'passed',errors,flush=True)
  assert not errors
  p.close()
 b.close()
