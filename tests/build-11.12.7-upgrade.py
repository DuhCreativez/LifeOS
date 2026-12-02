from playwright.sync_api import sync_playwright
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from urllib.parse import urlparse
import subprocess,json,time
root=Path.cwd()
old={p:subprocess.check_output(['git','show','43183df5665962ee122530402aac1ace0d9e9450:'+p]) for p in ['index.html','sw.js']}
version=['old']
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def do_GET(self):
  path=urlparse(self.path).path.lstrip('/') or 'index.html'
  if version[0]=='old' and path in old:
   v=old[path];self.send_response(200);self.send_header('Content-Type','text/html' if path.endswith('html') else 'application/javascript');self.send_header('Cache-Control','no-store');self.send_header('Content-Length',str(len(v)));self.end_headers();self.wfile.write(v);return
  super().do_GET()
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(channel='chrome',headless=True)
  context=browser.new_context(viewport={'width':393,'height':852})
  page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(url);page.wait_for_function("typeof storageReadBlocked!=='undefined'")
  page.evaluate("navigator.serviceWorker.ready")
  page.wait_for_function("!!navigator.serviceWorker.controller")
  assert '11.12.6' in page.title()
  raw=page.evaluate("""()=>{const s=upgrade(fresh());const account=s.accounts[0].id,source=s.sources[0].id,budget=s.budgets[0].id;entry(s,{type:'income',amount:20000,account,source,incomeClass:'selfEmployment',date:day(),alloc:{[budget]:5000}});s.notes.push({id:'test-note',title:'Private synthetic note',text:'Synthetic',date:day(),context:'General',project:'',remind:'',archived:false,dismissed:false});s.exerciseResponses=[{id:'test-response',exerciseId:'custom:test',name:'Synthetic exercise',date:day(),updated:new Date().toISOString(),phase:'after',response:'comfortable',pain:null,effort:null,minutes:null,note:'Synthetic',workoutId:'',instanceId:'',sessionDate:null,region:''}];s.health.push({id:'test-diary',kind:'Diary',date:day(),note:'Synthetic diary',rating:4});validate(s);const raw=JSON.stringify(s);localStorage.setItem(KEY,raw);return raw}""")
  page.reload();page.wait_for_function("typeof storageReadBlocked!=='undefined' && storageOK && state.ledger.length===1")
  assert page.evaluate("localStorage.getItem(KEY)")==raw
  version[0]='new'
  page.evaluate("(async()=>{let r=await navigator.serviceWorker.ready;await r.update()})()")
  for attempt in range(120):
   status=page.evaluate("""async()=>{const r=await navigator.serviceWorker.getRegistration();return {waiting:!!r.waiting,installing:r.installing?.state,active:r.active?.state,caches:await caches.keys()}}""")
   if status['waiting']:break
   time.sleep(.25)
  else:raise AssertionError(status)
  page.evaluate("(async()=>{const r=await navigator.serviceWorker.getRegistration();r.waiting.postMessage({type:'SKIP_WAITING'})})()")
  for attempt in range(120):
   keys=page.evaluate("caches.keys()")
   if any(k.endswith(':11.12.7') for k in keys) and not any(k.endswith(':11.12.6') for k in keys):break
   time.sleep(.25)
  else:raise AssertionError(keys)
  page.reload();page.wait_for_function("typeof openingRemovalPreview==='function' && storageOK && state.ledger.length===1")
  assert page.evaluate("localStorage.getItem(KEY)")==raw
  assert page.evaluate("totals().cash===20000 && state.notes.length===1 && state.health.length===1 && state.exerciseResponses.length===1")
  context.set_offline(True);page.reload()
  page.wait_for_function("typeof openingRemovalPreview==='function' && storageOK && state.ledger.length===1")
  assert page.evaluate("localStorage.getItem(KEY)")==raw
  assert page.evaluate("totals().cash===20000 && state.exerciseResponses.length===1")
  assert not errors,errors
  print('PASS populated 11.12.6 -> 11.12.7 actual service-worker upgrade, unchanged saved bytes, offline reload, no JS errors',flush=True)
  browser.close()
finally:server.shutdown()
