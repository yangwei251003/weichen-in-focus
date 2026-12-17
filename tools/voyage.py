"""Flight controls, motion handoffs and catch regression. Run against a built site."""
from playwright.sync_api import sync_playwright
import sys
import base64
from pathlib import Path

base=(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:5271/').rstrip('/')+'/'
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    for width,height in [(1440,900),(390,844)]:
        mobile=width<700
        p=b.new_page(viewport=dict(width=width,height=height),is_mobile=mobile,has_touch=mobile,reduced_motion='reduce')
        p.set_default_timeout(32000)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' else None)
        cd=p.context.new_cdp_session(p)
        def shot(tag):
            snap=cd.send('Page.captureScreenshot',dict(format='png',fromSurface=True,captureBeyondViewport=False))
            Path(f'fly-{width}-{tag}.png').write_bytes(base64.b64decode(snap['data']))
        def press(sel):
            node=p.locator(sel).first
            if mobile:node.tap()
            else:node.click()
        def state(name):
            p.wait_for_function("s=>document.querySelector('#sky').dataset.state===s",arg=name)
        def condition(test):
            p.wait_for_function("()=>{const $=s=>document.querySelector(s);return "+test+"}")
        def x():
            return p.locator('#airFrame').bounding_box()['x']
        def clear():
            condition("$('#sky').hidden && $('#flightStatus').textContent==='待机'")
            assert not p.locator('#portrait').evaluate('n=>n.inert')
            assert not p.locator('#driveLab').evaluate('n=>n.inert')
        p.add_init_script("""window.blades=new Set()
          const start=OscillatorNode.prototype.start
          OscillatorNode.prototype.start=function(...args){
            blades.add(this)
            this.addEventListener('ended',()=>blades.delete(this))
            return start.apply(this,args)
          }""")
        p.goto(base+'?motion=full&edition=4.5#about',wait_until='domcontentloaded')
        p.wait_for_selector('#homeBase canvas')
        p.evaluate('document.fonts.ready')
        press('#audio')
        press('#quiet')
        press('#flyAway')
        state('orbit')
        condition("!$('#crewFeed').hidden && !$('#skyFinder').hidden && $('#skyTitle').textContent && blades.size===4")
        shot('honors')
        print(width,'honor',p.inner_text('#skyTitle'),flush=True)
        press('#skyTitle')
        p.wait_for_selector('#modal[open] .zoomview')
        condition("$('#sky').hidden && !blades.size")
        press('#modal .close')
        state('free')
        condition("!$('#sky').hidden && blades.size===4")
        press('nav a[href="#works"]')
        state('orbit')
        condition("!$('#skyTitle').disabled && !$('#skyFinder').hidden")
        label=p.inner_text('#skyTitle')
        print(width,'project',label,flush=True)
        shot('works')
        press('#skyTitle')
        p.wait_for_selector('#modal[open]')
        assert label in p.inner_text('#modal')
        press('#modal .close')
        state('free')
        condition("!$('#sky').hidden && blades.size===4")
        press('#flyCam')
        assert p.get_attribute('#flyCam','aria-pressed')=='true'
        start=x()
        if mobile:
            r=p.locator('#stick').bounding_box()
            u,v=r['x']+r['width']/2,r['y']+r['height']/2
            def touch(event,a,b):
                cd.send('Input.dispatchTouchEvent',dict(type='touch'+event,touchPoints=[] if event=='End' else [dict(x=a,y=b,id=1)]))
            touch('Start',u,v)
            touch('Move',u-35,v)
            condition("$('#airFrame').getBoundingClientRect().x<innerWidth*.48")
            touch('Move',u,v+42)
        else:
            p.keyboard.down('a')
            condition("$('#airFrame').getBoundingClientRect().x<innerWidth*.48")
            p.keyboard.up('a')
            p.keyboard.down('ArrowDown')
        assert x()<start-25
        y=p.evaluate('scrollY')
        p.wait_for_function('y=>scrollY>y+275',arg=y)
        shot('manual')
        if mobile:touch('End',u,v)
        else:p.keyboard.up('ArrowDown')
        p.wait_for_timeout(830)
        y=p.evaluate('scrollY')
        p.wait_for_timeout(230)
        assert abs(y-p.evaluate('scrollY'))<6
        if mobile:
            p.set_viewport_size(dict(width=844,height=390))
            p.wait_for_timeout(600)
            condition("$('#airFrame').getBoundingClientRect().y<innerHeight")
            shot('wide')
            p.set_viewport_size(dict(width=width,height=height))
            p.wait_for_timeout(410)
            press('#flyHome')
        else:
            p.keyboard.press('Space')
            state('leg')
            p.keyboard.press('r')
        state('return')
        state('catch')
        shot('return')
        clear()
        condition("!blades.size")
        assert p.locator('#portrait canvas').bounding_box()['y']>0
        print(width,'movement, detail, return passed',flush=True)
        press('#flyNav')
        state('launch')
        press('#flyAuto')
        state('free')
        press('#tour')
        p.wait_for_selector('#tourRoom[open] #portrait canvas')
        press('#leftTurn')
        press('#endTour')
        condition("!$('#sky').hidden && !$('#tourRoom').open")
        press('#flyExit')
        clear()
        assert not errors,errors
        print(width,'tour and exit passed',flush=True)
        p.close()
    b.close()
