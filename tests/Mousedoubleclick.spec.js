const {test,expect}=require('playwright/test')
test('doubleclick',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const btnCopy=await page.locator('//*[@id="HTML10"]/div[1]/button')
    await btnCopy.dblclick()

    const f2=await page.locator('#field2')
    await expect(f2).toHaveValue('Hello World!')

    await page.waitForTimeout(5000)
})