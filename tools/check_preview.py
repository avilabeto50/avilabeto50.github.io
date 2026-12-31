import sys,threading,http.server,json
sys.path.insert(0,'.tools/python')
from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlsplit,unquote
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
base=f'http://127.0.0.1:{server.server_port}'
Path('tmp/preview').mkdir(parents=True,exist_ok=True)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless=True)
 context=browser.new_context(viewport={'width':1440,'height':1000},permissions=['clipboard-read','clipboard-write'])
 page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(base)
 page.wait_for_selector('.academic #pubList article')
 assert not page.locator('.kick').count()
 page.locator('.kick').wait_for(timeout=7000)
 page.get_by_role('button',name='Not now').click()
 assert not page.locator('.kick').count()
 page.locator('.kit-switch').click()
 page.wait_for_selector('.fc .intro')
 page.locator('.kit-switch').click()
 page.wait_for_selector('.academic .intro')
 page.evaluate('sessionStorage.clear()')
 page.reload()
 page.locator('.kick a').click(timeout=7500)
 page.wait_for_selector('.fc .intro')
 page.wait_for_function('document.querySelectorAll("#pubList article").length===6')
 page.emulate_media(reduced_motion='reduce')
 page.locator('.next').click()
 page.wait_for_function("document.querySelector('.photo-count').textContent.startsWith('02')")
 page.locator('.photo-track').press('ArrowLeft')
 page.wait_for_function("document.querySelector('.photo-count').textContent.startsWith('01')")
 assert page.locator('.intro-advisor a').first.get_attribute('href')=='https://asarg.hackresearch.com/main/'
 page.locator('#fc-nav a').first.focus()
 page.keyboard.press('ArrowRight')
 page.keyboard.press('Enter')
 page.wait_for_selector('#research')
 page.locator('.skip-link').focus()
 page.keyboard.press('Enter')
 assert page.locator('#research').is_visible()
 page.keyboard.press('Escape')
 page.locator('.launch').click()
 page.wait_for_selector('#pubList article')
 page.locator('#yearFilter').select_option('2026');assert page.locator('#pubList article').count()==2
 page.locator('#searchPubs').fill('no-such-paper');assert page.locator('#pubList article').count()==0
 page.locator('#searchPubs').fill('');page.locator('#yearFilter').select_option('all')
 page.locator('#copyBib').click();page.wait_for_function("document.querySelector('#copyBib').textContent.includes('copied')")
 assert '@' in page.evaluate('navigator.clipboard.readText()')
 page.locator('#fc-nav a[href="#presentations"]').click()
 page.locator('#searchTalks').fill('DNA');assert page.locator('#talkList article').count()==1
 page.locator('#searchTalks').fill('')
 links=page.locator('a[href],img[src],script[src],link[href]').evaluate_all('(els)=>els.map(e=>e.href||e.src)')
 broken=[]
 for url in links:
  parsed=urlsplit(url)
  if parsed.hostname=='127.0.0.1':
   target=Path(unquote(parsed.path).lstrip('/') or 'index.html')
   if not target.exists():broken.append(str(target))
   elif target.name not in [x.name for x in target.parent.iterdir()]:broken.append('CASE: '+str(target))
 assert not broken,broken
 page.locator('#fc-nav a[href="#software"]').click()
 tile=page.locator('.board .tile').first
 start=tile.get_attribute('style')
 page.get_by_role('button',name="Tilt left").click()
 assert tile.get_attribute('style')!=start
 page.get_by_role('button',name="Reset tiles").click()
 assert tile.get_attribute('style')==start
 page.keyboard.press('Tab')
 page.keyboard.press('Escape')
 page.wait_for_selector('#about')
 for width in [320,390,601,680,768,831,1024,1440]:
  page.set_viewport_size({'width':width,'height':900})
  if width<=670:
   page.locator('.nav-toggle').click()
   page.wait_for_selector('#fc-nav')
   page.keyboard.press('Escape')
   assert page.locator('#fc-nav').is_hidden()
   page.locator('.nav-toggle').click()
  assert page.locator('#fc-nav').evaluate('el=>el.scrollWidth<=el.clientWidth'),width
  assert page.locator('#fc-nav a[data-tab]').all_text_contents()[-2:]==['Side Projects','Software']
  for link in page.locator('#fc-nav a[href^="#"]').all():
   tab=link.get_attribute('href')
   if not link.is_visible(): page.locator('.nav-toggle').click()
   link.click()
   if width<=670: assert page.locator('#fc-nav').is_hidden()
   page.wait_for_selector(tab)
   assert not page.evaluate('document.documentElement.scrollWidth>innerWidth'),(width,tab)
   assert link.get_attribute('aria-current')=='page'
 page.locator('#fc-nav a[data-tab="projects"]').click()
 page.wait_for_selector('#fc-nav [data-tab="projects"][aria-current]')
 page.locator('#fc-nav [aria-current]').press('ArrowRight')
 assert page.locator('#fc-nav a:focus').text_content()=='Software'
 page.wait_for_selector('.project-card__category')
 assert 'Course project' in page.locator('#projectGrid').text_content();page.wait_for_selector('.project-card');assert page.locator('.project-card').count()>0
 page.screenshot(path='tmp/preview/projects.png',full_page=True)
 page.locator('.project-card').first.click();page.wait_for_selector('#projectContent',state='visible');page.wait_for_timeout(1000)
 page.screenshot(path='tmp/preview/project-detail.png',full_page=True)
 for listing in ['projects.html','fc-projects.html']:
  page.goto(base+'/'+listing)
  page.wait_for_selector('.project-card[href$="project=pprm"]')
  page.screenshot(path=f'tmp/preview/{listing[:-5]}-listing.png',full_page=True)
  page.locator('[data-tag="Swarm Robotics"]').click()
  assert page.locator('.project-card').count()==2
  page.locator('.project-card[href$="project=pprm"]').click()
  page.wait_for_selector('#markdownBody figure img')
  assert page.locator('#markdownBody figure img').count()==13
  assert page.locator('#markdownBody .callout.info ol').count()==6
  assert not page.locator('#markdownBody .callout :is(img,figure,h1,h2,h3,h4,h5,h6)').count()
  assert not page.locator('#markdownBody .callout li > strong:first-child').count()
  assert page.locator('#markdownBody .katex-error').count()==0
  assert page.locator('#markdownBody .katex').count()>=5
  assert page.locator('#markdownBody a[href^="#ref-"]').evaluate_all(
   '(links)=>links.every(a=>document.getElementById(a.hash.slice(1)))')
  page.wait_for_function("Array.from(document.querySelectorAll('figure img')).every(i=>i.naturalWidth>0)")
  assert page.locator('#markdownBody figure img').evaluate_all(
   '(images)=>images.every(img=>img.alt && img.closest("a").href===img.src)')
  assert 'Agya Aboagye-Otchere' in page.locator('#projectMeta').text_content()
  assert page.locator('#markdownBody a[href="https://github.com/avilabeto50/pPRM-"]').count()==1
  csv_url=page.locator('#markdownBody a[href$=".csv"]').evaluate('a=>a.href')
  assert page.request.get(csv_url).body()==Path('files/projects/pprm/prm_timing_results.csv').read_bytes()
  page.screenshot(path=f'tmp/preview/{listing[:-5]}-pprm.png',full_page=True)
  figure=page.locator('figure:has(img[src$="/sprm.png"])')
  start=figure.evaluate('el=>el.previousElementSibling.getBoundingClientRect().top + scrollY')
  end=figure.evaluate('el=>el.nextElementSibling.getBoundingClientRect().bottom + scrollY')
  box=figure.bounding_box()
  page.screenshot(path=f'tmp/preview/{listing[:-5]}-roadmap.png',full_page=True,
   clip={'x':box['x']-12,'y':start-12,'width':box['width']+24,'height':end-start+24})
  page.locator('#markdownBody a[href="#ref-5"]').first.click()
  assert page.url.endswith('#ref-5')
  page.set_viewport_size({'width':320,'height':800})
  assert not page.evaluate('document.documentElement.scrollWidth>innerWidth')
  assert page.locator('#markdownBody .callout').evaluate_all('(els)=>els.every(e=>e.scrollWidth<=e.clientWidth+1)')
  page.set_viewport_size({'width':1440,'height':900})
 page.goto(base+'/fc-projects.html')
 page.locator('[data-tag="Swarm Robotics"]').click()
 page.locator('.project-card[href$="project=swarm-queues"]').click()
 page.wait_for_selector('#markdownBody figure img')
 page.wait_for_function("Array.from(document.querySelectorAll('figure img')).every(i=>i.naturalWidth>0)")
 assert page.locator('#markdownBody .callout table tbody tr').count()==9
 assert page.locator('#markdownBody .callout ul li').count()==6
 assert 'valid_braanch_position()' in page.locator('#markdownBody .callout pre code').last.text_content()
 assert page.locator('#markdownBody .callout pre code').count()==3
 page.set_viewport_size({'width':320,'height':800})
 assert not page.evaluate('document.documentElement.scrollWidth>innerWidth')
 assert not errors,errors
 print('PASS: publication/year/search/empty states, clipboard, talk filters, case-sensitive local assets, menu navigation/Escape, 320-1440px widths, project listing/detail; no JavaScript errors.')
 browser.close()
server.shutdown()
