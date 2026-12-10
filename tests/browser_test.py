"""Run after: python -m http.server 8765 (from repository root).
Requires playwright and Chromium. No network services or real accounts are used.
Set INLINE_TEST=1 for offline browser rendering when URL navigation is restricted.
"""
import os, re, base64, mimetypes
from pathlib import Path
from playwright.sync_api import sync_playwright
BASE=os.environ.get('DEMO_URL','http://127.0.0.1:8765/')
ROOT=Path(__file__).resolve().parents[1]
CAPTURE=os.environ.get('CAPTURE')=='1'
OFFLINE=os.environ.get('INLINE_TEST')=='1'
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':1000},device_scale_factor=1,reduced_motion='reduce')
    if OFFLINE: page.route('https://fonts.googleapis.com/**',lambda route:route.abort())
    if OFFLINE: page.route('https://fonts.gstatic.com/**',lambda route:route.abort())
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    def load(path):
        if not OFFLINE:
            assert page.goto(BASE+path).ok,path
            return
        source=ROOT/path
        html=source.read_text()
        html=re.sub(r'<(link) rel="stylesheet" href="([^"]+)">|<script defer src="([^"]+)"></script>',lambda m: '<style>'+(source.parent/m[2]).read_text()+'</style>' if m[1] else '',html)
        html=re.sub(r'src="([^"]+\.(?:svg|png|jpg))"',lambda m:'src="data:'+mimetypes.guess_type(m[1])[0]+';base64,'+base64.b64encode((source.parent/m[1]).read_bytes()).decode()+'"',html)
        page.goto('about:blank')
        page.set_content(html,wait_until='load')
        page.add_script_tag(content=(ROOT/'assets/app.js').read_text())
    names=['index','business','dashboard','shop','auth','components']
    for width,height in [(1440,1000),(1024,768),(768,1024),(390,844),(320,800)]:
        page.set_viewport_size({'width':width,'height':height})
        for name in names:
            path='index.html' if name=='index' else f'demos/{name}.html'
            load(path)
            assert page.locator('h1').count()==1,path
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(path,width,page.evaluate('document.documentElement.scrollWidth'))
            assert page.evaluate('Array.from(document.images).every(i=>i.complete&&i.naturalWidth>0)'),path
            if CAPTURE and width in (1440,390):
                if True:
                    page.screenshot(path=str(ROOT/'screenshots'/f'{name}{"-mobile" if width==390 else ""}.png'),full_page=True,animations='disabled')
    page.set_viewport_size({'width':1440,'height':1000})
    load('index.html');page.get_by_role('button',name='Commerce',exact=True).click();assert page.locator('.project-card:visible').count()==1
    assert page.get_by_role('link',name='Open demo').get_attribute('href')=='demos/shop.html'
    if OFFLINE: load('demos/shop.html')
    else: page.get_by_role('link',name='Open demo').click();assert page.url.endswith('shop.html')
    page.get_by_role('button',name='Objects',exact=True).click();assert page.locator('.product:visible').count()==2
    page.get_by_role('button',name='Add Form vessel to cart').click();assert page.locator('#cart-count').inner_text()=='1';page.locator('.cart-button').click();assert page.locator('#cart-total').inner_text()=='$42.00'
    page.get_by_role('button',name='Increase Form vessel quantity').click();assert page.locator('#cart-total').inner_text()=='$84.00'
    page.get_by_role('button',name='Decrease Form vessel quantity').click();page.get_by_role('button',name='Decrease Form vessel quantity').click();assert page.locator('#cart-total').inner_text()=='$0.00'
    page.keyboard.press('Escape');assert not page.locator('dialog').is_visible()
    load('demos/dashboard.html');page.select_option('#period','week');assert page.locator('[data-metric="0"]').inner_text()=='$6,240';page.select_option('#status-filter','Pending');assert page.locator('tbody tr:visible').count()==1
    load('demos/auth.html');page.get_by_role('tab',name='Sign in').focus();page.keyboard.press('ArrowRight');assert page.locator('#name-field').is_visible();page.fill('#auth-name','Sample User');page.fill('#auth-email','sample@example.test');page.fill('#auth-password','demoPass123');page.get_by_role('button',name='Show',exact=True).click();assert page.locator('#auth-password').get_attribute('type')=='text';page.get_by_role('button',name='Create account',exact=True).click();assert 'No account action' in page.locator('.form-status').inner_text();assert page.locator('#auth-password').input_value()==''
    load('demos/components.html');page.get_by_role('button',name='Show notification').click();assert page.locator('#notice').is_visible();page.get_by_role('button',name='Open dialog').click();assert page.locator('dialog').is_visible();page.keyboard.press('Escape');assert not page.locator('dialog').is_visible();page.get_by_role('tab',name='Overview').focus();page.keyboard.press('ArrowRight');assert page.locator('#details-panel').is_visible();page.get_by_text('What is this collection?',exact=True).click();assert page.locator('details[open]').count()==1;page.get_by_role('switch',name='Weekly summary').check();assert 'enabled' in page.locator('#switch-status').inner_text();page.get_by_role('button',name='Toggle dark theme').click();assert page.locator('body').evaluate("e=>e.classList.contains('dark')")
    page.set_viewport_size({'width':390,'height':844});load('demos/business.html');page.get_by_role('button',name='Toggle menu').click();assert page.locator('#biz-menu').is_visible();page.get_by_role('link',name='Contact',exact=True).click();assert not page.locator('#biz-menu').is_visible();page.fill('#contact-name','Sample User');page.fill('#contact-email','sample@example.test');page.fill('#contact-message','Example enquiry');page.get_by_role('button',name='Submit demo enquiry').click();assert 'No message was sent' in page.locator('.form-status').inner_text()
    assert not errors,errors
    print('PASS: six pages at five viewport widths; image loads; filters, cart, dashboard, auth, forms, dialogs, tabs, switches, theme and mobile navigation; no page errors.')
    browser.close()
