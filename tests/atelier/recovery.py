"""Production-browser regressions for real camera reset and failed-model retry.

Run against a started production server. These checks require actual WebGL, not
an image substitute or simulated control state. Results remain local/CI evidence.
"""
from __future__ import annotations

import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get('ATELIER_BASE_URL', 'http://127.0.0.1:3101')
OUT = Path('test-results/atelier')
OUT.mkdir(parents=True, exist_ok=True)
results = []


def wait_model(page, name):
    viewport = page.locator(f'[data-scene-id="{name}"] [data-model-viewport]')
    expect(viewport).to_have_attribute('data-model-state', 'ready', timeout=35000)
    page.wait_for_timeout(1200)
    assert int(viewport.get_attribute('data-triangles') or '0') > 1000
    return viewport


with sync_playwright() as pw:
    browser = pw.chromium.launch(
        headless=True, executable_path=os.environ.get('CHROMIUM_PATH'),
        args=['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle',
              '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])

    def run(name, test):
        context = browser.new_context(viewport={'width': 1440, 'height': 1000},
                                      reduced_motion='no-preference')
        page = context.new_page()
        try:
            details = test(page)
            results.append({'check': name, 'status': 'PASSED', 'details': details})
            print('PASSED:', name, flush=True)
        except Exception as error:
            states = page.locator('[data-model-viewport]').evaluate_all('es => es.map(e => ({...e.dataset}))')
            results.append({'check': name, 'status': 'FAILED', 'details': {'error': str(error), 'modelStates': states}})
            print('FAILED:', name, error, flush=True)
            page.screenshot(path=str(OUT / f'recovery-failure-{len(results)}.png'))
        finally:
            context.close()

    def reset(page):
        page.goto(BASE, wait_until='networkidle')
        opener = page.get_by_role('button', name='Explore AccessiGo in 3D', exact=True)
        opener.click()
        dialog = page.get_by_role('dialog')
        model = wait_model(page, 'accessigo')
        start = json.loads(model.get_attribute('data-camera-position'))
        zoom = float(model.get_attribute('data-camera-zoom'))
        box = model.bounding_box()
        page.mouse.move(box['x'] + box['width'] * .45, box['y'] + box['height'] * .45)
        page.mouse.down()
        page.mouse.move(box['x'] + box['width'] * .7, box['y'] + box['height'] * .6, steps=12)
        page.mouse.up()
        page.wait_for_timeout(1200)
        moved = json.loads(model.get_attribute('data-camera-position'))
        assert max(abs(a-b) for a, b in zip(start, moved)) > .1, 'Orbit drag must move the real camera'
        dialog.get_by_role('button', name='Explore layers', exact=True).click()
        dialog.get_by_role('button', name='Rotate model right').click()
        page.wait_for_timeout(900)
        dialog.get_by_role('button', name='Reset model view').click()
        # Software-rendered CI does not guarantee a particular frame rate. Wait
        # for measured geometry to settle, retaining strict final tolerances.
        page.wait_for_function("""() => {
          const e=document.querySelector('[data-scene-id=\"accessigo\"] [data-model-viewport]');
          return e && Math.abs(Number(e.dataset.sceneTurn))<.001 && Number(e.dataset.layerOffset)<.001;
        }""", timeout=12000)
        restored = json.loads(model.get_attribute('data-camera-position'))
        assert max(abs(a-b) for a, b in zip(start, restored)) < .01, (start, restored)
        assert abs(float(model.get_attribute('data-camera-zoom')) - zoom) < .01, ('zoom', zoom, model.get_attribute('data-camera-zoom'))
        assert abs(float(model.get_attribute('data-scene-turn'))) < .001, ('turn', model.get_attribute('data-scene-turn'))
        assert float(model.get_attribute('data-layer-offset')) < .001, ('layers', model.get_attribute('data-layer-offset'))
        dialog.screenshot(path=str(OUT / 'orbit-reset.png'))
        page.keyboard.press('Escape')
        expect(opener).to_be_focused()
        return {'actualOrbitDrag': True, 'cameraAndZoomRestored': True, 'layersAndTurnReset': True}

    run('Reset restores orbit camera, zoom, layer positions and turn', reset)

    def retry(page):
        page.route('**/*.glb', lambda route: route.abort())
        page.goto(BASE, wait_until='networkidle')
        model = page.locator('[data-scene-id="atelier-desk"] [data-model-viewport]')
        expect(model).to_have_attribute('data-model-state', 'error', timeout=35000)
        expect(page.locator('[data-scene-id="atelier-desk"] .model-poster img')).to_be_visible()
        page.unroute('**/*.glb')
        page.get_by_role('button', name='Retry 3D', exact=True).click()
        wait_model(page, 'atelier-desk')
        expect(page.locator('[data-scene-id="atelier-desk"] .model-controls')).to_be_visible()
        page.screenshot(path=str(OUT / 'model-retry-recovered.png'))
        return {'failedRequestFallback': True, 'retryRendersActualGeometry': True}

    run('Retry clears the failed load and restores real model rendering', retry)
    browser.close()

(OUT / 'recovery-results.json').write_text(json.dumps({'baseUrl': BASE, 'checks': results}, indent=2) + '\n')
raise SystemExit(1 if any(r['status'] == 'FAILED' for r in results) else 0)
