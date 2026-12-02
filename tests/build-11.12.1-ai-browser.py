from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse,unquote
import json
root=Path.cwd()
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True)
 c=b.new_context(viewport={'width':393,'height':852},service_workers='block')
 page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
 def route(r):
  u=urlparse(r.request.url);f=root/(unquote(u.path).lstrip('/') or 'index.html')
  if u.hostname=='lifeos-test.local' and f.is_file():r.fulfill(path=str(f))
  else:r.abort()
 page.route('**/*',route);page.goto('https://lifeos-test.local/')
 page.wait_for_function("typeof aiParseObject==='function'")
 page.locator('#portal-enter').click()
 page.evaluate("goto('health','Exercise');rtGo('aiPrompt')")
 page.evaluate("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>window.testClipboard=t}})")
 page.locator('[data-aiaction=copyprompt]').click()
 assert page.evaluate("window.testClipboard.includes('Return exactly ONE valid raw JSON object')")
 page.locator('[data-aiaction=copyroutine]').click()
 assert page.evaluate("window.testClipboard.includes('lifeos-routine-v1')")
 page.locator('[data-aiaction=import]').click()
 page.locator('#ai-raw').fill('{bad')
 page.locator('form[data-form=aiImport] [type=submit]').click()
 assert page.locator('#ai-import-error').is_visible()
 assert 'JSON syntax error' in page.locator('#ai-import-error').inner_text()
 date=page.evaluate('day()')
 raw=json.dumps({'format':'lifeos-health-import-v1','records':[{'kind':'observation','date':date,'region':'general','note':'Synthetic '+str(i)} for i in range(17)]})
 page.locator('#ai-raw').fill('\ufeff'+chr(96)*3+'json\n'+raw+'\n'+chr(96)*3)
 page.locator('form[data-form=aiImport] [type=submit]').click()
 assert page.locator('[data-airow]').count()==17
 assert page.evaluate('bpData(state).observations.length===0')
 page.locator('[data-aiaction=approve]').click()
 assert page.evaluate('bpData(state).observations.length===17')
 page.evaluate("rtGo('aiImport')")
 page.locator('#ai-raw').fill(raw)
 page.locator('form[data-form=aiImport] [type=submit]').click()
 assert page.locator('.ai-status.duplicate').count()==17
 page.evaluate("rtGo('library')")
 page.locator('#ex-search').fill('Chest-Supported Dumbbell Row Test')
 page.locator('[data-excustomcreate]').click()
 f=page.locator('.ex-custom form')
 f.locator('summary',has_text='AI exercise details').click()
 f.locator('[data-customai=copy]').click()
 assert page.evaluate("window.testClipboard.includes('lifeos-exercise-metadata-v1')")
 meta={'format':'lifeos-exercise-metadata-v1','name':'Chest-Supported Dumbbell Row Test','category':'strength','equipment':'Dumbbells and bench','primary':['lats','middle back'],'secondary':['biceps']}
 f.locator('[data-custom-ai-raw]').fill(json.dumps(meta))
 f.locator('[data-customai=apply]').click()
 assert f.locator('[name=equipment]').input_value()=='Dumbbells and bench'
 assert f.locator('[name=primaryKnown][value=lats]').is_checked()
 assert page.evaluate('(state.customExercises||[]).length===0')
 f.locator('[type=submit]').click()
 assert page.evaluate("state.customExercises.length===1&&state.customExercises[0].primary.includes('lats')")
 page.reload();page.wait_for_function("typeof aiParseObject==='function' && storageOK")
 assert page.evaluate("state.customExercises.length===1&&bpData(state).observations.length===17")
 assert not errors,errors
 print('PASS health prompt copy, routine prompt copy, syntax error, 17-record review/approval, duplicates, custom metadata copy/apply/save/reload',flush=True)
 b.close()
