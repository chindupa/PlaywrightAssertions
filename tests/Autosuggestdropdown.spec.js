const{test,expect}=require('playwright/test')
test('mutiseldropdown',async({page})=>{

    await page.goto('https://www.cleartrip.com/')

    //handling popup
    const loginPopup=await page.locator('[data-testid = "loginPopup"]')
    
    const closeIcon=await page.locator('[data-testid = "closeIcon"]')
    if(await loginPopup.isVisible())
    {
        await closeIcon.click();
    }

    await page.getByPlaceholder('Where from?').fill('Del')
    await page.waitForSelector("//div[@class='mr-1 o-hidden']")
    const suggetions=await page.$$("//div[@class='mr-1 o-hidden']")

    for(let suggetion of suggetions)
    {
        const value=await suggetion.textContent()
        console.log(value);
        if(value.includes('New Delhi, IN - Indira Gandhi Airport (DEL)'))
        {
            await suggetion.click();
            break;
        }
    }
    await page.waitForTimeout(8000)
})