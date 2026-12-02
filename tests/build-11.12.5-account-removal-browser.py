from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse,unquote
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
 page.wait_for_function("typeof accountRows==='function'")
 page.locator('#portal-enter').click()
 assert page.evaluate("!state.accounts.some(a=>a.name.toLowerCase()==='chime')")
 page.evaluate("""()=>{addNamed(state,'accounts','Chime');let a=state.accounts.at(-1),b=state.accounts[0];entry(state,{type:'income',amount:10000,account:a.id,source:state.sources[0].id,alloc:{}});entry(state,{type:'accountMove',amount:10000,from:a.id,to:b.id});validate(state);save();goto('financial','Accounts')}""")
 id=page.evaluate("state.accounts.at(-1).id")
 old=page.evaluate("JSON.stringify(state.ledger)")
 balances=page.evaluate("JSON.stringify(totals())")
 btn=page.locator('[data-archivenamed=accounts][data-id="'+id+'"]')
 assert btn.inner_text()=='Remove'
 btn.click()
 assert page.evaluate("state.accounts.at(-1).archived===true")
 assert not btn.is_visible()
 assert page.locator('.account-archive').count()==1
 assert page.evaluate("JSON.stringify(state.ledger)")==old
 assert page.evaluate("JSON.stringify(totals())")==balances
 page.evaluate("goto('home','')")
 assert page.locator('#hp-account option[value="'+id+'"]').count()==0
 page.reload();page.wait_for_function("typeof accountRows==='function'&&storageOK")
 if page.locator('#portal-enter').is_visible():page.locator('#portal-enter').click()
 page.evaluate("goto('financial','Accounts')")
 assert not btn.is_visible()
 page.locator('.account-archive summary').click()
 assert btn.is_visible() and btn.inner_text()=='Restore'
 btn.click()
 assert page.evaluate("!state.accounts.at(-1).archived")
 assert page.evaluate("JSON.stringify(state.ledger)")==old
 page.evaluate("""()=>{entry(state,{type:'accountMove',amount:1000,from:state.accounts[0].id,to:state.accounts.at(-1).id});validate(state);save();render()}""")
 btn.click()
 assert page.evaluate("!state.accounts.at(-1).archived")
 assert page.evaluate("totals().a[state.accounts.at(-1).id]===1000")
 assert not errors,errors
 print('PASS remove, hide from account selector, preserve transactions/balances, reload, restore, block removal with funds',flush=True)
 b.close()
