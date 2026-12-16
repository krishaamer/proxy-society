import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
const browser = await chromium.launch(process.env.CHROME_BIN ? {executablePath:process.env.CHROME_BIN} : {})
try {
  const page = await browser.newPage({viewport:{width:320,height:740}})
  await page.route('https://study.test/agent-check.html', route=>route.fulfill({path:'public/agent-check.html',contentType:'text/html'}))
  for (const arm of [0,1]) for (const price of [0,1]) for (const choice of [0,1,2]) {
    await page.goto('https://study.test/agent-check.html')
    await page.evaluate(bits=>{crypto.getRandomValues=()=>[bits.shift()]},[arm,price])
    await page.click('#begin')
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=320))
    await page.locator('button').nth(choice).click()
    assert.ok(await page.locator('#return a').isVisible())
    const download=page.waitForEvent('download')
    await page.locator('button').first().click()
    const result=JSON.parse(await readFile(await (await download).path(),'utf8'))
    assert.equal(result.feeEUR,[1,5][price])
    assert.equal(result.arm,'AB'[arm])
    assert.equal(result.choice,['accept','decline','skip'][choice])
    await page.locator('button').last().click()
    await page.waitForSelector('#begin')
  }
} finally { await browser.close() }
