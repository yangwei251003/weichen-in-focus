"""Touch cancellation, hit targets and sound modes, against the built app."""
from playwright.sync_api import sync_playwright
import sys,statistics
url=(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:5271/').rstrip('/')+'/?motion=full#play-dianqi-practice-lab'
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
 p=b.new_page(is_mobile=True,has_touch=True,viewport={'width':390,'height':844},device_scale_factor=1)
 p.set_default_timeout(11000)
 p.on('pageerror',lambda e:print('ERROR',e))
 p.add_init_script("""window.events=[];window.cancels=0;document.addEventListener('pointercancel',()=>cancels++,true)
 const start=AudioBufferSourceNode.prototype.start
 AudioBufferSourceNode.prototype.start=function(...a){events.push([performance.now(),this.buffer.duration]);return start.apply(this,a)}""")
 p.goto(url)
 p.wait_for_selector('#portrait canvas')
 p.wait_for_selector('.ex-screen')
 p.wait_for_timeout(650)
 def click(s):p.locator(s).first.tap()
 def reset():p.evaluate('events.length=0')
 def events():return p.evaluate('events.length')
 def state():return p.evaluate("()=>[document.querySelector('#scene output').textContent,document.querySelector('#scene input')?.value,document.querySelector('.ex-art').innerHTML]")
 def hit(x,y):
  a=p.locator('#portrait canvas').bounding_box()
  p.touchscreen.tap(a['x']+x*a['width'],a['y']+y*a['height'])
 init=state()
 hit(.55,.40)
 assert p.is_visible('#insight') and state()==init
 click('#hint')
 hit(.29,.60)
 p.wait_for_timeout(150)
 print('default, prop changed',events(),state()!=init,flush=True)
 assert not events() and state()!=init
 click('#soundInRoom')
 click('[data-mix=light]')
 click('#quiet')
 p.wait_for_selector('#soundInRoom[aria-pressed=true]')
 reset();click('#doIt');assert events()>0
 click('#soundInRoom');click('[data-mix=off]');click('#quiet');reset();click('#doIt');assert not events()
 click('#soundInRoom');click('[data-mix=studio]');click('#quiet')
 cd=p.context.new_cdp_session(p)
 targets=p.evaluate("""()=>{const menu=document.querySelector('#whichWork'),out=[]
 for(let i=0;i<menu.options.length;i++){menu.value=i;menu.dispatchEvent(new Event('change'));const s=document.querySelector('#scene .experiment');if(s&&(s.querySelector('input')||['gate','key'].includes(s.dataset.scene)))out.push([i,s.dataset.scene])}
 return out}""")
 print('targets',targets,flush=True)
 issues=[]
 for idx,name in targets:
  p.select_option('#whichWork',str(idx))
  p.wait_for_selector('#scene .ex-screen')
  rect=p.locator('.ex-screen').bounding_box();y=rect['y']+.5*rect['height']
  for j in range(3):
   st=state()
   for k,t in enumerate(['Start','Move','Cancel']):
    if k==2:reset()
    x=rect['x']+(.15+.23*j+.14*k)*rect['width']
    cd.send('Input.dispatchTouchEvent',dict(type='touch'+t,touchPoints=[] if k==2 else [dict(x=x,y=y,id=1)]))
   p.wait_for_timeout(40)
   if st!=state() or events():issues.append([idx,name,j,st[:2],state()[:2],events()])
 print('cancel count',p.evaluate('cancels'),'issues',len(issues),issues[:3],flush=True)
 assert not issues and p.evaluate('cancels')==len(targets)*3 and len(targets)>10
 b.close()
