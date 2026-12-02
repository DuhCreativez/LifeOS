from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse,unquote
import json,sys
root=Path.cwd(); out=root/'visual-audit';out.mkdir(exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True)
 c=b.new_context(viewport={'width':393,'height':852},service_workers='block',accept_downloads=True)
 page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('dialog',lambda d:d.accept())
 def route(r):
  u=urlparse(r.request.url);f=root/(unquote(u.path).lstrip('/') or 'index.html')
  if u.hostname=='lifeos-test.local' and f.is_file():r.fulfill(path=str(f))
  else:r.abort()
 page.route('**/*',route);page.goto('https://lifeos-test.local/')
 page.wait_for_function("typeof incomeReceiptParts==='function' && typeof storageReadBlocked!=='undefined'")
 page.locator('#portal-enter').click()
 page.evaluate("goto('financial','Income')")
 form=page.locator('form[data-form=income]')
 form.locator('[name=amount]').fill('200')
 form.locator('[name=tipsIncluded]').fill('30')
 form.locator('[name=cashReceived]').fill('40')
 form.locator('[name=cashTips]').fill('10')
 form.locator('[name=cashAccount]').select_option(label='Cash')
 form.locator('[name=account]').select_option(index=0)
 form.locator('[data-action=recommend]').click()
 assert page.locator('#receipt-breakdown').is_visible()
 assert 'Tips $30.00' in page.locator('#receipt-breakdown').inner_text()
 assert page.locator('#recommend-info').is_visible()
 form.locator('[name^=al_]').first.fill('20')
 page.screenshot(path=str(out/'receipt-393.png'),full_page=True,animations='disabled')
 form.locator('[type=submit]').click()
 assert page.evaluate("state.ledger.length===2&&totals().cash===20000&&state.ledger.reduce((a,b)=>a+(b.tipAmount||0),0)===3000")
 assert page.evaluate("totals().a[state.accounts.find(a=>a.name==='Cash').id]===4000")
 page.evaluate("""()=>{state.exerciseResponses=[{id:'test-response',exerciseId:'custom:test',name:'Synthetic exercise',date:'2026-12-01',updated:'2026-12-01T15:00:00Z',phase:'after',response:'comfortable',pain:null,effort:null,minutes:null,note:'Synthetic',workoutId:'',instanceId:'',sessionDate:null,region:''}];state.notes.push({id:'test-note',title:'Review note',text:'Synthetic entry',date:'2026-12-01',context:'General',project:'',remind:'',archived:false,dismissed:false});validate(state);save()}""")
 raw=page.evaluate("localStorage.getItem(KEY)")
 page.reload();page.wait_for_function("typeof storageReadBlocked!=='undefined'")
 assert page.evaluate("storageOK&&!storageReadBlocked&&state.ledger.length===2&&state.exerciseResponses.length===1&&state.notes.length===1")
 assert page.evaluate("localStorage.getItem(KEY)")==raw
 if page.locator('#portal-enter').is_visible():page.locator('#portal-enter').click()
 page.evaluate("goto('financial','Taxes')")
 assert 'Tips recorded' in page.locator('#live-content').inner_text()
 page.evaluate("openSpecial('allocate')")
 assert not page.locator('#recommend-info').is_visible()
 page.screenshot(path=str(out/'allocate-393.png'),full_page=True,animations='disabled')
 def check(tag):
  dims=page.evaluate("""()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,overs:[...document.querySelectorAll('main, .native-section, .ex-page, .inline-section-action')].filter(e=>e.getClientRects().length&&e.getBoundingClientRect().right>innerWidth+1).map(e=>e.className)})""")
  if dims['scroll']>dims['width']+1 or dims['overs']:raise AssertionError((tag,dims))
 def heading_check():
  return page.evaluate("""()=>{let h=document.querySelector('.native-section>h3'),s=document.querySelector('.inline-section-action');let r=h.getBoundingClientRect(),t=getComputedStyle(h,'::before');let q=s.querySelector('h4'),a=s.querySelector('button');return {headingWidth:r.width,barWidth:t.width,barColor:t.backgroundColor,heading:q.getBoundingClientRect().toJSON(),button:a.getBoundingClientRect().toJSON(),row:s.getBoundingClientRect().toJSON()}}""")
 count=0
 for theme in ['classic','ice','amber','emerald','violet','crimson']:
  page.evaluate("(t)=>saveAppearance(t)",theme)
  for width in [320,393,412,1440]:
   page.set_viewport_size({'width':width,'height':852})
   page.evaluate("openSpecial('allocate')");check((theme,width,'allocate'));count+=1
   print('allocate',theme,width,heading_check(),flush=True) if theme=='classic' and width in [320,393] else None
   if width==393:page.screenshot(path=str(out/f'allocate-{theme}.png'),full_page=True,animations='disabled')
   for pillar,tabs in [('financial',['Overview','Income','Expenses','Bills','Budgets','Accounts','Taxes','History']),('health',['Exercise','Diary']),('goals',['Projects','Money','Dreams','Notes'])]:
    for tab in tabs:
     page.evaluate("([p,t])=>goto(p,t)",[pillar,tab]);check((theme,width,pillar,tab));count+=1
     if theme=='classic' and width==393:page.screenshot(path=str(out/f'{pillar}-{tab}.png'),full_page=True,animations='disabled')
   page.evaluate("goto('home','')");check((theme,width,'home'));count+=1
   if theme=='classic' and width==393:page.screenshot(path=str(out/'home.png'),full_page=True,animations='disabled')
   page.evaluate("openAppSettings('targets')");check((theme,width,'settings'));count+=1
   page.locator('#pwa-close').click()
   page.evaluate("goto('health','Exercise')")
   for view in ['library','progress','workout','body','history','routines','missions','generator']:
    page.evaluate("(v)=>rtGo(v)",view);check((theme,width,view));count+=1
    if theme=='classic' and width==393:page.screenshot(path=str(out/f'exercise-{view}.png'),full_page=True,animations='disabled')
  print('PASS theme',theme,flush=True)
 print('PASS',count,'screen checks; errors',errors,flush=True)
 assert not errors,errors
 b.close()
