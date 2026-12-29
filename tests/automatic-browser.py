from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 def page(w):
  p=b.new_page(viewport={'width':w,'height':850})
  p.on('pageerror',lambda e:print(e))
  p.set_default_timeout(15000)
  return p
 h=page(1280)
 h.goto(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8080/')
 h.click('#bible')
 h.get_by_text('Automatic Host',exact=True).click()
 h.get_by_text('Board 1',exact=True).click()
 h.wait_for_selector('#autoQR svg')
 phones=[page(375),page(390)]
 for i,p in enumerate(phones):
  p.goto(h.url)
  p.fill('input','Team '+str(i))
  p.click('form button')
  p.wait_for_selector('#auto .auto-buttons strong')
 h.click('[data-op=start]')
 h.wait_for_selector('.auto-board')
 for p in phones:p.wait_for_selector('.auto-board')
 q=next(p for p in phones if p.locator('[data-cell="0"]').is_enabled())
 q.click('[data-cell="0"]')
 h.wait_for_selector('[data-op=ready], #auto h2:has-text("Buzz now")')
 if h.locator('[data-op=ready]').count():h.click('[data-op=ready]')
 phones[0].click('#autoBuzz')
 phones[0].fill('input','What is daytime?')
 phones[0].click('form button')
 h.wait_for_selector('#auto a')
 print(h.locator('#auto').inner_text())
 phones[0].reload()
 phones[0].wait_for_selector('#auto a')
 assert '100' in phones[0].locator('.auto-buttons').inner_text()
 assert phones[0].evaluate('document.documentElement.scrollWidth<=innerWidth')
 b.close()
