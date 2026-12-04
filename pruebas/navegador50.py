from pathlib import Path
from playwright.sync_api import sync_playwright
from zipfile import ZipFile
import json, tempfile
r=Path('/mnt/data/ficha-v50'); o=Path('/mnt/data'); base=o/'FICHA_LAB_V5.0_RC1.html'; old=o/'FICHA_LAB_V4.10_beta.html'; errors=[]; tests=[]; origin='https://fichalab.test/'; current=[old]; mode='HTTP intercept, native storage'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);ctx=b.new_context(viewport={'width':1500,'height':1000},accept_downloads=True);page=ctx.new_page();page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
 def serve(route):
  path=route.request.url.split('?')[0];route.fulfill(status=200,content_type='text/html',body=current[0].read_text()) if path==origin else route.fulfill(status=404,body='')
 page.route(origin+'**',serve)
 try:
  page.goto(origin,timeout=5000);assert page.locator('#app').inner_text().strip();page.evaluate("localStorage.setItem('test50','yes')");assert page.evaluate("localStorage.getItem('test50')")=='yes'
 except Exception as e:
  print('Native origin unavailable',str(e));mode='HTML in memory, simulated storage';page=ctx.new_page();page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept());page.evaluate("Object.defineProperty(window,'localStorage',{value:{data:{},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=String(v)},removeItem(k){delete this.data[k]}}})");page.set_content(old.read_text());page.wait_for_timeout(150)
 def go(hash):
  page.evaluate('(h)=>location.hash=h',hash);page.wait_for_timeout(160)
 def generate():page.locator('#config-form button[type=submit]').click();page.wait_for_timeout(120)
 def select(k,v):page.locator('[name='+k+']').select_option(v)
 go('#generar/sumas');page.locator('#save-current').click();old_data=page.evaluate("JSON.parse(localStorage.getItem('fichalab.v1'))");assert old_data['library']['materials'];oldid=old_data['library']['materials'][0]['id'];tests.append('saved material on V4.10')
 current[0]=base
 if mode.startswith('HTTP'):
  page.reload();page.wait_for_timeout(200)
 else:
  # new document, same simulated value
  page=ctx.new_page();page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept());page.evaluate("data=>Object.defineProperty(window,'localStorage',{value:{data:{'fichalab.v1':JSON.stringify(data)},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=String(v)},removeItem(k){delete this.data[k]}}})",old_data);page.set_content(base.read_text());page.wait_for_timeout(200)
 assert 'V5.0 RC1' in page.locator('footer').inner_text();go('#docente');assert page.locator(f'[data-material-open="{oldid}"]').count()==1;tests.append('V4.10 material preserved after update');page.locator('#help50').click();assert 'Criterios y saberes' in page.locator('dialog[open]').inner_text();page.keyboard.press('Escape');tests.append('in-app guide')
 go('#generar/caligrafia')
 for k,v in [('course','2'),('writing410','Letra ligada (minúsculas)'),('size410','Grande'),('guide410','Cuatro líneas'),('practice410','Repasar y copiar')]:select(k,v)
 page.locator('[name=count]').fill('1');page.locator('[name=custom]').fill('la mariposa vuela');generate();assert page.locator('#preview .writing410-graphic svg path').count()>5
 # export material and import through native file input
 with page.expect_download() as dl:page.locator('#export-current').click()
 path=dl.value.path();j=json.loads(Path(path).read_text());assert j['bloques'][0]['items'][0]['writing410'];go('#docente');page.locator('#material-file').set_input_files({'name':'test.fichalab.json','mimeType':'application/json','buffer':Path(path).read_bytes()});page.wait_for_timeout(300);assert page.locator('.writing410-graphic').count()>0, page.locator('#toast').inner_text();assert page.locator('.writing410-graphic [data-work410]').count()>0;tests.append('handwriting export/import preserves SVG and markers')
 go('#generar/lectura')
 for k,v in [('course','5'),('readingType','Fábula'),('readingLength','Larga'),('readingTitle47','El búho y los rumores'),('questionType','Personalizadas')]:select(k,v)
 page.locator('[data-question47]').evaluate_all("els=>els.forEach(el=>{if(el.checked)el.click()})");page.locator('[data-question47="Elección múltiple"]').check();select('questionCount','11');generate();assert page.locator('#preview .question').count()==11;assert '11 preguntas' in page.locator('#preview-info').inner_text();tests.append('11 test questions and visible count')
 # choose one criterion and export Word with curriculum
 page.locator('details').filter(has_text='Vinculación curricular').first.evaluate('(el)=>el.open=true');cr=page.locator('[data-criterion]').first;cr.check();code=cr.get_attribute('data-criterion');page.locator('#word-export').click();page.locator('#export-mode24').select_option('worksheets');page.locator('#curr-stu431').check();page.locator('#curr-format433').select_option('Códigos');
 with page.expect_download(timeout=25000) as dl:page.get_by_role('button',name='Descargar .docx').click()
 with ZipFile(dl.value.path()) as z:assert code in z.read('word/document.xml').decode();tests.append('Word with selected criterion')
 page.keyboard.press('Escape')
 # browser print, actual PDF produced using print-area from app, no user print dialog
 page.evaluate('window.print=()=>{}');page.locator('#print').click();page.locator('#export-mode24').select_option('worksheets');page.locator('#export-go24').click();page.wait_for_timeout(100);assert page.locator('#print-area .question').count()==11;page.keyboard.press('Escape');page.pdf(path=str(o/'FICHA_LAB_V5.0_prueba_impresion.pdf'),print_background=True,prefer_css_page_size=True);tests.append('PDF generated by Chromium')
 page.locator('#preview .sheet').screenshot(path=str(o/'FICHA_LAB_V5.0_lectura.png'))
 go('#cuadernillo');page.locator('#preset49').click();page.locator('#w-course').select_option('3');page.locator('#w-preset').select_option('semanal');page.locator('#w-load-preset').click();assert page.locator('#w-selected .selected-row').count()==10;page.locator('#w-generate').click();page.wait_for_timeout(150);assert page.locator('#preview .sheet-block').count()==10;page.locator('#save-bundle').click();tests.append('weekly booklet generation and save')
 if mode.startswith('HTTP'):
  page.reload();page.wait_for_timeout(150);assert page.locator('#preview .sheet-block').count()==10;tests.append('native localStorage persists after reload')
 # responsive layout
 page.set_viewport_size({'width':390,'height':844});go('#inicio');assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth+2');page.screenshot(path=str(o/'FICHA_LAB_V5.0_movil.png'));tests.append('mobile home no horizontal overflow')
 b.close()
print(tests,mode,errors)
(r/'pruebas/navegador-v50.json').write_text(json.dumps({'tests':tests,'storage':mode,'errors':errors},ensure_ascii=False,indent=2));assert not errors
