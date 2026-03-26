const{test,expect}=require('playwright/test')
test('mutiseldropdown',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForSelector('.btn btn-primary btn-lg mt-5')
    await page.locator('.btn btn-primary btn-lg mt-5').click()

    await page.locator('.mt-3 d-block ps-5 pe-5 pt-2 pb-2 bold btn btn-purple').setInputFiles('tests\UploadFiles\chndrsme.pdf')
    await page.waitForTimeout(5000)
    
})