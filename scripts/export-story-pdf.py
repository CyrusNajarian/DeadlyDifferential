"""Export player-only Markdown sheets. Requires Python Playwright and Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,mimetypes,re,shutil,subprocess
root=Path(__file__).resolve().parents[1]
subprocess.run(['node','scripts/build-story.cjs'],cwd=root,check=True)
html=(root/'story-print.html').read_text()
html=html.replace('<link rel="stylesheet" href="story.css?v=46">','<style>'+(root/'story.css').read_text()+'</style>')
html=re.sub(r'<script[^>]*>.*?</script>','',html,flags=re.S)
def embed(match):
    name=match.group(1)
    mime=mimetypes.guess_type(name)[0] or 'application/octet-stream'
    return 'src="data:'+mime+';base64,'+base64.b64encode((root/name).read_bytes()).decode()+'"'
html=re.sub(r'src="(assets/[^"]+)"',embed,html)
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
    page=browser.new_page()
    page.set_content(html,wait_until='load')
    page.evaluate('document.fonts.ready')
    page.wait_for_function('Array.from(document.images).every(i=>i.complete&&i.naturalWidth>0)')
    # Flatten textured SVG scenes at a sensible print resolution to keep downloads small.
    page.evaluate('''async()=>{for(const img of document.images){const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const ctx=c.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0);img.src=c.toDataURL('image/jpeg',.86);await img.decode();}}''')
    page.pdf(path=str(root/'Player_Story_Packet.pdf'),prefer_css_page_size=True,print_background=True)
    browser.close()
print('Exported Player_Story_Packet.pdf (player chapters and guest files only).')
