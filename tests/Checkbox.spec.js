const {test,expect}=require('playwright/test')
test("checkbox",async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.locator("//input[@id='monday' and @type='checkbox']").check();
    await expect(await page.locator("//input[@id='monday' and @type='checkbox']")).toBeChecked()
    await expect(await page.locator("//input[@id='monday' and @type='checkbox']").isChecked()).toBeTruthy()
    await expect(await page.locator("//input[@id='sunday' and @type='checkbox']").isChecked()).toBeFalsy()

    const checkboxLocator=[
                            "//input[@id='monday' and @type='checkbox']",
                            "//input[@id='sunday' and @type='checkbox']",
                            "//input[@id='saturday' and @type='checkbox']"

                        ]
    for(const locator of checkboxLocator) // selct multiple checkboxes
    {
       await page.locator(locator).check();
    }

     for(const locator of checkboxLocator) // unselct multiple checkboxes which are already selcted
    {
        if(await page.locator(locator).isChecked())
        {
        await page.locator(locator).uncheck();
        }
    }

    await page.waitForTimeout(5000)

})