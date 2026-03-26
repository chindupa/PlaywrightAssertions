const{test,expect}=require('playwright/test')
test('Date oicker',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#datepicker').scrollIntoViewIfNeeded();
    //await page.locator('#datepicker').fill('02/26/2026')

    const year="2026"
    const month="March"
    const date="10"

    await page.click('#datepicker')

    while(true)
    {
        const currentYear=await page.locator('.ui-datepicker-year').textContent()
        const currentMonth=await page.locator('.ui-datepicker-month').textContent()

        if(currentYear==year&&currentMonth==month)
        {
            break;
        }
        await page.locator('[title="Next"]').click() //next

        
    }
    await page.click(`//a[@class='ui-state-default'][text()='${date}']`)

    await page.waitForTimeout(5000)

})