from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse,unquote
import json
root=Path.cwd()
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True)
 c=b.new_context(viewport={'width':393,'height':852},service_workers='block')
 page=c.new_page(); errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
 answers=[True,False,True,True,True,True]
 def dialog(d):
  if answers.pop(0) if answers else True: d.accept()
  else: d.dismiss()
 page.on('dialog',dialog)
 def route(r):
  u=urlparse(r.request.url); f=root/(unquote(u.path).lstrip('/') or 'index.html')
  if u.hostname=='lifeos-test.local' and f.is_file():r.fulfill(path=str(f))
  else:r.abort()
 page.route('**/*',route);page.goto('https://lifeos-test.local/')
 page.wait_for_function("typeof openingRemovalPreview==='function'")
 page.locator('#portal-enter').click()
 page.evaluate("goto('health','Exercise');rtGo('aiCheckin')")
 page.evaluate("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>window.testClipboard=t}})")
 page.locator('[data-aiaction=copycheckin]').click()
 assert page.evaluate("window.testClipboard.includes('fenced')")
 page.locator('[data-aiaction=pastecheckin]').click()
 date=page.evaluate('day()')
 raw=json.dumps({'format':'lifeos-health-import-v1','records':[{'kind':'checkin','date':date,'symptoms':'none','concern':'no','regions':[]}]})
 page.locator('#ai-raw').fill(raw)
 page.locator('form[data-form=aiImport] [type=submit]').click()
 assert page.locator('[data-airow]').count()==1
 assert page.evaluate('bodyCheckins(state).length===0')
 page.locator('[data-aiaction=approve]').click()
 assert page.evaluate('bodyCheckins(state).length===0')
 page.locator('[data-aiaction=approve]').click()
 assert page.evaluate('bodyCheckins(state).length===1&&awarenessGate(state).allowed')
 page.screenshot(path='checkin-review.png',full_page=True)
 page.evaluate("addNamed(state,'accounts','Synthetic account');let a=state.accounts.at(-1),b=state.budgets[0];entry(state,{type:'opening',account:a.id,amount:10000,alloc:{[b.id]:7000}});validate(state);save();goto('financial','Accounts')")
 aid=page.evaluate('state.accounts.at(-1).id')
 page.locator('[data-reviewopening="'+aid+'"]').click()
 assert page.locator('[data-removeopening]').count()==1
 page.locator('[data-removeopening]').click()
 assert page.evaluate('totals().cash===0&&totals().free===0')
 page.evaluate("goto('financial','Overview')")
 page.locator('#forecast-picker summary').click()
 page.locator('#forecast-all').uncheck()
 if page.locator('[data-forecast-id]').count():page.locator('[data-forecast-id]').first.check()
 page.locator('[data-action=applyForecast]').click()
 page.screenshot(path='forecast-review.png',full_page=True)
 for w in [320,393,412,1440]:
  page.set_viewport_size({'width':w,'height':852})
  for dest in ["goto('financial','Overview')","goto('financial','Accounts')","goto('health','Exercise');rtGo('aiCheckin')","goto('home')"]:
   page.evaluate(dest)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,dest)
 assert not errors,errors
 print('PASS current AI check-in confirmation cancel/accept, opening removal, forecast selection, 4 widths, no JS errors',flush=True)
 b.close()
