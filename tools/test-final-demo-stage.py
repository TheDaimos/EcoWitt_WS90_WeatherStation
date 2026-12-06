"""Browser smoke test of staged, unpublished demo archive."""
import functools,http.server,json,sys,threading
from pathlib import Path
from playwright.sync_api import sync_playwright
site=Path(sys.argv[1]).resolve()
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(H,directory=str(site)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}"
results=[]
try:
    with sync_playwright() as pw:
        for name in ("chromium","webkit"):
            browser=getattr(pw,name).launch()
            page=browser.new_page(viewport={"width":390,"height":844},has_touch=True,reduced_motion="reduce")
            page.set_default_timeout(30000)
            errors=[];blocked=[];bad=[]
            page.on("pageerror",lambda e: errors.append(str(e)))
            page.on("response",lambda r: bad.append(r.url) if r.status>=400 else None)
            def guard(route):
                if route.request.url.startswith(url+"/"): route.continue_()
                else: blocked.append(route.request.url);route.abort()
            page.route("**/*",guard)
            page.goto(url+"/index.html")
            assert page.locator("#demo-version").input_value()=="3.0.17"
            assert page.locator("#demo-mount iframe").count()==0
            assert page.locator("#demo-version option").count()==3
            page.locator("#demo-toggle").click()
            frame=page.frame_locator("#demo-mount iframe")
            frame.locator("weather-station-premium ha-card").wait_for(state="visible")
            page.wait_for_function("document.querySelector('#demo-mount iframe').contentWindow.demoCard?.frontendVersion==='3.0.17 FINAL'")
            assert frame.locator("#weathertest").is_visible()
            frame.locator("#weathertest").click()
            frame.locator("#windtest").click()
            frame.locator("#solartest").click()
            for width in (360,390,768,1024,1440):
                page.set_viewport_size({"width":width,"height":844})
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
                assert frame.locator("weather-station-premium ha-card").is_visible()
            page.locator("#demo-version").select_option("3.0.11")
            assert page.locator("#demo-mount iframe").count()==0
            assert "v3.0.11" in page.locator("#demo-direct").get_attribute("href")
            page.locator("#demo-version").select_option("3.0.10")
            assert page.locator("#demo-direct").get_attribute("href")=="demo/demo.html"
            assert not errors,errors
            assert not bad,bad
            assert not blocked,blocked
            results.append({"engine":name,"archive_selector":True,"lazy_mount":True,"weather_wind_light":True,"widths":[360,390,768,1024,1440],"network_local_only":True})
            browser.close()
finally: server.shutdown()
print(json.dumps(results,indent=2))
Path(sys.argv[2]).write_text(json.dumps(results,indent=2)+"\n")
