from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse,unquote
root=Path.cwd(); out=root/'visual-audit'; out.mkdir(exist_ok=True)
with sync_playwright() as p:
 browser=p.chromium.launch(channel='chrome',headless=True)
 ctx=browser.new_context(viewport={'width':393,'height':852},service_workers='block')
 page=ctx.new_page(); errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('dialog',lambda d:d.accept())
 def route(r):
  u=urlparse(r.request.url); file=root/(unquote(u.path).lstrip('/') or 'index.html')
  if u.hostname=='lifeos-test.local' and file.is_file():r.fulfill(path=str(file))
  else:r.abort()
 page.route('**/*',route);page.goto('https://lifeos-test.local/')
 page.wait_for_function("typeof pgMuscleProgress==='function'")
 page.locator('#portal-enter').click()
 page.evaluate("navigate('health','Exercise');rtGo('library')")
 page.locator('#ex-search').fill('Neutral Grip Lat Pulldown')
 assert page.locator('[data-excustomcreate]').is_visible()
 page.locator('[data-excustomcreate]').click()
 f=page.locator('.ex-custom form')
 assert f.locator('[name=name]').input_value()=='Neutral Grip Lat Pulldown'
 f.locator('[name=equipment]').fill('Cable')
 f.locator('summary').first.click()
 f.locator('[name=primaryKnown][value=lats]').check()
 f.locator('summary').nth(1).click()
 f.locator('[name=secondaryKnown][value=biceps]').check()
 print('counts', f.locator('summary').all_inner_texts(),flush=True)
 page.locator('.ex-custom').screenshot(path=str(out/'custom-create.png'),animations='disabled')
 f.locator('[type=submit]').click()
 assert page.locator('[data-excustomedit]').count()==1
 assert page.evaluate("state.customExercises[0].primary[0]==='lats'")
 page.locator('[data-excustomedit]').click()
 assert f.locator('[name=name]').input_value()=='Neutral Grip Lat Pulldown'
 assert f.locator('[name=primaryKnown][value=lats]').is_checked()
 f.locator('[name=name]').fill('Neutral-Grip Lat Pulldown')
 f.locator('summary').first.click()
 f.locator('[name=primaryKnown][value="middle back"]').check()
 f.locator('[type=submit]').click()
 assert page.evaluate("state.customExercises.length===1 && state.customExercises[0].primary.includes('middle back')")
 page.locator('.ex-library-item').screenshot(path=str(out/'custom-card.png'),animations='disabled')
 page.locator('[data-exadd]').click()
 page.locator('[data-exmetric=reps]').first.fill('15')
 page.locator('[data-exmetric=weight]').first.fill('5')
 page.locator('.ex-set').first.screenshot(path=str(out/'gold-set.png'),animations='disabled')
 print('gold',page.locator('[data-exmetric=reps]').first.evaluate("(e)=>({color:getComputedStyle(e).color,underline:getComputedStyle(e).borderBottomColor,background:getComputedStyle(e.parentElement).backgroundImage})"),flush=True)
 page.locator('[data-excommit]').click()
 assert page.evaluate("pgMuscleProgress().groups.find(g=>g.key==='lats').xp===10")
 page.evaluate("rtGo('progress')")
 page.locator('.pg-muscle-row').first.screenshot(path=str(out/'muscle-row.png'),animations='disabled')
 page.screenshot(path=str(out/'progress.png'),full_page=True,animations='disabled')
 for theme in ['classic','ice','amber','emerald','violet','crimson']:
  page.evaluate("(t)=>saveAppearance(t)",theme)
  for width in [320,393,412,1440]:
   page.set_viewport_size({'width':width,'height':852})
   for view in ['progress','library','workout']:
    page.evaluate("(v)=>rtGo(v)",view)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(theme,width,view)
   if width==320:
    page.evaluate("rtGo('library')")
    page.locator('[data-excustomedit]').click()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(theme,width,'editor')
    page.locator('.ex-custom').screenshot(path=str(out/f'editor-{theme}-320.png'),animations='disabled')
 print('PASS 6 themes x 4 widths x 3 views; creation, edit, save, progress',flush=True)
 assert not errors, errors
 browser.close()
