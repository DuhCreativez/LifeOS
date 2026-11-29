from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlsplit
import mimetypes,sys,json
sys.stdout.reconfigure(encoding="utf-8")
root=Path.cwd()
(root/"visual-audit").mkdir(exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",headless=True)
    c=b.new_context(viewport={"width":412,"height":915},service_workers="block",reduced_motion="reduce")
    def route(r):
        f=root/(urlsplit(r.request.url).path.lstrip("/") or "index.html")
        if urlsplit(r.request.url).hostname=="lifeos-test.invalid" and f.is_file():r.fulfill(path=str(f),content_type=mimetypes.guess_type(str(f))[0] or "application/octet-stream")
        else:r.abort()
    c.route("**/*",route);page=c.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto("https://lifeos-test.invalid/");page.locator("#portal-enter").click(timeout=10000)
    page.evaluate("""()=>{let a=state.accounts[0],d=day(),cat=state.categories.find(x=>x.name==='Groceries');entry(state,{type:'income',amount:15000,account:a.id,source:state.sources[0].id,date:d});entry(state,{type:'expense',amount:2500,account:a.id,budget:'free',category:cat.id,date:d});render()}""")
    def nav(k,t=None):page.evaluate("(a)=>goto(a[0],a[1])",[k,t])
    for w in [320,350,360,375,393,400,401,412,430,431,480,768,1440]:
        page.set_viewport_size({"width":w,"height":900});nav("home")
        page.evaluate("""()=>{document.getElementById('clock').textContent='11:59 PM';document.getElementById('date').textContent='WED, SEP 30'}""")
        m=page.evaluate("""()=>{const r=s=>document.querySelector(s).getBoundingClientRect(),b=r('.top .brand'),g=r('.topright'),s=r('#appearance-open'),c=r('#clock'),d=r('#date');return {brandGap:Math.round(g.left-b.right),settingsGap:Math.round(c.left-s.right),edge:Math.round(innerWidth-Math.max(c.right,d.right)),dateGap:Math.round(d.top-c.bottom),clockFits:c.height<=20&&Math.ceil(c.width)>=document.querySelector('#clock').scrollWidth,overflow:document.documentElement.scrollWidth-innerWidth,brandWidth:Math.round(b.width)}}""")
        print(w,m,flush=True)
        assert m["brandGap"]>=9 and m["settingsGap"]>=7 and m["edge"]>=17 and m["dateGap"]>=3 and m["clockFits"] and m["overflow"]==0,m
        if w in [320,393,412,480]:page.locator(".top").screenshot(path=str(root/"visual-audit"/f"header-{w}.png"))
        nav("financial","Budgets")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        a=page.locator(".budget-action").first
        assert a.evaluate("e=>e.getBoundingClientRect().height")>=44
        page.evaluate("window.scrollTo(0,document.documentElement.scrollHeight)")
        assert page.locator("#detail .bottomline").evaluate("e=>e.getBoundingClientRect().bottom")<page.locator(".dock-inner").evaluate("e=>e.getBoundingClientRect().top")
    page.set_viewport_size({"width":320,"height":800});nav("financial","Income")
    f=page.locator('form[data-form=income]');f.locator('[name=amount]').fill("50");f.locator('[data-action=recommend]').click();assert f.locator('.alloc-details').evaluate('e=>e.open')
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    f.locator('.alloc-details').scroll_into_view_if_needed();page.screenshot(path=str(root/"visual-audit"/"narrow-alloc.png"))
    nav("financial","Budgets");page.locator(".budget-action[data-editbudget]").first.click();assert page.locator("#budget-editor").evaluate("e=>e.open");page.locator("#budget-editor-close").click()
    nav("health","Exercise");page.locator(".ex-advanced-menu>summary").click();page.locator(".ex-advanced-menu [data-exview=generator]").click();assert "Generate" in page.locator("#detail").inner_text()
    nav("health","Exercise");page.locator("[data-rtbrowse]").first.click();page.locator(".ex-library-item [data-pgopen]").first.click();page.locator(".ex-anatomy>summary").click();assert page.locator(".ex-anatomy").evaluate("e=>e.open")
    page.locator("#appearance-open").click();dialog=page.locator("#pwa-dialog");assert dialog.evaluate("e=>e.open")
    data=dialog.locator('[data-settings-section=data]>summary');data.click();dialog.evaluate("e=>e.scrollTop=e.scrollHeight");assert dialog.locator('[data-settings-section=data]').evaluate("e=>e.open")
    page.locator("#pwa-close").click()
    print("PASS header clearance at 13 widths, dock end clearance, narrow allocation, budget editor, advanced navigation, anatomy disclosure, Settings; errors",errors,flush=True);assert not errors
    b.close()


