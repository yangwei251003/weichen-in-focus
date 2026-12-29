from playwright.sync_api import sync_playwright
import sys
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:5271/'
with sync_playwright() as pw:
 b=pw.chromium.launch()
 for mobile in [False,True]:
  name='mobile' if mobile else 'desktop'
  p=b.new_page(is_mobile=mobile,has_touch=mobile,viewport={'width':390 if mobile else 1264,'height':844 if mobile else 712},reduced_motion='no-preference')
  p.set_default_timeout(10000)
  p.on('pageerror',lambda e:print('ERROR',e))
  p.goto(url,wait_until='domcontentloaded',timeout=45000)
  p.locator('#opening').wait_for(state='hidden')
  p.evaluate("document.fonts.ready")
  p.screenshot(path=name+'-new.png')
  def move(s):
   p.locator(s).first.evaluate("el=>el.scrollIntoView({behavior:'instant',block:'center'})")
   p.wait_for_timeout(150)
  def click(s):
   e=p.locator(s).first
   if mobile:e.tap()
   else:e.click()
  def drag(box,control):
   p.wait_for_timeout(350)
   click(control)
   im=p.locator(box+' img')
   im.evaluate('i=>i.decode()')
   v=p.locator(box)
   rect=v.bounding_box()
   vals='b=>[b.classList.contains("large"),b.scrollLeft,b.scrollTop,b.scrollWidth,b.scrollHeight,b.clientWidth,b.clientHeight]'
   a=v.evaluate(vals)
   x=rect['x']+rect['width']*.61
   y=rect['y']+rect['height']*.54
   if mobile:
    c=p.context.new_cdp_session(p)
    def t(kind,points):c.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':points})
    t('touchStart',[dict(x=x,y=y)])
    for i in range(1,7):t('touchMove',[dict(x=x-15*i,y=y-8*i)])
    t('touchEnd',[])
    c.detach()
   else:
    p.mouse.move(x,y);p.mouse.down();p.mouse.move(x-90,y-48,steps=6);p.mouse.up()
   p.wait_for_timeout(120)
   z=v.evaluate(vals)
   print(name,box,a,z,flush=True)
   assert z[0] and abs(z[1]-a[1])>50
   click(control)
   p.wait_for_timeout(250)
   print('restored',v.evaluate(vals))
   if v.evaluate(vals)[0]:p.screenshot(path='drag-fail.png')
   assert not v.evaluate(vals)[0]
  click('#allAtOnce')
  for index in [1,6,7]:
   sel='.tile[data-id="'+str(index)+'"] .open-card'
   move(sel);last=p.evaluate('scrollY')
   click(sel)
   p.wait_for_timeout(430)
   p.screenshot(path=name+'-v3-'+str(index)+'.png')
   assert p.locator('.inside').evaluate('e=>e.scrollTop')==0
   if index==1:drag('.showcase','.inspect')
   p.locator('.inside').evaluate('e=>e.scrollTop=500')
   click('.close')
   p.locator('#modal').wait_for(state='hidden')
   assert abs(p.evaluate('scrollY')-last)<3
  move('#awardFilters');click('#awardFilters button:nth-child(3)')
  click('#moreAwards')
  p.wait_for_timeout(810)
  move('.award')
  click('.award')
  p.locator('.zoomview img').evaluate('i=>i.decode()')
  drag('.zoomview','.zoom')
  click('.close')
  p.locator('#modal').wait_for(state='hidden')
  print('PASS',name)
  p.close()
 b.close()
