const{test,expect}=require('playwright/test')
test("softassertion", async({page})=>{
    
    await page.goto('https://www.demoblaze.com/')

    //hard assertions

   /* await expect(page).toHaveTitle('Store123')
    await expect(page).toHaveURL('https://www.demoblaze.com/')
    await expect(page.locator('.navbar-brand')).toBeVisible()*/

    //soft assertions

    await expect.soft(page).toHaveTitle('Store123')
    await expect.soft(page).toHaveURL('https://www.demoblaze.com/')
    await expect.soft(page.locator('.navbar-brand')).toBeVisible()
})