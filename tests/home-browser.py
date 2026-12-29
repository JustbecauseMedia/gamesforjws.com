from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    errors=[]
    page=browser.new_page()
    page.on('pageerror',lambda error: errors.append(str(error)))
    page.set_default_timeout(7000)
    page.goto(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8080/')
    page.wait_for_selector('#bible')
    for w in [1366,375,320,768]:
        page.set_viewport_size({'width':w,'height':850})
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),w
        assert page.locator('.game-card:visible').count()==3
    page.click('a[href="#games"]')
    for category in ['connection','trivia','laughs']:
        page.click(f'[data-filter="{category}"]')
        assert page.locator('.game-card:visible').count()==1
        assert page.locator('.game-card:visible').get_attribute('data-category')==category
    page.locator('[data-match]').first.press('Enter')
    assert page.locator('.game-card:visible').count()==3
    page.locator('[data-action="guide"]').first.click()
    page.click('#modal button')
    page.click('[data-action="cast"]')
    page.wait_for_selector('#connect-tv')
    page.keyboard.press('Escape')
    for selector in ['#bible','#people','#say-start']:
        page.click(selector)
        page.wait_for_selector('#app .back')
        assert not page.locator('gather-home').count()
        page.locator('#app .back').first.click()
        page.wait_for_selector('#bible')
    assert not errors,errors
    print('Homepage navigation, filters, match, guides and lobbies passed')
    browser.close()
