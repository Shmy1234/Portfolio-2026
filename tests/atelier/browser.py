"""Foundation browser regression gate against a running production server.
Install: python3 -m pip install -r scripts/requirements-browser.txt
Then: python3 -m playwright install chromium
Run: ATELIER_BASE_URL=http://127.0.0.1:3101 npm run test:browser
CHROMIUM_PATH may select a system Chromium; evidence stays in test-results/atelier.
"""
from __future__ import annotations
import base64
import json
import os
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get('ATELIER_BASE_URL', 'http://127.0.0.1:3101')
OUT = Path('test-results/atelier')
OUT.mkdir(parents=True, exist_ok=True)
SECTIONS = ['intro', 'about', 'experience', 'projects', 'notebook', 'contact']
RESULTS: list[dict] = []


def check(name: str, fn) -> None:
    try:
        details = fn()
        RESULTS.append({'check': name, 'status': 'PASSED', 'details': details})
        print('PASSED:', name, flush=True)
    except Exception as error:
        RESULTS.append({'check': name, 'status': 'FAILED', 'details': str(error)})
        print('FAILED:', name, str(error), flush=True)


def art_data(page):
    return page.locator('canvas[aria-label="Drawing canvas"]').evaluate('(c) => c.toDataURL()')


def art_pixels(page):
    return page.locator('canvas[aria-label="Drawing canvas"]').evaluate('''(c) => {
        const d=c.getContext('2d', {willReadFrequently:true}).getImageData(0,0,c.width,c.height).data;
        let count=0; for(let i=3;i<d.length;i+=4) if(d[i]>0) count++; return count;
    }''')


