const {test,expect}=require('playwright/test')
test('page screenshot',async({page})=>{

    await page.goto('https://demo.opencart.com/');
    await page.screenshot({path:'tests/Screansht/'+Date.now()+'Homepage'})
})

test('full page screenshot',async({page})=>{

    await page.goto('https://demo.opencart.com/');
    await page.screenshot({path:'tests/Screansht/'+Date.now()+'Fullpage.png',fullPage:true})
})

test.only('element screenshot',async({page})=>{

    await page.goto('https://demo.opencart.com/');
    await page.locator("//*[@id='content']/div[2]/div[1]").screenshot({path:'tests/Screansht/'+Date.now()+'macbook.png'})
})