"""Optional offline browser checks. Build Pages first; needs Playwright + Chromium."""
from pathlib import Path
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright
import mimetypes
root=Path(__file__).resolve().parents[1]/'_site'
base='https://github.com/DeadlyDifferential/'
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 context=browser.new_context(viewport={'width':1280,'height':900})
 def serve(route):
  url=urlsplit(route.request.url)
  if url.netloc=='github.com' and url.path.startswith('/DeadlyDifferential/'):
   name=unquote(url.path[len('/DeadlyDifferential/'):]) or 'index.html'
   f=root/name
   if f.is_file():
    route.fulfill(status=200,body=f.read_bytes(),content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream');return
  route.fulfill(status=503,body='Offline browser verification; no external requests made.')
 context.route('**/*',serve)
 page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(base+'index.html');page.evaluate('window.caseReady')
 assert page.locator('#storyButton').get_attribute('aria-checked')=='false'
 page.locator('#teamName').fill('Offline narrative QA');page.locator('#startButton').click()
 page.locator('#flow-symptom').wait_for();assert page.locator('#storyTitle').count()==0
 page.locator('#flow-symptom').fill('weakness')
 page.locator('#storyButton').click();assert page.locator('#storyButton').get_attribute('aria-checked')=='true'
 page.reload();page.evaluate('window.caseReady');assert page.locator('#storyButton').get_attribute('aria-checked')=='true'
 page.locator('#storyTitle').wait_for();assert 'room at the end' in page.locator('#storyTitle').inner_text()
 assert page.locator('#flow-symptom').count()==0
 assert 'You enter the study and see a body hunched over the desk.' in page.locator('.story-prose').inner_text()
 page.set_viewport_size({'width':320,'height':800});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
 page.locator('#storyButton').click();page.locator('#flow-symptom').fill('weakness')
 page.locator('#storyButton').click();page.locator('#storyTitle').wait_for()
 page.locator('#storyButton').click();assert page.locator('#flow-symptom').input_value()=='weakness'
 page.locator('#storyButton').click()
 page.wait_for_function('Array.from(document.querySelectorAll(".story-scene img")).every(i=>i.complete&&i.naturalWidth>0)')
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
 page.locator('#storyContinue').click();page.locator('#flow-symptom').wait_for()
 assert page.evaluate('Object.keys(state.storyRead).length')==1
 page.locator('#reopenNarrative').click();page.locator('#storyTitle').wait_for();page.locator('#storyContinue').click()
 page.locator('#debugButton').click()
 for i in range(1,5):
  page.locator(f'[data-clue="{i}"]').click();page.locator('#storyContinue').wait_for();page.locator('#storyContinue').click()
  assert page.locator('#reopenNarrative').is_visible()
 assert page.locator('img[src$="prednisone-bottle.svg"]').is_visible()
 page.locator('#sectionNav a',has_text='Suspect clues').click();page.locator('#storyTitle').wait_for();assert page.locator('#storyTitle').inner_text()=='Before anyone goes home'
 page.locator('#storyContinue').click()
 page.locator('#storyButton').click();assert page.locator('.guest-background').count()==0;assert page.locator('#reopenSuspectStory').count()==0
 page.locator('#storyButton').click();page.locator('.guest-background summary').first.click();assert 'neurologist' in page.locator('.guest-background').first.inner_text()
 page.evaluate('''()=>{const rules=resolutionRules();state.resolution={ranking:{ids:['d-brain-tumor','d-stroke','d-epilepsy','d-myasthenia-gravis','d-parkinson-disease'],submittedAt:'qa'},assignment:{answers:rules.suspectDiagnoses,results:[],submittedAt:'qa'}};history.replaceState(null,'','#final');render();}''')
 assert page.locator('.story-ending').count()==0
 page.locator('#finalPerson').select_option('A');page.locator('#finalForm button').click();page.locator('.story-ending').wait_for();assert 'knowingly altered' in page.locator('.story-ending').inner_text()
 assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
 page.locator('#storyButton').click();assert page.locator('.story-ending').count()==0
 page.locator('#storyButton').click();assert page.locator('.story-ending').is_visible()
 printpage=context.new_page();printpage.goto(base+'story-print.html?sheet=neck');assert printpage.locator('.print-sheet:visible').count()==1
 assert printpage.title()=='The room at the end of the corridor · Deadly Differential'
 assert not errors,errors
 browser.close()
print('PASS: desktop/mobile narrative gates, replay, all five clues, medication image, neurologist backgrounds, post-lock ending, and single-sheet printing. No live logs sent.')
