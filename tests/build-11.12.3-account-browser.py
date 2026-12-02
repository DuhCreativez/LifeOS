from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse,unquote
root=Path.cwd();out=root/'account-review';out.mkdir(exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True)
 c=b.new_context(viewport={'width':393,'height':852},service_workers='block')
 page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  u=urlparse(r.request.url);f=root/(unquote(u.path).lstrip('/') or 'index.html')
  if u.hostname=='lifeos-test.local' and f.is_file():r.fulfill(path=str(f))
  else:r.abort()
 page.route('**/*',route);page.goto('https://lifeos-test.local/')
 page.wait_for_function("typeof hpChooseAccount==='function'")
 page.locator('#portal-enter').click()
 page.evaluate("""()=>{state.settings.weekly=75000;state.settings.monthly=300000;let [a,b,c]=state.accounts;let source=state.sources[0].id,w=hpWindow('week');entry(state,{type:'income',amount:30000,account:a.id,source,date:day(),alloc:{}});entry(state,{type:'income',amount:12000,account:b.id,source,date:day(),alloc:{}});entry(state,{type:'opening',amount:8000,account:b.id,source,date:w.previous,alloc:{}});entry(state,{type:'accountMove',amount:5000,from:a.id,to:b.id,date:day()});entry(state,{type:'expense',amount:1000,account:b.id,budget:'free',category:state.categories[0].id,date:day()});validate(state);save();render()}""")
 ids=page.evaluate('state.accounts.map(a=>a.id)')
 raw=page.evaluate('localStorage.getItem(KEY)')
 assert page.locator('#hp-account').input_value()==''
 assert page.evaluate("hpData(state,'financial','week').stats[0][1]==='$420.00'")
 page.locator('#hp-account').select_option(ids[1])
 assert page.locator('.hp-stat').nth(0).inner_text().endswith('$120.00')
 assert page.locator('.hp-stat').nth(2).inner_text().endswith('$240.00')
 assert page.evaluate("hpAccountBalance(state,state.accounts[1].id)===totals().a[state.accounts[1].id]")
 assert page.evaluate("hpData(state,'financial','week',day(),state.accounts[1].id).center==='16%'")
 assert page.locator('.hp-foot').count()==0
 page.locator('#home-progress').screenshot(path=str(out/'financial.png'),animations='disabled')
 count=0
 for theme in ['classic','ice','amber','emerald','violet','crimson']:
  page.evaluate("(t)=>saveAppearance(t)",theme)
  for width in [320,393,412,1440]:
   page.set_viewport_size({'width':width,'height':852})
   for module in ['financial','health','goals']:
    page.locator('[data-hpmodule='+module+']').click()
    assert page.locator('#hp-account-row').is_visible()==(module=='financial')
    for period in ['week','month']:
     page.locator('[data-hpperiod='+period+']').click()
     assert page.locator('.hp-foot').count()==0
     assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(theme,width,module,period)
     count+=1
  print('PASS theme '+theme,flush=True)
 page.locator('[data-hpmodule=financial]').click()
 assert page.locator('#hp-account').input_value()==ids[1]
 page.reload();page.wait_for_function("typeof hpChooseAccount==='function' && storageOK")
 if page.locator('#portal-enter').is_visible():page.locator('#portal-enter').click()
 assert page.locator('#hp-account').input_value()==ids[1]
 assert page.evaluate('localStorage.getItem(KEY)')==raw
 assert page.evaluate("hpAccount(state,'missing')")== ''
 assert page.evaluate("(()=>{let x=JSON.parse(JSON.stringify(state));x.accounts[1].archived=true;return hpAccount(x,x.accounts[1].id)===''})()")
 assert not errors,errors
 print('PASS '+str(count)+' layouts, actual account filtering, transfer-neutral income, balance, saved preference, no footer, no database changes',flush=True)
 b.close()
