const{test,expect}=require('playwright/test')
test('Mousehover',async({page})=>{

    await page.goto('https://www.demoblaze.com/')

    const home=await page.locator('//*[@id="navbarExample"]/ul/li[1]/a')

    await home.click({home:'right'})
    await page.waitForTimeout(5000)
})