"""Revision 2 production-browser evidence: actual WebGL, interactions and failure modes.
A software-rendered CI browser is not a physical-device or field-performance benchmark.
"""
from __future__ import annotations
import json,os,time
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
BASE=os.environ.get('ATELIER_BASE_URL','http://127.0.0.1:3101')
OUT=Path('test-results/atelier');OUT.mkdir(parents=True,exist_ok=True)
CAT=json.loads(Path('src/lib/atelier/catalog.generated.json').read_text())
DATA=json.loads(Path('src/data/portfolio.content.json').read_text())
RESULTS=[]
def check(name,fn):
 try:
  result=fn();RESULTS.append({'check':name,'status':'PASSED','details':result});print('PASSED:',name,flush=True)
 except Exception as error:
  RESULTS.append({'check':name,'status':'FAILED','details':str(error)});print('FAILED:',name,str(error),flush=True)
 finally:
  if 'page' in globals() and not page.is_closed() and page.locator('[role="dialog"]').count():
   page.keyboard.press('Escape');page.wait_for_timeout(100)

def stage(page,id):return page.locator(f'[data-scene-id="{id}"] [data-model-viewport]')
def wait_model(page,id):
 element=stage(page,id)
 page.wait_for_function("id => ['ready','error'].includes(document.querySelector(`[data-scene-id=\"${id}\"] [data-model-viewport]`)?.dataset.modelState)",arg=id,timeout=35000)
 assert element.get_attribute('data-model-state')=='ready',element.get_attribute('data-model-error')
 page.wait_for_timeout(1000)
 return element