with sync_playwright() as pw:
    executable = os.environ.get('CHROMIUM_PATH') or shutil.which('chromium')
    browser = pw.chromium.launch(headless=True, executable_path=executable,
                                args=['--no-sandbox', '--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    context = browser.new_context(viewport={'width':1440, 'height':900}, reduced_motion='no-preference')
    page = context.new_page()
    page.set_default_timeout(30000)
    errors: list[str] = []
    requests: list[str] = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('request', lambda request: requests.append(request.url))
    page.goto(BASE, wait_until='networkidle')

    def content():
        expect(page.locator('h1')).to_have_count(1)
        expect(page.locator('h1')).to_have_text('Sahil Regonda')
        for name in SECTIONS:
            expect(page.locator(f'#{name}')).to_have_count(1)
        expect(page.locator('#notebook canvas')).to_have_count(3)
        expect(page.locator('canvas[aria-label="Drawing canvas"]')).to_have_count(1)
        expect(page.locator('#projects h3')).to_have_count(6)
        expect(page.locator('#experience h3')).to_have_count(5)
        expect(page.locator('#contact form, #contact input, #contact textarea')).to_have_count(0)
        assert 'GPA' not in page.locator('body').inner_text()
        assert '3.49' not in page.locator('body').inner_text()
        expect(page.locator('#about')).to_contain_text('Mathematics and Statistics minors')
        assert not errors, errors
        assert not any('Falling' in u for u in requests), requests
        assert page.locator('.atelier-header').bounding_box()['y'] == 0
        return {'pageErrors':errors, 'contentAddressedAssetRequests':len([u for u in requests if '/atelier/' in u]), 'headingCount':1}
    check('anchors, canonical content, single notebook, updated records, delivered assets and hydration', content)

    for width, height in [(1440,900),(1024,768),(768,1024),(390,844),(320,844)]:
        def layout(width=width, height=height):
            page.set_viewport_size({'width':width,'height':height})
            page.evaluate('window.scrollTo(0,0)')
            page.wait_for_timeout(150)
            overflow = page.evaluate('document.documentElement.scrollWidth > innerWidth + 1')
            page.screenshot(path=str(OUT/f'foundation-{width}x{height}.png'), full_page=True)
            assert not overflow, page.evaluate('''Array.from(document.querySelectorAll('main *')).filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,10).map(e=>({tag:e.tagName,cls:e.className,right:e.getBoundingClientRect().right}))''')
            return {'viewport':f'{width}x{height}', 'horizontalOverflow':False}
        check(f'responsive layout {width}x{height}', layout)

    def menu():
        page.set_viewport_size({'width':390,'height':844})
        toggle=page.locator('button[aria-controls="atelier-mobile-nav"]')
        toggle.focus(); page.keyboard.press('Enter')
        expect(toggle).to_have_attribute('aria-expanded','true')
        page.keyboard.press('Escape')
        expect(page.get_by_role('button',name='Open menu',exact=True)).to_be_focused()
        page.get_by_role('button',name='Open menu',exact=True).click()
        page.locator('#atelier-mobile-nav').get_by_role('link',name='Creative Lab',exact=True).click()
        expect(page).to_have_url(BASE+'/#notebook')
        expect(page.locator('#notebook')).to_be_focused()
        expect(page.locator('#atelier-mobile-nav')).to_be_hidden()
        page.goto(BASE); page.keyboard.press('Tab')
        expect(page.get_by_role('link',name='Skip to main content')).to_be_focused()
        page.keyboard.press('Enter'); expect(page.locator('#main-content')).to_be_focused()
    check('keyboard skip link, native hash navigation and mobile Escape', menu)

    def effects():
        toggle=page.get_by_role('button',name='Reduce effects',exact=True)
        expect(toggle).to_be_enabled()
        toggle.click(); expect(page.locator('html')).to_have_attribute('data-effects','reduced')
        page.reload(); expect(page.locator('html')).to_have_attribute('data-effects','reduced')
        toggle.click(); expect(page.locator('html')).to_have_attribute('data-effects','full')
        page.emulate_media(reduced_motion='reduce')
        expect(toggle).to_be_disabled(); expect(toggle).to_have_attribute('aria-pressed','true')
        expect(page.locator('html')).to_have_attribute('data-effects','reduced')
        assert page.evaluate('getComputedStyle(document.documentElement).scrollBehavior')=='auto'
        page.emulate_media(reduced_motion='no-preference')
        expect(toggle).to_be_enabled(); expect(page.locator('html')).to_have_attribute('data-effects','full')
    check('persisted effects preference and live OS reduced-motion precedence', effects)

    def sliders():
        page.set_viewport_size({'width':1024,'height':768})
        page.locator('#notebook').scroll_into_view_if_needed()
        page.keyboard.press('g') # Existing fill shortcut exposes tolerance.
        measurements={}
        for label in ['Brush size','Opacity','Fill tolerance']:
            slider=page.locator(f'[aria-label="{label}"]')
            # Radix puts the provided accessible label on its root, thumb is role=slider.
            thumb=slider if slider.get_attribute('role')=='slider' else slider.locator('[role="slider"]')
            thumb.focus(); thumb.press('Home'); page.wait_for_timeout(30)
            a=slider.bounding_box()
            thumb.press('End'); page.wait_for_timeout(30); b=slider.bounding_box()
            assert abs(a['width']-b['width'])<.1 and abs(a['x']-b['x'])<.1, (label,a,b)
            for fraction in [.1,.55,.9]:
                page.mouse.move(b['x']+b['width']*fraction,b['y']+b['height']/2)
                page.mouse.down(); page.mouse.move(b['x']+b['width']*(1-fraction),b['y']+b['height']/2,steps=8); page.mouse.up()
                c=slider.bounding_box()
                assert abs(c['width']-b['width'])<.1 and abs(c['x']-b['x'])<.1,(label,b,c)
            measurements[label]={'width':b['width'],'deltaWidth':abs(a['width']-b['width'])}
        return measurements
    check('size, opacity and tolerance tracks stay fixed across digit changes and drag', sliders)

    def drawing():
        page.set_viewport_size({'width':1024,'height':768})
        page.locator('#notebook').scroll_into_view_if_needed()
        page.keyboard.press('b')
        page.locator('[aria-label="Opacity"] [role="slider"]').focus(); page.keyboard.press('End')
        page.locator('[aria-label="Brush size"] [role="slider"]').focus(); page.keyboard.press('Home')
        art=page.locator('canvas[aria-label="Drawing canvas"]')
        preview=page.locator('#notebook canvas').nth(2)
        preview.scroll_into_view_if_needed(); box=preview.bounding_box()
        initial=art_data(page)
        art.evaluate('(c)=>window.__atelierArtIdentity=c')
        page.mouse.move(box['x']+50,box['y']+70); page.mouse.down()
        page.mouse.move(box['x']+150,box['y']+130,steps=12); page.mouse.up()
        drawn=art_data(page); assert drawn!=initial and art_pixels(page)>0
        # Drawing coordinates must agree with the pointer's CSS position.
        assert art.evaluate('''c=>{const r=c.getBoundingClientRect();return c.getContext('2d',{willReadFrequently:true}).getImageData(Math.round(100*c.width/r.width),Math.round(100*c.height/r.height),1,1).data[3]>0}''')
        page.get_by_role('button',name='Undo',exact=True).click(); assert art_data(page)==initial
        page.get_by_role('button',name='Redo',exact=True).click(); assert art_data(page)==drawn
        page.keyboard.press('Control+z'); assert art_data(page)==initial
        page.keyboard.press('Control+Shift+z'); assert art_data(page)==drawn
        page.get_by_role('button',name='Reduce effects',exact=True).click()
        page.evaluate('window.scrollTo(0,0)'); page.wait_for_timeout(100)
        assert art_data(page)==drawn
        assert art.evaluate('(c)=>window.__atelierArtIdentity===c')
        page.set_viewport_size({'width':768,'height':1024}); page.wait_for_timeout(200)
        assert art_pixels(page)>0, 'Resize erased artwork'
        assert art.evaluate('(c)=>window.__atelierArtIdentity===c')
        transforms=preview.evaluate('''c=>{const a=[];for(let e=c.parentElement;e;e=e.parentElement){const t=getComputedStyle(e).transform;if(t!=='none')a.push({tag:e.tagName,id:e.id,t})}return a}''')
        assert transforms==[],transforms
        with page.expect_download() as download:
            page.get_by_role('button',name='Save',exact=True).click()
            page.get_by_role('menuitem',name='PNG',exact=True).click()
        path=OUT/'notebook-export.png'; download.value.save_as(path)
        assert path.read_bytes().startswith(b'\x89PNG\r\n\x1a\n')
        page.locator('#notebook').screenshot(path=str(OUT/'notebook-after-drawing.png'))
        return {'exportBytes':path.stat().st_size,'preservedAcrossResize':True,'transformedAncestors':transforms}
    check('pointer coordinates, drawing, undo/redo, shortcuts, scroll, resize and PNG export', drawing)

    def contact():
        page.evaluate('''Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async(text)=>{window.__copiedEmail=text}}})''')
        page.get_by_role('button',name='Copy email',exact=True).click()
        expect(page.locator('#contact [role="status"]')).to_have_text('Email address copied.')
        assert page.evaluate('window.__copiedEmail')=='sahil.regonda@mail.utoronto.ca'
        page.evaluate('''Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw new Error('blocked')}}})''')
        page.get_by_role('button',name='Copy email',exact=True).click()
        expect(page.locator('#contact [role="status"]')).to_contain_text('Copy is unavailable')
    check('honest clipboard success and failure feedback',contact)

    def blocked_storage():
        c=browser.new_context(viewport={'width':390,'height':844})
        c.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
        p=c.new_page(); p.goto(BASE)
        button=p.get_by_role('button',name='Reduce effects',exact=True)
        expect(button).to_be_enabled(); button.click()
        expect(p.locator('html')).to_have_attribute('data-effects','reduced')
        c.close()
    check('blocked localStorage does not break in-memory effects control',blocked_storage)

    def nojs():
        c=browser.new_context(java_script_enabled=False, viewport={'width':390,'height':844})
        p=c.new_page(); p.goto(BASE)
        for section in SECTIONS:
            heading=p.locator(f'#{section}').locator('h1,h2').first
            expect(heading).to_be_visible()
            assert heading.evaluate('''e=>{for(let a=e;a;a=a.parentElement){const s=getComputedStyle(a);if(s.opacity==='0'||s.visibility==='hidden'||s.display==='none')return false}return true}''')
        expect(p.get_by_role('link',name='Explore my work',exact=True).first).to_be_visible()
        p.screenshot(path=str(OUT/'no-javascript-mobile.png'),full_page=True)
        c.close()
    check('no-JavaScript reading and static fallback remain visible',nojs)

    # Measure rendered text/background pairs (not just guessed token contrast).
    def contrast():
        page.set_viewport_size({'width':1440,'height':900})
        records=[]
        for name in ['autumn','night','winter']:
            page.evaluate("name=>{document.documentElement.classList.remove('theme-autumn','theme-night','theme-winter');document.documentElement.classList.add('theme-'+name)}",name)
            ratios=page.evaluate('''()=>{
              const parse=s=>s.match(/[\\d.]+/g).slice(0,3).map(Number);
              const lum=c=>c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
              return ['text-foreground','text-muted-foreground','text-accent','text-paint-teal'].map(cls=>{
                const el=document.createElement('span');el.className=cls;el.textContent='test';document.querySelector('#about .about-note').appendChild(el);
                const fg=lum(parse(getComputedStyle(el).color));const bg=lum(parse(getComputedStyle(el.parentElement).backgroundColor));el.remove();
                return {cls,ratio:(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)};
              })
            }''')
            assert all(x['ratio']>=4.5 for x in ratios),(name,ratios)
            page.evaluate('window.scrollTo(0,0)')
            page.screenshot(path=str(OUT/f'palette-{name}.png'))
            records.append({'palette':name,'ratios':ratios})
        return records
    check('rendered primary text pairs meet 4.5:1 in all three palettes',contrast)
    browser.close()

(OUT/'results.json').write_text(json.dumps({'baseUrl':BASE,'checks':RESULTS},indent=2)+'\n')
failures=[r for r in RESULTS if r['status']=='FAILED']
print(f"{len(RESULTS)-len(failures)} passed; {len(failures)} failed",flush=True)
raise SystemExit(1 if failures else 0)
