from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page()
 p.add_init_script("""window.speechSynthesis.getVoices=()=>['Basic','Enhanced Natural'].map(name=>({name,voiceURI:name,lang:'en-US'}))
 window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}}
 window.speechSynthesis.speak=m=>window.heard=m.voice.name""")
 p.goto('http://127.0.0.1:8080/?automatic=new')
 p.click('[data-board="0"]')
 p.click('[data-op=preview]')
 assert p.evaluate('heard')=='Enhanced Natural'
 p.select_option('#voice','Basic')
 p.reload()
 p.click('[data-op=preview]')
 assert p.evaluate('heard')=='Basic'
 print('Voice ranking, preview and persisted choice passed')
