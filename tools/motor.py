"""Exercise all 6 switch pairs using mouse and touch on a built site."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
url=(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:5271/').rstrip('/')+'/'
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
 for w,h,mode in [(390,844,'full'),(1440,960,'full'),(320,640,'reduced'),(840,980,'reduced')]:
  m=w<700
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=m,has_touch=m,reduced_motion='reduce')
  p.set_default_timeout(12000)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(url+'?motion='+mode+'&edition=4.4#about',wait_until='domcontentloaded',timeout=55000)
  p.wait_for_selector('#lesson')
  p.locator('#driveLab').scroll_into_view_if_needed()
  p.wait_for_timeout(310)
  def click(s):
   el=p.locator(s)
   el.tap() if m else el.click()
  def active():return p.get_attribute('#lesson','aria-pressed')=='true'
  def angle():return p.get_attribute('.motorRotor','transform')
  def step():return int(p.inner_text('.phaseSteps [aria-pressed=true]'))
  if mode=='reduced':assert not active()
  elif w==390:
   p.wait_for_function("document.querySelector('#lesson').getAttribute('aria-pressed')==='false'")
   assert step()==1
  if active():click('#lesson')
  click('.scopeSwitch')
  assert p.is_visible('#escTiming')
  for i,(a,c) in enumerate([(1,4),(1,6),(3,6),(3,2),(5,2),(5,4)]):
   click('.phaseSteps button:nth-child('+str(i+1)+')')
   p.wait_for_timeout(380 if mode=='full' else 35)
   assert step()==i+1 and not active()
   assert f'Q{a} 与 Q{c} ' in p.inner_text('.driveNote')
   assert p.locator('.leg[data-state=hot] .upper .part').text_content()==f'Q{a}'
   assert p.locator('.leg[data-state=cold] .lower .part').text_content()==f'Q{c}'
   assert p.locator('.tooth[data-state=hot]').count()==2 and p.locator('.tooth[data-state=cold]').count()==2
   if i==2:
    p.locator('.lesson').screenshot(path='wave'+str(w)+'.png')
  click('.advanceDrive');p.wait_for_timeout(440)
  assert step()==1
  before=angle()
  click('.reverseDrive');p.wait_for_timeout(440)
  assert step()==4 and before==angle()
  click('.diagramTap');p.wait_for_timeout(460)
  assert step()==3
  click('.rateDrive')
  assert p.inner_text('.rateDrive')=='2×'
  assert active() and p.input_value('#throttle')=='2'
  a=angle()
  p.wait_for_timeout(880)
  assert angle()!=a
  click('#lesson');assert not active()
  a=angle();p.wait_for_timeout(200)
  assert angle()==a
  click('.scopeSwitch')
  assert p.is_hidden('#escTiming')
  p.locator('.lesson').screenshot(path='motor'+str(w)+'.png')
  width=p.evaluate("()=>[document.body.scrollWidth-innerWidth,...['.lesson','#driveLab','.motorLabel','.motorControls'].map(k=>{const e=document.querySelector(k);return e.scrollWidth-e.clientWidth})]")
  print(w,mode,'6 pairs / forward / reverse / rate / pause',width,errors,flush=True)
  assert max(width)<=1 and not errors
  p.close()
 b.close()
