const{test,expect}=require('playwright/test')
test("radiobutton",async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    // multiple ways to select options from drop down
    await page.locator("#country").selectOption({label:'india'});
    await page.locator("#country").selectOption('india');
    await page.locator("#country").selectOption(value='uk');
    await page.locator("#country").selectOption(index=1);

    await page.waitForTimeout(5000)
    
})