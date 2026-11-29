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
    page.evaluate("""()=>{let a=state.accounts[0],d=day(),cat=state.categories.find(x=>x.name==='Groceries'),g=state.budgets.find(x=>x.name==='Groceries');g.cadence='daily';g.target=6000;entry(state,{type:'income',amount:15000,account:a.id,source:state.sources[0].id,date:d});entry(state,{type:'expense',amount:2500,account:a.id,budget:'free',category:cat.id,date:d});render()}""")
    def nav(k,t=None):page.evaluate("(a)=>goto(a[0],a[1])",[k,t])
    def style(loc,p=None):return loc.evaluate("(e,p)=>{let s=getComputedStyle(e,p);return {bg:s.backgroundImage,border:s.borderTopWidth,color:s.color,pad:s.paddingTop,content:s.content}}",p)
    def divider(loc,p="::before"):
        d=style(loc,p);assert "linear-gradient" in d["bg"] and d["content"]!='none',d
    def clean(loc):
        s=style(loc);assert s["bg"]=="none" and s["border"]=="0px",s;divider(loc)
    def radial(loc):assert "radial-gradient" in style(loc)["bg"],style(loc)
    def nooverflow():assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    for theme in ["classic","ice","amber","emerald","violet","crimson"]:
        page.evaluate("(x)=>saveAppearance(x)",theme);nav("financial","Budgets")
        outer=page.locator("#detail .native-section").first;clean(outer)
        assert outer.locator(".native-group").count()==2
        for g in outer.locator(".native-group").all():divider(g)
        radial(outer.locator(".budget-card").first)
        create=page.locator("#detail .native-section").filter(has=page.locator('form[data-form=addBudget]'));clean(create)
        s=outer.locator(".budget-spending-summary summary");s.click();assert s.evaluate("e=>e.parentElement.open");s.click()
        assert page.locator("#detail [data-money=available]").first.evaluate("e=>getComputedStyle(e).color")=="rgb(57, 255, 136)"
        nooverflow()
        nav("health","Exercise");radial(page.locator(".pg-level"));divider(page.locator(".ex-page"));nav("goals","Projects");radial(page.locator("#detail .project-signal"));clean(page.locator(".native-section").first)
        nav("home");radial(page.locator("#spendable"));divider(page.locator("#home .section-head").first)
        page.locator("#appearance-open").click();divider(page.locator(".settings-section").first);radial(page.locator(".appearance-option").first);page.locator("#pwa-close").click()
    page.evaluate("saveAppearance('classic')")
    for w in [320,393,412,1440]:
        page.set_viewport_size({"width":w,"height":915});nav("financial","Budgets");nooverflow()
        page.locator(".native-section").first.scroll_into_view_if_needed();page.screenshot(path=str(root/"visual-audit"/f"budget-final-{w}.png"))
        create=page.locator('form[data-form=addBudget]');create.scroll_into_view_if_needed();page.screenshot(path=str(root/"visual-audit"/f"create-final-{w}.png"))
    page.set_viewport_size({"width":320,"height":800});nav("financial","Budgets");page.locator(".budget-action[data-editbudget]").first.click();assert page.locator("#budget-editor").evaluate("e=>e.open");page.locator("#budget-editor-close").click()
    nav("financial","Income");f=page.locator('form[data-form=income]');f.locator('[name=amount]').fill("50");f.locator('[data-action=recommend]').click();assert f.locator('.alloc-details').evaluate('e=>e.open');nooverflow()
    nav("health","Exercise");page.locator("[data-rtbrowse]").first.click();radial(page.locator(".ex-library-item").first);page.locator(".ex-library-item [data-pgopen]").first.click();page.locator(".ex-anatomy>summary").click();assert page.locator(".ex-anatomy").evaluate("e=>e.open")
    print("PASS six themes, native sections, section dividers, radial surfaces, semantic colors, four viewport widths, budget edit, allocation, anatomy disclosure; errors",errors,flush=True);assert not errors
    b.close()


