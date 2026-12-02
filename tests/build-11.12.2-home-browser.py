from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse,unquote
root=Path.cwd();out=root/'home-review';out.mkdir(exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True)
 c=b.new_context(viewport={'width':393,'height':852},service_workers='block')
 page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  u=urlparse(r.request.url);f=root/(unquote(u.path).lstrip('/') or 'index.html')
  if u.hostname=='lifeos-test.local' and f.is_file():r.fulfill(path=str(f))
  else:r.abort()
 page.route('**/*',route);page.goto('https://lifeos-test.local/')
 page.wait_for_function("typeof hpData==='function' && typeof storageReadBlocked!=='undefined'")
 page.locator('#portal-enter').click()
 assert page.locator('#home-progress').is_visible()
 assert page.evaluate("hpData(state,'financial').pct===null || Number.isFinite(hpData(state,'financial').pct)")
 page.evaluate("""()=>{state.settings.weekly=75000;state.settings.monthly=300000;state.settings.daily=15000;let w=hpWindow('week');let account=state.accounts[0].id,source=state.sources[0].id;entry(state,{type:'income',amount:30000,account,source,date:day(),incomeClass:'selfEmployment',alloc:{}});entry(state,{type:'income',amount:12000,account,source,date:w.previous,incomeClass:'selfEmployment',alloc:{}});state.health.push({id:'synthetic-work',kind:'Exercise',date:day(),name:'Legacy test',minutes:30,note:''});state.projects.push({id:'synthetic-project',name:'Synthetic project',status:'Completed',last:'',next:'',budget:''},{id:'synthetic-active',name:'Synthetic active',status:'Active',last:'',next:'',budget:''});state.notes.push({id:'synthetic-note',title:'Synthetic note',text:'Test',context:'Projects',date:day(),project:'synthetic-active',remind:'',archived:false,dismissed:false});validate(state);save();render()}""")
 raw=page.evaluate("localStorage.getItem(KEY)")
 assert page.evaluate("hpData(state,'financial','week').center==='40%'")
 assert page.evaluate("hpData(state,'financial','week').stats[1][1]==='+$180.00'")
 assert page.evaluate("hpData(state,'health','week').stats[0][1]==='1'&&hpData(state,'health','week').stats[1][1]==='+10'")
 assert page.evaluate("hpData(state,'goals','week').center==='1/2'&&hpData(state,'goals','week').stats[1][1]==='1'")
 assert page.evaluate("hpWindow('week','2026-12-02').from==='2026-11-30'&&hpWindow('week','2026-12-02').prevTo==='2026-11-25'")
 assert page.evaluate("hpWindow('month','2026-03-31').prevTo==='2026-02-28'")
 count=0
 for theme in ['classic','ice','amber','emerald','violet','crimson']:
  page.evaluate("(t)=>saveAppearance(t)",theme)
  for width in [320,393,412,1440]:
   page.set_viewport_size({'width':width,'height':852})
   for module in ['financial','health','goals']:
    page.locator('[data-hpmodule='+module+']').click()
    assert page.locator('#home-progress').get_attribute('data-progress-module')==module
    for period in ['week','month']:
     page.locator('[data-hpperiod='+period+']').click()
     assert page.locator('[data-hpperiod='+period+']').get_attribute('aria-pressed')=='true'
     assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(theme,width,module,period)
     assert page.evaluate("""()=>{let a=document.querySelector('.hp-ring-wrap').getBoundingClientRect(),b=document.querySelector('.hp-stats').getBoundingClientRect();return a.right<=b.left+1 && Math.abs(a.top-b.top)<a.height && [...document.querySelectorAll('.hp-stat')].every(r=>r.scrollWidth<=r.clientWidth+1)}"""),(theme,width,module,period,'internal layout')
     if theme=='classic' and width in [320,393] and period=='week':
      page.locator('#home-progress').screenshot(path=str(out/f'{module}-{width}.png'),animations='disabled')
     count+=1
  print('PASS theme '+theme,flush=True)
 assert page.evaluate("localStorage.getItem(KEY)")==raw
 page.emulate_media(reduced_motion='reduce')
 page.locator('[data-hpmodule=health]').click()
 assert page.locator('.hp-fill').evaluate("(e)=>getComputedStyle(e).animationName")=='none'
 page.reload();page.wait_for_function("typeof hpData==='function' && storageOK")
 assert page.evaluate("localStorage.getItem(KEY)")==raw
 assert not errors,errors
 print('PASS '+str(count)+' module/period/theme/width combinations; calendar comparisons, real metrics, reduced motion, no data changes, no JS errors',flush=True)
 b.close()
