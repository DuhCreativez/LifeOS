# Pending manual/browser acceptance; run from repository root with Python Playwright and Chrome.
from pathlib import Path
from urllib.parse import urlsplit
import mimetypes
from playwright.sync_api import sync_playwright
root=Path.cwd()
out=root/"visual-audit"
out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",headless=True)
    c=b.new_context(viewport={"width":412,"height":915},service_workers="block",reduced_motion="reduce")
    def route(r):
        f=root/(urlsplit(r.request.url).path.lstrip("/") or "index.html")
        if urlsplit(r.request.url).hostname=="lifeos-test.invalid" and f.is_file():
            r.fulfill(path=str(f),content_type=mimetypes.guess_type(str(f))[0] or "application/octet-stream")
        else:r.abort()
    c.route("**/*",route)
    page=c.new_page()
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto("https://lifeos-test.invalid/")
    page.locator("#portal-enter").click()
    def library():
        page.evaluate("goto('health','Exercise')")
        page.locator("[data-rtbrowse]").first.click()
    def nooverflow():
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    for theme in ["classic","ice","amber","emerald","violet","crimson"]:
        page.evaluate("(x)=>saveAppearance(x)",theme)
        library()
        page.locator('[data-expractice="Traditional movement"]').click()
        assert page.locator('[data-expractice="Traditional movement"]').get_attribute("aria-pressed")=="true"
        assert page.locator('[data-excleartag="practice"]').count()==1
        page.locator(".ex-filter-box>summary").click()
        group=page.locator(".ex-filter-group").filter(has_text="Practice & movement")
        if not group.evaluate("e=>e.open"):group.locator("summary").click()
        group.locator('[data-exfilter=discipline]').select_option("Tai Chi")
        assert page.locator('[data-excleartag=discipline]').count()==1
        page.locator('[data-excleartag=discipline]').click()
        page.locator('[data-exresetfilters]').click()
        for kind,selector in [("anatomy",".ex-anatomy"),("video",".ex-video-reference"),("reference",".ex-encyclopedia")]:
            page.locator(f'.ex-library-item [data-pgsection="{kind}"]').first.click()
            assert page.locator("#detail "+selector).evaluate("e=>e.open")
            page.locator("[data-pgback]").click()
        nooverflow()
        page.locator(".ex-library-item").first.screenshot(path=str(out/f"exercise-card-{theme}.png"))
    page.evaluate("saveAppearance('classic')")
    for w in [320,393,412,1440]:
        page.set_viewport_size({"width":w,"height":915})
        library()
        nooverflow()
        page.locator(".ex-filter-box>summary").click()
        page.locator(".ex-filter-group").first.locator("summary").click()
        nooverflow()
        page.screenshot(path=str(out/f"filters-{w}.png"))
        page.locator("[data-exresetfilters]").click()
        page.locator(".ex-library-item").first.screenshot(path=str(out/f"card-{w}.png"))
    page.set_viewport_size({"width":412,"height":915})
    library()
    page.locator(".ex-library-item [data-exadd]").first.click()
    page.evaluate("rtGo('workout')")
    field=page.locator(".ex-set>.ex-measures input").first
    field.fill("6")
    page.locator(".ex-workout-card [data-pgsection=anatomy]").first.click()
    assert page.locator("#detail .ex-anatomy").evaluate("e=>e.open")
    page.locator("[data-pgback]").click()
    assert page.locator(".ex-set>.ex-measures input").first.input_value()=="6"
    page.locator(".ex-workout-card").first.screenshot(path=str(out/"workout-card.png"))
    nooverflow()
    page.evaluate("rtGo('generator')")
    if not page.locator(".ex-gen-filters").evaluate("e=>e.open"):
        page.locator(".ex-gen-filters>summary").click()
    assert page.locator("[data-genfield=equipment]").is_visible()
    assert page.locator("#rt-exclude").is_visible()
    nooverflow()
    assert not errors,errors
    print("PASS six themes, four widths, quick filters, reference navigation, draft preservation, generator customization")
    b.close()
