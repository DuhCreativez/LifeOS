from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse,unquote
root=Path.cwd();out=root/'chamfer-review';out.mkdir(exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True)
 c=b.new_context(viewport={'width':393,'height':852},service_workers='block')
 page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
 def route(r):
  u=urlparse(r.request.url);f=root/(unquote(u.path).lstrip('/') or 'index.html')
  if u.hostname=='lifeos-test.local' and f.is_file():r.fulfill(path=str(f))
  else:r.abort()
 page.route('**/*',route);page.goto('https://lifeos-test.local/')
 page.wait_for_function("typeof ensureCashReserve==='function'")
 page.locator('#portal-enter').click()
 page.evaluate("""()=>{entry(state,{type:'income',amount:8123,account:state.accounts[0].id,source:state.sources[0].id,incomeClass:'selfEmployment',alloc:{}});validate(state);save();openSpecial('allocate')}""")
 page.locator('.native-section').screenshot(path=str(out/'financial-allocation.png'),animations='disabled')
 print('CSS',page.locator('.native-section>h3').evaluate("(e)=>({outer:getComputedStyle(e,'::before').clipPath,inner:getComputedStyle(e,'::after').clipPath,outerBg:getComputedStyle(e,'::before').backgroundImage,innerBg:getComputedStyle(e,'::after').backgroundImage})"),flush=True)
 assert page.evaluate("!cashReserve()")
 page.locator('[data-cashreserve]').click()
 assert page.evaluate("cashReserve() && totals().free===8123 && totals().cash===8123")
 f=page.locator('form[data-form=moveBudget]')
 assert f.locator('[name=from]').input_value()=='free'
 assert f.locator('[name=to]').input_value()==page.evaluate("cashReserve().id")
 f.locator('[name=amount]').fill('25');f.locator('[type=submit]').click()
 assert page.evaluate("totals().free===5623&&totals().b[cashReserve().id]===2500&&totals().cash===8123&&totals().inc===8123&&totals().exp===0")
 raw=page.evaluate("localStorage.getItem(KEY)");page.reload();page.wait_for_function("typeof ensureCashReserve==='function' && storageOK")
 assert page.evaluate("localStorage.getItem(KEY)")==raw
 assert page.evaluate("totals().b[cashReserve().id]===2500")
 if page.locator('#portal-enter').is_visible():page.locator('#portal-enter').click()
 page.evaluate("goto('financial','Budgets')")
 page.locator('.budget-card').filter(has=page.locator('h4',has_text='Cash')).last.screenshot(path=str(out/'cash-budget.png'),animations='disabled')
 page.evaluate("openSpecial('allocate')")
 page.locator('[data-cashreserve]').click()
 assert page.evaluate("state.budgets.filter(b=>b.name==='Cash').length===1")
 count=0
 for theme in ['classic','ice','amber','emerald','violet','crimson']:
  page.evaluate("(t)=>saveAppearance(t)",theme)
  for width in [320,393,412,1440]:
   page.set_viewport_size({'width':width,'height':852})
   page.evaluate("openSpecial('allocate')")
   assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(theme,width,'allocate')
   count+=1
   for pillar,tabs in [('financial',['Overview','Income','Expenses','Bills','Budgets','Accounts','Taxes','History']),('health',['Exercise','Diary']),('goals',['Projects','Money','Dreams','Notes'])]:
    for tab in tabs:
     page.evaluate("([p,t])=>goto(p,t)",[pillar,tab])
     assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(theme,width,pillar,tab)
     count+=1
   page.evaluate("goto('home','')")
   assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
   count+=1
   page.evaluate("goto('health','Exercise');rtGo('progress')")
   assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
   if theme=='classic' and width==393:page.locator('.ex-page').screenshot(path=str(out/'health-progress.png'),animations='disabled')
   count+=1
  print('PASS theme',theme,flush=True)
 assert not errors,errors
 print('PASS',count,'layouts; cash creation, transfer, reload, no duplicates and unchanged account totals',flush=True)
 b.close()
