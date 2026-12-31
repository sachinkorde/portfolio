"""Makes the 1200x630 share images for the game pages (assets/games/*-og.jpg).
Run from the project folder:  python3 tools/build-og.py   (needs: pip install playwright)"""
import base64
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
A = ROOT / "assets"
uri = lambda p, m: f"data:{m};base64," + base64.b64encode(p.read_bytes()).decode()
pic = lambda n: uri(A / "games" / f"{n}.webp", "image/webp")

GAMES = {
    "screw-puzzle": ("Screw Puzzle", "Unscrew, free the bars, beat the clock.", "#7a4526", "#2b160b", ["screw-puzzle-shot1", "screw-puzzle-shot3"]),
    "block-puzzle": ("Block Puzzle", "Drag, fill and clear. No timer, plays offline.", "#2a2fb0", "#0c1250", ["block-puzzle-shot2", "block-puzzle-shot1"]),
    "sweet-swirl-saga": ("Sweet Swirl Saga", "Swap, match and blast colorful candies.", "#0f7fae", "#07304a", ["sweet-swirl-saga-shot3", "sweet-swirl-saga-shot1"]),
}
CSS = """@font-face{font-family:Chakra;src:url(%s);font-weight:700}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;color:#fff;font-family:Inter,sans-serif;position:relative}
.t{position:absolute;left:70px;top:0;height:630px;width:590px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
.i{width:150px;height:150px;border-radius:34px;box-shadow:0 14px 40px #0007}h1{font:700 78px/1 Chakra;margin:30px 0 18px}
p{font-size:32px;line-height:1.3}b{margin-top:34px;font-size:26px;background:#fff;color:#111;padding:14px 26px;border-radius:14px}
.s{position:absolute;width:240px;border-radius:26px;border:5px solid #fff3;box-shadow:0 20px 50px #0008}
.r{display:flex;gap:44px;justify-content:center;padding-top:96px}.r img{width:210px;height:210px;border-radius:46px;box-shadow:0 16px 44px #0008}
.c{text-align:center}""" % uri(A / "fonts" / "chakra-petch-700.woff2", "font/woff2")

pages = {}
for slug, (name, line, c1, c2, shots) in GAMES.items():
    pages[slug] = f"""<style>{CSS}body{{background:linear-gradient(125deg,{c1},{c2})}}</style>
<div class=t><img class=i src="{pic(slug + '-icon')}"><h1>{name}</h1><p>{line}</p><b>Free on Google Play</b></div>
<img class=s style="left:690px;top:54px" src="{pic(shots[0])}"><img class=s style="left:920px;top:96px" src="{pic(shots[1])}">"""
pages["games"] = f"""<style>{CSS}body{{background:linear-gradient(125deg,#1b2350,#070a14)}}</style>
<div class=r>{''.join(f'<img src="{pic(s + "-icon")}">' for s in GAMES)}</div>
<div class=c><h1 style="margin-top:46px">Free puzzle games</h1><p>GameFusion Studio · Android</p></div>"""

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1200, "height": 630})
    for slug, html in pages.items():
        pg.set_content("<!doctype html><meta charset=utf-8>" + html)
        pg.evaluate("document.fonts.ready")
        pg.screenshot(path=str(A / "games" / f"{slug}-og.jpg"), type="jpeg", quality=86)
    b.close()
print("Made", len(pages), "share images")
