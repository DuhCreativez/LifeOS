from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse,unquote
root=Path.cwd();out=root/'settings-review';out.mkdir(exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True)
 c=b.new_context(viewport={'width':393,'height':852},service_workers='block')
 page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  u=urlparse(r.request.url);f=root/(unquote(u.path).lstrip('/') or 'index.html')
  if u.hostname=='lifeos-test.local' and f.is_file():r.fulfill(path=str(f))
  else:r.abort()
 page.route('**/*',route);page.goto('https://lifeos-test.local/')
 page.wait_for_function("typeof openAppSettings==='function'")
 page.locator('#portal-enter').click()
 raw=page.evaluate('localStorage.getItem(KEY)')
 count=0
 for theme in ['classic','ice','amber','emerald','violet','crimson']:
  page.evaluate("(t)=>saveAppearance(t)",theme)
  for width in [320,393,412,1440]:
   page.set_viewport_size({'width':width,'height':852})
   page.evaluate("openAppSettings();document.querySelectorAll('#pwa-dialog details.settings-section').forEach(d=>d.open=false)")
   assert page.locator('#pwa-dialog').is_visible()
   for section in page.locator('#pwa-dialog details.settings-section').all():
    label=section.locator(':scope > summary > span')
    assert label.evaluate("(e)=>getComputedStyle(e).clipPath")== 'none'
    assert label.evaluate("(e)=>getComputedStyle(e,'::before').display")=='none'
    assert label.evaluate("(e)=>getComputedStyle(e,'::after').display")=='none'
    assert label.evaluate("(e)=>getComputedStyle(e).paddingTop")=='0px'
    summary=section.locator(':scope > summary')
    assert summary.bounding_box()['height']<=80,(theme,width,summary.inner_text(),summary.bounding_box())
    summary.click()
    assert section.evaluate("(e)=>e.open")
    summary.click()
    assert not section.evaluate("(e)=>e.open")
   assert page.locator('#pwa-dialog').evaluate("(e)=>e.scrollWidth<=e.clientWidth+1")
   if theme=='classic' and width==393:
    page.evaluate("document.querySelector('#pwa-dialog').scrollTop=0")
    page.locator('#pwa-dialog').screenshot(path=str(out/'compact-settings.png'),animations='disabled')
   page.locator('#pwa-close').click()
   assert not page.locator('#pwa-dialog').is_visible()
   assert page.locator('#home-progress-title').evaluate("(e)=>getComputedStyle(e).clipPath")!='none'
   count+=1
  print('PASS theme '+theme,flush=True)
 assert page.evaluate('localStorage.getItem(KEY)')==raw
 assert not errors,errors
 print('PASS '+str(count)+' settings theme/width combinations, unframed disclosure rows and unchanged homepage/database',flush=True)
 b.close()
