const{test,expect}=require('playwright/test')
test.skip('Alert with OK',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    //enabling dialog window handler
    page.on('dialog',async dialog=>{

        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept();
    })
    await page.keyboard.press('PageDown')
    await page.click("//*[@id='alertBtn']")
    await page.waitForTimeout(5000)
});
test('Confirmation Dialog-Alert with OK and cancel',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    page.on('dialog',async dialog=>{

        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain('Press a button')
        await dialog.dismiss();
    })
    await page.keyboard.press('PageDown')
    await page.click("//*[@id='confirmBtn']")
    await expect(page.locator("//*[@id='demo']")).toHaveText('You pressed Cancel!')
    await page.waitForTimeout(5000)
})