const{test,expect}=require('playwright/test')
test('Mousehover',async({page})=>{

    await page.goto('https://www.demoblaze.com/')
    

    const home=await page.locator('//*[@id="navbarExample"]/ul/li[1]/a')
    const contact=await page.locator('//*[@id="navbarExample"]/ul/li[2]/a')

    //mouse hover

    await home.hover();
    await contact.hover();
    await page.waitForTimeout(5000)
})