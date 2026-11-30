from playwright.sync_api import sync_playwright
from pathlib import Path
import json, sys
root=Path.cwd()
out=root/'visual-audit';out.mkdir(exist_ok=True)
with sync_playwright() as p:
 browser=p.chromium.launch(channel='chrome',headless=True)
 ctx=browser.new_context(viewport={'width':412,'height':915},service_workers='block')
 page=ctx.new_page()
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  from urllib.parse import urlparse,unquote
  u=urlparse(r.request.url);path=unquote(u.path).lstrip('/')
  file=root/(path or 'index.html')
  if u.hostname=='lifeos-test.local' and file.is_file(): r.fulfill(path=str(file))
  else:r.abort()
 page.route('**/*',route)
 page.goto('https://lifeos-test.local/')
 page.wait_for_function("typeof state!=='undefined' && typeof progressiveSaveExercise==='function'")
 page.locator('#portal-enter').click()
 print('loaded',page.title(),flush=True)
 print(page.evaluate("({view:exerciseView,keys:Object.keys(state),health:state.health.length,body:document.body.innerText.slice(0,300)})"),flush=True)
 page.evaluate("""()=>{const cat=exerciseCatalog();state.exerciseDraft=makeRoutineDraft({name:'Strength / synthetic review',items:[{exerciseId:cat.find(x=>x.id==='fedb:Barbell_Curl').id,sets:3,reps:10},{exerciseId:cat.find(x=>x.id==='fedb:Barbell_Bench_Press_-_Medium_Grip').id,sets:3,reps:10},{exerciseId:cat.find(x=>x.id==='movement:bad-form').id,sets:2,reps:null,duration:8}]});save();navigate('health','Exercise');rtGo('workout')}""")
 page.wait_for_selector('.ex-active-editor')
 assert page.locator('.ex-workout-card').count()==1
 print('initial',page.locator('.ex-active-editor h4').first.inner_text(),flush=True)
 page.screenshot(path=str(out/'progressive-initial.png'),full_page=True,animations='disabled')
 inp=page.locator('.ex-active-editor [data-exmetric=reps]').first
 inp.fill('10')
 page.locator('.ex-active-editor [data-exmetric=weight]').first.fill('30')
 page.locator('[data-excommit]').click()
 assert page.evaluate("state.health.filter(w=>w.format==='workout-v1').length")==1
 assert page.locator('.ex-recorded-count').inner_text()=='1'
 assert page.locator('#ex-set-count').inner_text()=='1'
 assert page.locator('.ex-workout-card').count()==1
 print('saved first',page.locator('.ex-active-editor h4').first.inner_text(),flush=True)
 page.screenshot(path=str(out/'progressive-recorded.png'),full_page=True,animations='disabled')
 page.locator('.ex-active-editor [data-exmetric=reps]').first.fill('8')
 page.locator('.ex-active-editor [data-exmetric=weight]').first.fill('45')
 page.locator('.ex-session-row').first.click()
 assert page.locator('.ex-active-editor [data-exmetric=reps]').first.input_value()=='10'
 page.locator('.ex-active-editor [data-exmetric=reps]').first.fill('12')
 page.locator('.ex-active-editor [data-exaddset]').click()
 page.locator('.ex-active-editor [data-exmetric=reps]').nth(1).fill('7')
 page.locator('.ex-active-editor [data-exmetric=weight]').nth(1).fill('35')
 assert page.evaluate("state.health[0].exercises[0].sets.length")==1
 # reload while editing, before committing
 page.reload()
 page.wait_for_function("typeof state!=='undefined'")
 if page.locator('#portal-enter').is_visible():page.locator('#portal-enter').click()
 page.evaluate("navigate('health','Exercise');rtGo('workout')")
 assert page.locator('.ex-workout-card').count()==1
 assert page.locator('.ex-active-editor [data-exmetric=reps]').first.input_value()=='12'
 assert page.locator('.ex-active-editor [data-exmetric=reps]').nth(1).input_value()=='7'
 assert page.evaluate("state.health[0].exercises[0].sets[0].reps")==10
 # simulate quota error on commit only; then restore and retry
 page.evaluate("()=>{window._realSetItem=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException('Synthetic quota','QuotaExceededError')}}")
 page.locator('[data-excommit]').click()
 assert page.evaluate("state.health[0].exercises[0].sets[0].reps")==10
 assert 'storage unavailable' in page.locator('#ex-draft-status').inner_text().lower()
 assert page.locator('#ex-storage-warning').is_visible()
 assert page.locator('#ex-storage-warning [data-action=backup]').is_visible()
 page.evaluate("()=>{Storage.prototype.setItem=window._realSetItem}")
 page.locator('[data-excommit]').click()
 assert page.evaluate("state.health.length===1 && state.health[0].exercises[0].sets.length===2")
 assert page.locator('.ex-active-editor [data-exmetric=reps]').first.input_value()=='8'
 page.locator('[data-excommit]').click()
 assert page.locator('.ex-recorded-count').inner_text()=='2'
 assert page.locator('.ex-active-editor [data-exmetric=duration]').first.count()==1
 page.locator('.ex-active-editor [data-exmetric=duration]').first.fill('8')
 page.locator('[data-excommit]').click()
 assert page.locator('.ex-workout-card').count()==0
 assert page.locator('.ex-recorded-count').inner_text()=='3'
 assert page.locator('#ex-set-count').inner_text()=='4'
 assert page.evaluate("state.health.length===1 && state.health[0].minutes===8")
 page.screenshot(path=str(out/'progressive-complete.png'),full_page=True,animations='disabled')
 # review compact state and reopened editor at every width/theme
 for theme in ['classic','ice','amber','emerald','violet','crimson']:
  page.evaluate("(t)=>saveAppearance(t)",theme)
  for width in [320,393,412,1440]:
   page.set_viewport_size({'width':width,'height':915})
   page.locator('.ex-session-row').first.click()
   assert page.locator('.ex-workout-card').count()==1
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(theme,width)
   if width in [320,412]:page.screenshot(path=str(out/f'progressive-{theme}-{width}.png'),full_page=True,animations='disabled')
   page.locator('[data-excommit]').click()
   assert page.locator('.ex-workout-card').count()==0
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(theme,width)
 page.set_viewport_size({'width':412,'height':915})
 page.evaluate("saveAppearance('classic')")
 page.locator('[data-exfinish]').click()
 assert page.evaluate("!state.exerciseDraft && state.health.length===1 && state.health[0].exercises.length===3")
 assert page.locator('.ex-history-entry').count()==1
 page.screenshot(path=str(out/'progressive-history.png'),full_page=True,animations='disabled')
 assert not errors,errors
 print('PASS progressive browser recovery, quota failure, retry, history, 6 themes x 4 widths, no errors',flush=True)
 browser.close()

