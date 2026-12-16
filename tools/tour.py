"""Exercise the edition's gestures through real mouse and emulated touch input."""
from playwright.sync_api import sync_playwright
import sys
url = sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:5271/'
def exercise(browser, phone):
    name = 'phone' if phone else 'desktop'
    p = browser.new_page(viewport={'width':390 if phone else 1366, 'height':844 if phone else 768},is_mobile=phone,has_touch=phone,reduced_motion='reduce')
    errors = []
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
    p.set_default_timeout(18000)
    def hit(sel):
        target = p.locator(sel).first
        if phone: target.tap()
        else: target.click()
    def drag(sel):
        box=p.locator(sel).first.bounding_box()
        start=box['x']+box['width']*.68
        y=box['y']+box['height']*.47
        distance=min(184,box['width']*.4)
        if phone:
            c=p.context.new_cdp_session(p)
            def touch(kind,points):
                c.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':points})
            touch('touchStart',[dict(x=start,y=y)])
            for i in range(1,9):touch('touchMove',[dict(x=start-distance*i/8,y=y)])
            touch('touchEnd',[])
            c.detach()
        else:
            p.mouse.move(start,y)
            p.mouse.down()
            p.mouse.move(start-distance,y,steps=8)
            p.mouse.up()
        p.wait_for_timeout(650)
    def go(sel):
        p.locator(sel).first.evaluate("e=>e.scrollIntoView({behavior:'instant'})")
        p.wait_for_timeout(550)
    p.goto(url+'?motion=full',wait_until="domcontentloaded",timeout=45000)
    p.locator('#opening').wait_for(state='hidden')
    assert p.locator('html.full').count()==1
    p.evaluate('document.fonts.ready')
    if phone:
        drag('.exhibit')
        assert p.locator('#heroTitle').text_content()=='电气实训台'
        hit('.controls .prev')
        p.wait_for_timeout(680)
    hit('.spark')
    hit('.hostFace')
    p.wait_for_selector('#tourRoom[open] canvas')
    p.wait_for_timeout(1500)
    p.screenshot(path=name+'-guide.png')
    for i,title in enumerate(['动效观察室','电气实训台','六角雪晶']):
        hit('.props button:nth-child(%d)'%(i+1))
        assert title in p.locator('.toWork').inner_text()
        for j in range(3):
            if j:hit('.nextStop')
            assert str(j+1)+'/3' in p.locator('.nextStop').inner_text()
        print(name,'route',i+1,p.locator('.toWork').inner_text(),flush=True)
    hit('.props button:nth-child(2)')
    hit('.nextStop')
    hit('.toWork')
    assert p.locator('#modalTitle').inner_text()=='叶序灯'
    hit('#modal .close')
    p.locator('#modal').wait_for(state='hidden')
    assert p.locator('#tourRoom[open]').count()==1
    hit('#portrait canvas')
    assert p.locator('.figure').get_attribute('data-cue')=='snow'
    drag('#portrait canvas')
    assert p.locator('.figure').get_attribute('data-cue')=='snow'
    hit('#reset')
    hit('#endTour')
    p.wait_for_selector('#homeBase canvas',state='attached')
    print(name,'dialog returned',p.evaluate('scrollY'),flush=True)
    go('#works')
    p.screenshot(path=name+'-sheets.png')
    assert p.locator('.tile').count()==24
    for i,n in enumerate([4,3,3,4,3,4,3]):
        hit('#workFilters button:nth-child(%d)'%(i+2))
        assert p.locator('.tile').count()==n
    hit('#workFilters button:first-child')
    hit('#rows')
    p.locator('#searchbox').fill('无人机')
    assert p.locator('.tile').count()>=2
    p.locator('#searchbox').fill('missingzz001')
    hit('#empty button')
    assert p.locator('.tile').count()==24
    hit('#tiles')
    print(name,'index passed',flush=True)
    go('#honors')
    p.wait_for_timeout(450)
    p.screenshot(path=name+'-shelf.png')
    drag('.rack')
    assert p.locator('.rackTools span').inner_text().startswith('02')
    hit('.look')
    p.locator('.zoomview img').evaluate('e=>e.decode()')
    p.wait_for_timeout(500)
    drag('.zoomview')
    assert p.locator('.tools span').inner_text().startswith('03')
    hit('.close')
    p.locator('#modal').wait_for(state='hidden')
    print(name,'honors passed',flush=True)
    go('#about')
    p.wait_for_timeout(1100)
    assert p.locator('#homeBase canvas').is_visible()
    hit('.props button:nth-child(2)')
    p.wait_for_timeout(1400)
    p.screenshot(path=name+'-bio.png')
    print(name,'errors',errors,flush=True)
    assert not errors
    p.close()
with sync_playwright() as w:
    b=w.chromium.launch(args=['--enable-unsafe-swiftshader'])
    for phone in [True,False]: exercise(b,phone)
    b.close()