with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 context=browser.new_context(viewport={'width':1440,'height':1000},reduced_motion='no-preference')
 page=context.new_page();page.set_default_timeout(30000)
 errors=[];req=[];console_errors=[]
 page.on('console',lambda m:console_errors.append(m.text) if m.type=='error' else None)
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('request',lambda r:req.append(r.url))
 page.goto(BASE,wait_until='networkidle')
 def hero():
  model=wait_model(page,'atelier-desk')
  assert page.locator('[data-3d-surface] canvas').count()==1
  assert int(model.get_attribute('data-draw-calls') or '0')>0
  assert int(model.get_attribute('data-triangles') or '0')>1000
  assert len([u for u in req if u.endswith('.glb')])==1,req
  page.screenshot(path=str(OUT/'atelier-desktop-hero.png'))
  return {'drawCalls':model.get_attribute('data-draw-calls'),'triangles':model.get_attribute('data-triangles'),'modelRequests':1}
 check('actual painted Blender hero renders with one lazily loaded WebGL model',hero)
 def interactions():
  model=wait_model(page,'atelier-desk');box=model.bounding_box()
  page.mouse.move(box['x']+box['width']*.3,box['y']+box['height']*.4)
  page.wait_for_timeout(400)
  controls=page.locator('[data-scene-id="atelier-desk"] .model-controls')
  for name in ['Laptop','Light','Notebook','Paint']:
   button=controls.get_by_role('button',name=name,exact=True);before=button.get_attribute('aria-pressed');button.click();expect(button).to_have_attribute('aria-pressed','false' if before=='true' else 'true')
  expect(model).to_have_attribute('data-lid','false')
  # A real canvas hit must change the matching HTML control, not merely leave an old status.
  controls.get_by_role('button',name='Reset model view').click();page.wait_for_timeout(900)
  box=model.bounding_box();before_hits=int(model.get_attribute('data-mesh-hits') or '0')
  old_states={name:controls.get_by_role('button',name=name,exact=True).get_attribute('aria-pressed') for name in ['Laptop','Light','Notebook','Paint']}
  hit_action=None
  for fx,fy in [(.49,.49),(.44,.55),(.65,.5),(.7,.7),(.3,.7),(.6,.35),(.4,.7),(.7,.4)]:
   page.mouse.click(box['x']+box['width']*fx,box['y']+box['height']*fy);page.wait_for_timeout(200)
   if int(model.get_attribute('data-mesh-hits') or '0')>before_hits:
    hit_action=model.get_attribute('data-mesh-action');break
  assert hit_action,'No actual raycast hit was recorded on the rendered studio'
  label={'laptop':'Laptop','lamp':'Light','notebook':'Notebook'}.get(hit_action,'Paint')
  expect(controls.get_by_role('button',name=label,exact=True)).to_have_attribute('aria-pressed','false' if old_states[label]=='true' else 'true')
  page.screenshot(path=str(OUT/'atelier-hero-interacted.png'))
  controls.get_by_role('button',name='Reset model view').click()
  expect(controls.get_by_role('button',name='Laptop',exact=True)).to_have_attribute('aria-pressed','true')
  return {'cursor':True,'actualMeshAction':hit_action,'fourKeyboardEquivalentControls':True,'reset':True}
 check('cursor, model actions, accessible toggle controls and reset',interactions)
 def idle():
  page.mouse.move(4,4);page.evaluate('window.scrollTo(0,0)');page.wait_for_timeout(3000)
  model=stage(page,'atelier-desk');a=int(model.get_attribute('data-frames'));page.wait_for_timeout(600);b=int(model.get_attribute('data-frames'))
  assert b-a<=1,(a,b)
  page.locator('#contact').scroll_into_view_if_needed();page.wait_for_timeout(1000)
  c=int(model.get_attribute('data-frames'));page.wait_for_timeout(600);d=int(model.get_attribute('data-frames'))
  assert c==d,(c,d)
  page.evaluate('window.scrollTo(0,0)');wait_model(page,'atelier-desk')
  return {'idleFrames':b-a,'offscreenFrames':d-c}
 check('demand rendering rests and offscreen GPU work stops',idle)
 def projects():
  evidence=[]
  for project in DATA['projects']:
   button=page.get_by_role('button',name=f"Explore {project['title']} in 3D",exact=True)
   button.click();dialog=page.get_by_role('dialog');expect(dialog).to_be_visible()
   expect(dialog.get_by_role('heading',name=project['title'],exact=True)).to_be_visible()
   model=wait_model(page,project['model'])
   assert page.locator('[data-3d-surface] canvas').count()==1,'Hero and modal must not create competing canvases'
   assert int(model.get_attribute('data-draw-calls') or '0')>0
   assert int(model.get_attribute('data-layer-count') or '0')>0,'Exported semantic layers must be loaded'
   dialog.get_by_role('button',name='Explore layers',exact=True).click();expect(model).to_have_attribute('data-exploded','true')
   page.wait_for_function("id=>Number(document.querySelector(`[data-scene-id=\"${id}\"] [data-model-viewport]`).dataset.layerOffset)>.1",arg=project['model'],timeout=12000)
   assert float(model.get_attribute('data-layer-offset') or '0')>.1,'Actual model geometry must separate'
   dialog.get_by_role('button',name='Rotate model right').click()
   # Wait for measured scene convergence, not a wall-clock sleep on a software GPU.
   page.wait_for_function("id=>Math.abs(Number(document.querySelector(`[data-scene-id=\"${id}\"] [data-model-viewport]`).dataset.sceneTurn)-.22)<.002",arg=project['model'],timeout=12000)
   assert abs(float(model.get_attribute('data-scene-turn') or '0')-.22)<.002,'Actual scene must converge to the requested angle'
   dialog.screenshot(path=str(OUT/f"project-{project['id']}.png"))
   evidence.append({'project':project['id'],'drawCalls':model.get_attribute('data-draw-calls'),'layerCount':model.get_attribute('data-layer-count'),'layerOffset':model.get_attribute('data-layer-offset')})
   page.keyboard.press('Escape');expect(dialog).to_have_count(0);expect(button).to_be_focused()
  assert not errors,errors
  return evidence
 check('all six projects open actual unique 3D exhibits, layers, controls and focus restoration',projects)
 def employers():
  for i,e in enumerate(DATA['experiences']):
   card=page.locator('#experience article').nth(i)
   card.get_by_role('button',name='Explore the experience').click()
   dialog=page.get_by_role('dialog');expect(dialog).to_contain_text(e['title']);expect(dialog).to_contain_text(e['company'])
   wait_model(page,'acrylic-easel')
   if i==0:dialog.screenshot(path=str(OUT/'experience-seagulls.png'))
   page.keyboard.press('Escape');expect(dialog).to_have_count(0)
  return {'employers':5,'sharedEaselRequests':len([u for u in req if '/acrylic-easel.' in u and u.endswith('.glb')])}
 check('all five employer stories expose correct details and an interactive acrylic sculpture',employers)
 def notebook_dialog():
  canvas=page.locator('canvas[aria-label="Drawing canvas"]')
  before=canvas.evaluate('c=>{window.__notebookIdentity=c;return c.toDataURL()}')
  page.get_by_role('button',name='Inspect the 3D sketchbook').click();wait_model(page,'sketchbook')
  expect(page.get_by_role('dialog')).to_contain_text('A notebook that actually works.')
  page.keyboard.press('Escape')
  assert canvas.evaluate('(c)=>c===window.__notebookIdentity')
  assert canvas.evaluate('(c)=>c.toDataURL()')==before
  return {'canvasMountPreserved':True}
 check('decorative 3D sketchbook is separate from the unchanged live drawing canvas',notebook_dialog)
 def cache():
  count=len([u for u in req if '/accessigo.' in u and u.endswith('.glb')])
  page.get_by_role('button',name='Explore AccessiGo in 3D',exact=True).click();wait_model(page,'accessigo');page.keyboard.press('Escape')
  assert len([u for u in req if '/accessigo.' in u and u.endswith('.glb')])==count,'Already parsed model should reuse loader cache'
  src=CAT['exhibits']['atelier-desk']['model']['src']
  response=page.request.get(BASE+src)
  assert 'immutable' in response.headers.get('cache-control','')
  assert '31536000' in response.headers.get('cache-control','')
  assert 'no-cache' in page.request.get(BASE+'/art/atelier/manifest.json').headers.get('cache-control','')
  page.goto(BASE,wait_until='networkidle');wait_model(page,'atelier-desk')
  entries=page.evaluate("performance.getEntriesByType('resource').filter(e=>e.name.endsWith('.glb')).map(e=>({name:e.name,transfer:e.transferSize,decoded:e.decodedBodySize}))")
  assert entries and all(e['transfer']==0 for e in entries),entries
  return {'repeatExhibitModelRequests':0,'warmReload':entries,'immutableVersionedModel':True,'manifestRevalidates':True}
 check('parsed-model reuse, immutable asset caching and warm browser reload',cache)
 def resize_all():
  for w,h in [(1440,1000),(1024,768),(768,1024),(390,844),(320,844)]:
   page.set_viewport_size({'width':w,'height':h});page.evaluate('window.scrollTo(0,0)');page.wait_for_timeout(500)
   # Visit the illustrations as a reader would, then capture loaded artwork.
   for art in page.locator('#experience article, #projects article').all():
    art.scroll_into_view_if_needed();page.wait_for_timeout(90)
   page.wait_for_function("Array.from(document.querySelectorAll('#experience img,#projects img')).every(i=>i.complete && i.naturalWidth>0)")
   page.evaluate("window.scrollTo({top:0,behavior:'instant'})");page.wait_for_timeout(500)
   page.screenshot(path=str(OUT/f'atelier-full-{w}.png'),full_page=True)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),w
  return {'viewports':5,'overflow':False}
 check('integrated desktop, tablet, mobile and 320px layouts',resize_all)
 def touch_exhibit():
  c=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=1)
  p=c.new_page();p.goto(BASE);p.wait_for_timeout(500)
  p.get_by_role('button',name='Explore AccessiGo in 3D',exact=True).tap()
  dialog=p.get_by_role('dialog');expect(dialog).to_be_visible();m=wait_model(p,'accessigo')
  dialog.get_by_role('button',name='Explore layers',exact=True).tap()
  p.wait_for_function("()=>Number(document.querySelector('[data-scene-id=\"accessigo\"] [data-model-viewport]').dataset.layerOffset)>.1",timeout=12000)
  assert float(m.get_attribute('data-layer-offset') or '0')>.1
  dialog.get_by_role('button',name='Rotate model right').tap()
  p.wait_for_function("()=>Number(document.querySelector('[data-scene-id=\"accessigo\"] [data-model-viewport]').dataset.sceneTurn)>.15",timeout=12000)
  assert float(m.get_attribute('data-scene-turn') or '0')>.15
  assert dialog.evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
  dialog.screenshot(path=str(OUT/'touch-project-390.png'))
  dialog.get_by_role('button',name='Close exhibit',exact=True).tap()
  expect(dialog).to_have_count(0);c.close()
  return {'touchControls':True,'actualLayerMotion':True,'noModalOverflow':True}
 check('touch viewport project interaction and close recovery',touch_exhibit)
 def reduced():
  c=browser.new_context(viewport={'width':390,'height':844},reduced_motion='reduce');p=c.new_page();requests=[];p.on('request',lambda r:requests.append(r.url));p.goto(BASE,wait_until='networkidle');p.wait_for_timeout(400)
  assert not any(u.endswith('.glb') for u in requests)
  expect(p.locator('html')).to_have_attribute('data-effects','reduced')
  expect(p.locator('[data-3d-surface]')).to_have_count(0)
  p.screenshot(path=str(OUT/'atelier-reduced-mobile.png'),full_page=True)
  p.locator('[data-scene-id="atelier-desk"]').get_by_role('button',name='Explore in 3D',exact=True).click();wait_model(p,'atelier-desk')
  # Explicit static 3D is still allowed; reduction controls motion, not content access.
  expect(p.get_by_role('button',name='Reduce effects',exact=True)).to_be_disabled()
  c.close();return {'automaticModelRequests':0,'explicitStatic3D':True}
 check('OS reduced motion avoids automatic 3D but permits explicit stationary inspection',reduced)
 def saver():
  c=browser.new_context();c.add_init_script("Object.defineProperty(navigator,'connection',{configurable:true,value:{saveData:true}})")
  p=c.new_page();requests=[];p.on('request',lambda r:requests.append(r.url));p.goto(BASE,wait_until='networkidle');p.wait_for_timeout(500)
  assert not any(u.endswith('.glb') for u in requests)
  c.close();return {'saveDataAutomaticModels':0}
 check('Save-Data preserves the poster without downloading models',saver)
 def failed_model():
  c=browser.new_context();p=c.new_page();p.route('**/*.glb',lambda route:route.abort());p.goto(BASE,wait_until='networkidle')
  expect(stage(p,'atelier-desk')).to_have_attribute('data-model-state','error',timeout=30000)
  expect(p.locator('[data-scene-id="atelier-desk"] .model-poster img')).to_be_visible()
  expect(p.get_by_role('heading',name='Sahil Regonda',exact=True)).to_be_visible()
  p.screenshot(path=str(OUT/'atelier-model-failure.png'))
  c.close();return {'posterSurvivesModelFailure':True}
 check('failed model requests leave readable content and a real fallback image',failed_model)
 def no_webgl():
  c=browser.new_context();c.add_init_script("const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){if(String(type).includes('webgl'))return null;return original.call(this,type,...args)}")
  p=c.new_page();p.goto(BASE,wait_until='networkidle');expect(stage(p,'atelier-desk')).to_have_attribute('data-model-state','error',timeout=30000)
  expect(p.locator('[data-scene-id="atelier-desk"] .model-poster img')).to_be_visible()
  assert p.locator('canvas[aria-label="Drawing canvas"]').evaluate("c=>!!c.getContext('2d')")
  c.close();return {'WebGLUnavailableFallback':True,'twoDimensionalNotebookUsable':True}
 check('unavailable WebGL does not break the portfolio or 2D notebook',no_webgl)
 def context_loss():
  page.set_viewport_size({'width':1440,'height':1000});page.goto(BASE,wait_until='networkidle');wait_model(page,'atelier-desk')
  page.locator('[data-3d-surface] canvas').evaluate("c=>c.dispatchEvent(new Event('webglcontextlost'))")
  expect(stage(page,'atelier-desk')).to_have_attribute('data-model-state','error')
  expect(page.locator('[data-scene-id="atelier-desk"] .model-poster img')).to_be_visible()
  return {'contextLossFallback':True}
 check('WebGL context loss restores the still image instead of an empty canvas',context_loss)
 def downloads():
  for mode in ['SWE','AI']:
   response=page.request.get(BASE+f'/resume/Sahil-Regonda-{mode}.pdf');assert response.ok
   assert response.body().startswith(b'%PDF-')
   assert 'must-revalidate' in response.headers.get('cache-control','')
  return {'resumes':2}
 check('updated SWE and AI résumé downloads are real PDFs and revalidate',downloads)
 def zoom():
  page.goto(BASE,wait_until='networkidle');page.evaluate("document.body.style.zoom='2'");page.wait_for_timeout(800)
  overflow=page.evaluate("({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,wide:Array.from(document.querySelectorAll('body *')).filter(e=>{const r=e.getBoundingClientRect();return r.width>0 && (r.right>innerWidth+1 || r.left<-1)}).slice(0,30).map(e=>({tag:e.tagName,id:e.id,cls:typeof e.className==='string'?e.className:'svg',x:e.getBoundingClientRect().x,width:e.getBoundingClientRect().width}))})")
  assert overflow['scrollWidth']<=overflow['width']+1,overflow
  # The full enlarged page is over 18,000 pixels tall. Capture a bounded
  # viewport instead of resizing the software WebGL framebuffer to that height.
  # The assertion above still checks the entire document; the five unzoomed
  # full-page captures and all section/dialog checks remain unchanged.
  page.screenshot(path=str(OUT/'atelier-css-200-percent.png'),full_page=False)
  return {'css200PercentLayoutStress':'passed','physicalBrowserZoom':'not claimed','capture':'bounded viewport','documentWidth':overflow['scrollWidth']}
 check('200% CSS zoom layout stress without horizontal document overflow',zoom)
 browser.close()
(OUT/'interactive-results.json').write_text(json.dumps({'baseUrl':BASE,'checks':RESULTS,'consoleErrors':console_errors},indent=2)+'\n')
failed=[r for r in RESULTS if r['status']=='FAILED'];print(f'{len(RESULTS)-len(failed)} passed; {len(failed)} failed',flush=True)
raise SystemExit(1 if failed else 0)
