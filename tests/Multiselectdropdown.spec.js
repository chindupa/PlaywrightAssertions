const{test,expect}=require('playwright/test')
test('mutiseldropdown',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.keyboard.press('PageDown');
    await page.selectOption('#colors',['Blue','Red','Yellow'])

    //assertions
    //check number of options in dropdown
    const options=await page.locator('#colors option')
    await expect(options).toHaveCount(7);
    await page.waitForTimeout(5000)
})