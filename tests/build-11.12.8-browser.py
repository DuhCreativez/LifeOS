from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse,unquote
root=Path.cwd()
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True)
 c=b.new_context(viewport={'width':393,'height':852},service_workers='block')
 page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('dialog',lambda d:d.accept())
 def route(r):
  u=urlparse(r.request.url);f=root/(unquote(u.path).lstrip('/') or 'index.html')
  if u.hostname=='lifeos-test.local' and f.is_file():r.fulfill(path=str(f))
  else:r.abort()
 page.route('**/*',route);page.goto('https://lifeos-test.local/')
 page.locator('#portal-enter').click()
 page.evaluate("""(()=>{let e=exerciseCatalog().find(x=>x.category==='strength'),x=addExerciseToDraft(state,e);x.sets[0].reps=10;x.sets[0].weight=20;finishWorkout(state);state.health.at(-1).date='2026-12-01';addExerciseToDraft(state,e);goto('health','Exercise');rtGo('workout')})()""")
 assert page.locator('.ex-previous').inner_text().find('10 reps')>=0
 assert page.locator('.ex-set-hint').inner_text().find('10 reps')>=0
 s=page.locator('summary.ex-measure-toggle').first
 assert s.inner_text().strip()==''
 s.locator('.ex-measure-bar').click()
 assert s.evaluate('e=>e.parentElement.open')
 s.locator('.ex-measure-ruler').click()
 assert not s.evaluate('e=>e.parentElement.open')
 assert s.evaluate('e=>e.getBoundingClientRect().height>=44')
 for w in [320,393,412,1440]:
  page.set_viewport_size({'width':w,'height':852})
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),w
 page.evaluate("""awarenessSave(state,{get:k=>({symptoms:'none',concern:'no'}[k]??'')});rtGo('generator')""")
 page.locator('[data-genfield=minutes]').fill('95')
 page.locator('[data-rtgenerate]').click()
 assert page.locator('.ex-review-row').count()>0
 assert page.evaluate('adaptiveDraft.budget===95')
 page.locator('.ex-review-name').first.click()
 page.locator('[data-pgback]').first.click()
 assert page.locator('.ex-review-row').count()>0
 for w in [320,393,412,1440]:
  page.set_viewport_size({'width':w,'height':852})
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),w
 page.evaluate("goto('financial','Overview')")
 page.locator('[data-cashreserve]').first.click()
 assert page.evaluate("document.querySelector('form select')!==null")
 assert not errors,errors
 print('PASS compact bar left/right, accessible height, history, 95-minute review, reference return, four widths, Cash transfer access, no JS exceptions',flush=True)
 b.close()
