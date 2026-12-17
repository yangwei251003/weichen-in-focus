"""Test the shared portrait, circuit, rotor audio and navigation on a built site."""
from playwright.sync_api import sync_playwright
import sys
base = (sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:5271').rstrip('/')+'/'
instrument = """() => {
  window.motors=new Set()
  const start=OscillatorNode.prototype.start
  OscillatorNode.prototype.start=function(...args){
    motors.add(this)
    this.addEventListener('ended',()=>motors.delete(this))
    return start.apply(this,args)
  }
  const connect=AudioNode.prototype.connect
  AudioNode.prototype.connect=function(...args){
    if(args[0]===this.context.destination){
      window.testMeter=this.context.createAnalyser()
      connect.call(this,window.testMeter)
    }
    return connect.apply(this,args)
  }
  window.testAudio=()=>{
    const wave=new Float32Array(testMeter.fftSize)
    testMeter.getFloatTimeDomainData(wave)
    return [Math.max(...wave),...[...motors].map(o=>o.frequency.value)]
  }
}"""
with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    for w,h in [(1440,950),(390,844)]:
        mobile=w<700
        p=b.new_page(viewport=dict(width=w,height=h),is_mobile=mobile,has_touch=mobile,reduced_motion='reduce')
        p.set_default_timeout(16000)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text[:210]) if m.type=='error' else None)
        p.add_init_script('('+instrument+')()')
        p.goto(base+'?motion=full&edition=4.4#about',wait_until='domcontentloaded',timeout=60000)
        p.wait_for_selector('#homeBase #portrait canvas')
        p.evaluate('document.fonts.ready')
        p.wait_for_timeout(500)
        p.evaluate("window.scrollTo({top:document.querySelector('#homeBase').getBoundingClientRect().top+scrollY-83,behavior:'instant'})")
        def click(sel):
            obj=p.locator(sel).first
            obj.tap() if mobile else obj.click()
        def status(label):
            p.wait_for_function("label=>document.querySelector('#flightStatus').textContent===label",arg=label)
        def is_on():
            return p.get_attribute('#lesson','aria-pressed')=='true'
        def sound():
            return p.evaluate('testAudio()')
        def silent():
            p.wait_for_function('motors.size===0')
        # The canvas loads within a 480px margin. Wait until the bench
        # enters view before observing its first (automatic) lap.
        p.wait_for_selector('#driveLab[data-visible="true"]')
        p.wait_for_function("document.querySelector('#driveLab').getBoundingClientRect().top<innerHeight")
        p.wait_for_function("document.querySelector('#lesson').getAttribute('aria-pressed')==='true' || document.querySelector('#flightStatus').textContent!=='待机'", timeout=12000)
        if is_on():click('#liftOff')
        status('待机')
        p.wait_for_timeout(360)
        assert not is_on()
        assert p.evaluate('document.body.scrollWidth<=innerWidth')
        assert p.locator('#throttle').input_value()=='1'
        canvas=p.locator('#portrait canvas')
        r=canvas.bounding_box()
        # Hit the actual aircraft, not a button overlay.
        x=r['x']+r['width']*.32
        y=r['y']+r['height']*.65
        if mobile:p.touchscreen.tap(x,y)
        else:p.mouse.click(x,y)
        assert is_on()
        status('悬停')
        assert p.evaluate('motors.size')==0
        click('#audio')
        p.wait_for_selector('#audio[aria-pressed=true]')
        click('#quiet')
        click('.rateDrive')
        assert p.input_value('#throttle')=='2'
        p.wait_for_timeout(1250)
        high=sound()
        print(w,'2x',high,flush=True)
        assert len(high)==5 and high[0]>.0001
        p.screenshot(path='flight-'+str(w)+'.png')
        slider=p.locator('#throttle').bounding_box()
        x=slider['x']+2
        y=slider['y']+slider['height']*.5
        if mobile:p.touchscreen.tap(x,y)
        else:
            p.mouse.move(slider['x']+slider['width']-8,y)
            p.mouse.down()
            p.mouse.move(x,y,steps=7)
            p.mouse.up()
        assert p.inner_text('.rateDrive')=='0.5×'
        p.wait_for_timeout(1350)
        low=sound()
        print(w,'0.5x',low,flush=True)
        assert len(low)==5 and high[1]>low[1]*1.4 and low[0]>.0001
        click('.reverseDrive')
        status('反转演示')
        click('#resume')
        p.wait_for_selector('#tourRoom[open] #portrait canvas')
        assert not p.locator('#flightStrip').is_visible()
        silent()
        click('#doIt')
        click('#endTour')
        p.wait_for_selector('#homeBase #portrait canvas')
        assert '四旋翼' in canvas.get_attribute('aria-label')
        p.wait_for_function('motors.size===4')
        click('#leftTurn')
        click('#rightTurn')
        click('#reset')
        canvas.press('Space')
        assert not is_on()
        status('待机')
        silent()
        click('.advanceDrive')
        assert not is_on()
        p.wait_for_timeout(500)
        p.locator('#throttle').press('ArrowRight')
        assert is_on() and p.inner_text('.rateDrive')=='0.55×'
        p.wait_for_function('motors.size===4')
        click('#audio')
        click('[data-mix="off"]')
        silent()
        click('#liftOff')
        status('待机')
        assert not errors,errors
        print(w,'passed',flush=True)
        p.close()
    b.close()
