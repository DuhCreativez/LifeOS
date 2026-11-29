from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlsplit
import mimetypes,sys
sys.stdout.reconfigure(encoding="utf-8")
root=Path.cwd();(root/"visual-audit").mkdir(exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",headless=True)
    c=b.new_context(viewport={"width":412,"height":915},service_workers="block",reduced_motion="reduce")
    def route(r):
        f=root/(urlsplit(r.request.url).path.lstrip("/") or "index.html")
        if urlsplit(r.request.url).hostname=="lifeos-test.invalid" and f.is_file():r.fulfill(path=str(f),content_type=mimetypes.guess_type(str(f))[0] or "application/octet-stream")
        else:r.abort()
    c.route("**/*",route);page=c.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto("https://lifeos-test.invalid/");page.locator("#portal-enter").click(timeout=10000)
    def nav(k,t=None):page.evaluate("(a)=>goto(a[0],a[1])",[k,t])
    def st(loc):return loc.evaluate("e=>{let s=getComputedStyle(e);return {size:parseFloat(s.fontSize),color:s.color,border:s.borderTopWidth,bottom:s.borderBottomWidth,height:e.getBoundingClientRect().height}}")
    def primary(loc):s=st(loc);assert s["size"]>=28 and s["border"]=="0px" and s["height"]>=54,s
    def overflow():assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    for theme in ["classic","ice","amber","emerald","violet","crimson"]:
        page.evaluate("(x)=>saveAppearance(x)",theme);nav("financial","Income")
        f=page.locator('form[data-form=income]');a=f.locator('[name=amount]');primary(a);assert st(a)["color"]=="rgb(224, 75, 255)",st(a)
        assert st(f.locator('[name=source]'))["size"]<st(a)["size"]
        assert f.locator(".input-group").count()==3
        assert f.locator(".input-optional").evaluate("e=>!e.open")
        f.locator(".input-optional summary").click();f.locator('[name=miles]').fill("12.5");f.locator('[name=note]').fill("Synthetic entry")
        f.locator(".input-optional summary").click();assert f.evaluate("e=>new FormData(e).get('miles')")=="12.5"
        a.fill("50");f.locator('[data-action=recommend]').click();assert f.locator('.alloc-details').evaluate('e=>e.open');overflow()
        nav("financial","Expenses");a=page.locator('form[data-form=expense] [name=amount]');primary(a);assert st(a)["color"]=="rgb(255, 77, 133)"
        nav("financial","Budgets");primary(page.locator('form[data-form=addBudget] [name=target]'));overflow()
        nav("goals","Notes");assert page.locator('form[data-form=note] .input-group').count()==1
        nav("home");page.locator("#appearance-open").click();page.locator('[data-settings-section=targets]>summary').click();primary(page.locator('form[data-form=appSettings] [name=daily]'));page.locator("#pwa-close").click()
    page.evaluate("saveAppearance('classic')")
    for w in [320,393,412,1440]:
        page.set_viewport_size({"width":w,"height":915});nav("financial","Income");f=page.locator('form[data-form=income]');f.locator('[name=amount]').fill("150");overflow();page.screenshot(path=str(root/"visual-audit"/f"income-final-{w}.png"))
    nav("financial","Income");f=page.locator('form[data-form=income]');f.locator('[name=amount]').fill("150");f.locator(".input-optional summary").click();f.locator('[name=miles]').fill("12.5");f.locator('[name=note]').fill("Synthetic test");f.locator(".input-optional summary").click();f.locator('button[type=submit]').click();assert page.evaluate("state.ledger.some(x=>x.type==='income'&&x.amount===15000)")
    nav("health","Exercise");page.locator("[data-rtbrowse]").first.click();page.locator(".ex-library-item [data-exadd]").first.click()
    nav("health","Exercise")
    if page.locator('[data-rtcontinue]').count():page.locator('[data-rtcontinue]').first.click()
    m=page.locator('.ex-set>.ex-measures input').first;primary(m);m.fill("10");page.screenshot(path=str(root/"visual-audit"/"workout-entry-final.png"));overflow()
    print("PASS six themes, primary amount typography, optional fields retained in FormData, recommendation, income save, budget, goals, settings, exercise measurement, four widths; errors",errors,flush=True);assert not errors
    b.close()

