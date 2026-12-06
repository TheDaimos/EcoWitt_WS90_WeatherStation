"""Real Chromium/WebKit smoke of installed FINAL runtime with simulated HA."""
import contextlib, functools, http.server, json, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(sys.argv[1]);version=sys.argv[2];out=Path(sys.argv[3])
html=(root/"frontend/demo.html").read_text().replace("import './weather-station-premium.js';","import '/custom_components/weather_station_premium/www/runtime/weather-station-premium.js?v="+version+"-final';").replace("from './tests/native-demo.js'","from '/frontend/tests/native-demo.js'").replace("show_diagnostics:true,","").replace("installNativeDemo(card,hass,entities,states,","card._nativeSetupSeen=true;installNativeDemo(card,hass,entities,states,")
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def do_GET(self):
        if self.path=="/fixture":
            self.send_response(200);self.send_header("Content-Type","text/html; charset=utf-8");self.end_headers();self.wfile.write(html.encode());return
        super().do_GET()
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Handler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
results=[]
try:
    with sync_playwright() as pw:
        for name in ("chromium","webkit"):
            browser=getattr(pw,name).launch()
            page=browser.new_page(viewport={"width":390,"height":844},has_touch=True,reduced_motion="reduce")
            page.set_default_timeout(20000);errors=[];failed=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            page.on("response",lambda r:failed.append(str(r.status)+" "+r.url) if r.status>=400 and "/custom_components/" in r.url else None)
            page.goto("http://127.0.0.1:"+str(server.server_port)+"/fixture")
            page.wait_for_function("window.nativeDemo?.status().ready&&demoCard.frontendVersion==="+json.dumps(version+" FINAL"))
            card=page.locator("weather-station-premium").first
            assert card.locator("ha-card").is_visible()
            for width in (360,390,480,768,900,1024,1440):
                page.set_viewport_size({"width":width,"height":844})
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),(name,width)
                assert card.locator("ha-card").is_visible()
            assert not errors,errors
            assert not failed,failed
            results.append({"browser":name,"widths":[360,390,480,768,900,1024,1440],"runtime_identity":version+" FINAL","page_errors":errors,"failed_runtime_requests":failed})
            browser.close()
finally: server.shutdown()
out.write_text(json.dumps(results,indent=2)+"\n")
print(json.dumps(results,indent=2))
