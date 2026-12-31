from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for mobile in [False,True]:
  ctx=browser.new_context(viewport={'width':390 if mobile else 1280,'height':844 if mobile else 800},is_mobile=mobile,has_touch=mobile)
  page=ctx.new_page()
  errors=[]
  page.on('pageerror',lambda e: errors.append(str(e)))
  page.goto((Path(__file__).resolve().parent.parent/'index.html').as_uri())
  page.evaluate("addOpenItem55('Test catering', '18.00')")
  page.evaluate("openQuantity39(db.cart[0].id)")
  field=page.locator('#qtyDisplay39')
  assert field.evaluate('(e)=>[e.value,e.selectionStart,e.selectionEnd]')==['1',0,1]
  def key(k,selector='.qty-keys39'):
   b=page.locator(selector+' button').get_by_text(k,exact=True)
   b.tap() if mobile else b.click()
  key('5');assert field.input_value()=='5'
  key('2');assert field.input_value()=='52'
  field.tap() if mobile else field.click()
  assert field.evaluate('(e)=>[e.selectionStart,e.selectionEnd]')==[0,2]
  key('3');key('0');assert field.input_value()=='30'
  key('⌫');assert field.input_value()=='3'
  field.click();page.keyboard.type('15');assert field.input_value()=='15'
  page.locator('#confirm').click();assert page.evaluate('db.cart[0].qty')==15
  page.evaluate("openQuantity39(db.cart[0].id)");key('9');page.keyboard.press('Escape')
  assert page.evaluate('db.cart[0].qty')==15 and not page.locator('#modal').evaluate('(e)=>e.open')
  page.evaluate('cashPayment()')
  cash=page.locator('#received')
  key('2','.cash-keys');key('5','.cash-keys');assert cash.input_value()=='25'
  cash.tap() if mobile else cash.click()
  assert cash.evaluate('(e)=>[e.selectionStart,e.selectionEnd]')==[0,2]
  key('9','.cash-keys');key('.','.cash-keys');key('5','.cash-keys');assert cash.input_value()=='9.5'
  page.keyboard.press('Escape')
  assert not errors,errors
  print('PASS: Chromium '+('mobile touch viewport' if mobile else 'desktop')+' actual quantity and cash dialog selection, replacement, append, keyboard, commit and Escape')
  ctx.close()
 browser.close()
