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
 assert '/jeopardy/automatic/' in h.url and '?' not in h.url
 h.click('.tv-setup-button')
 h.click('#connect-tv')
 h.wait_for_selector('.tv-link')
 tv=page(1440)
 tv.goto(h.locator('.tv-link').get_attribute('href'))
 assert '/screen/' in tv.url and '?' not in tv.url
 tv.wait_for_selector('.auto-tv')
 assert tv.locator('.auto-tv .tile').count()==25
 assert tv.locator('.auto-tv .tile').first.inner_text()=='100'
 assert not tv.locator('.audience-launch,button:visible').count()
 h.keyboard.press('Escape')
 phones=[page(375),page(390)]
 for i,p in enumerate(phones):
  p.goto(h.url)
  p.fill('input','Team '+str(i))
  p.click('form button')
  p.wait_for_selector('#auto .auto-buttons strong')
 h.click('[data-op=start]')
 h.wait_for_selector('.auto-board')
 for p in phones:p.wait_for_selector('.auto-board')
 cell=h.locator('.auto-board > div').filter(has=h.get_by_text('Bible History',exact=True)).locator('button').first.get_attribute('data-cell')
 q=next(p for p in phones if p.locator(f'[data-cell="{cell}"]').is_enabled())
 tv.wait_for_selector('.auto-tv .active')
 assert tv.locator('.tile').last.bounding_box()['y'] < 850
 q.click(f'[data-cell="{cell}"]')
 h.wait_for_selector('[data-op=ready], #autoBuzzStatus')
 if h.locator('[data-op=ready]').count():h.click('[data-op=ready]')
 tv.wait_for_selector('.audience-clue h1')
 assert 'light' in tv.locator('.audience-clue h1').text_content()
 assert not tv.locator('.audience-reveal').count()
 for p in phones:p.wait_for_selector('#autoBuzz:enabled')
 phones[0].click('#autoBuzz')
 phones[0].fill('input','What is daytime?')
 phones[0].click('form button')
 h.wait_for_selector('#auto a')
 print(h.locator('#auto').inner_text())
 tv.wait_for_selector('.audience-reveal')
 assert tv.locator('.audience-reveal strong').text_content()=="Day"
 phones[0].reload()
 phones[0].wait_for_selector('#auto a')
 assert '100' in phones[0].locator('.auto-buttons').inner_text()
 assert phones[0].evaluate('document.documentElement.scrollWidth<=innerWidth')
 for screen in [phones[0],h,tv]:
  screen.click('.source-open')
  assert 'God called the light Day' in screen.locator('.passage-reader blockquote').text_content()
  assert screen.locator('.passage-reader a').get_attribute('href').endswith('#v=1:1:5')
 tv.wait_for_selector('.auto-tv')
 for screen in [phones[0],h,tv]:
  assert screen.locator('.passage-reader').is_visible()
  screen.click('.passage-reader button')
 b.close()

