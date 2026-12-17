from playwright.sync_api import sync_playwright
import sys
url=(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:5271/').rstrip('/')+'/?motion=full&edition=4'
with sync_playwright() as pw:
 b=pw.chromium.launch()
 for w,h in [(390,844),(1440,900)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<500,has_touch=w<500)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.route('**/art/*.webp',lambda r:r.abort() if any(n in r.request.url for n in ['board','guide','flat']) else r.continue_())
  p.route('**/works/**',lambda r:r.abort())
  p.goto(url,wait_until='domcontentloaded',timeout=75000)
  p.wait_for_selector('.thumb',state='attached',timeout=30000)
  p.wait_for_selector('#opening',state='hidden')
  p.wait_for_timeout(350)
  visible=p.evaluate("""()=>[...document.querySelectorAll('.thumb img')].filter(el=>el.getBoundingClientRect().left<el.closest('.thumbnails').getBoundingClientRect().right).map(el=>el.naturalWidth)""")
  assert visible and all(visible)
  # Check the next two lazy images as well without waiting for a swipe.
  p.evaluate("Array.from(document.querySelectorAll('.thumb img')).slice(0,6).forEach(el=>el.loading='eager')")
  p.wait_for_timeout(250)
  values=p.evaluate("""()=>[...document.querySelectorAll('img[data-hd]'),...Array.from(document.querySelectorAll('.thumb img')).slice(0,6)].map(e=>[e.naturalWidth,e.src.slice(0,5)])""")
  print(w,values,errors[:3],flush=True)
  p.screenshot(path='weak'+str(w)+'.png')
  assert not errors and all(x>0 and s=='data:' for x,s in values)
  p.unroute_all()
  p.reload(wait_until='domcontentloaded')
  p.wait_for_function("""()=>Array.from(document.querySelectorAll('img[data-hd]')).every(e=>e.complete && e.naturalWidth && !e.src.startsWith('data:'))""")
  print('HD',w,p.evaluate("Array.from(document.querySelectorAll('img[data-hd]')).map(el=>el.naturalWidth)"),flush=True)
  assert not errors
  p.close()
 b.close()
