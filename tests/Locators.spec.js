import {test,expect} from '@playwright/test'

test ('Locators', async({page})=>{

    await page.goto("https://www.demoblaze.com/")   

    await page.click('id=login2')

    await page.fill('#loginusername','pavanol')

    await page.fill("input[id='loginpassword']",'test@123')

    await page.click("//*[@id='logInModal']/div/div/div[3]/button[2]")

    const logoulink=await page.locator("//*[@id='logout2']")

    await expect(logoulink).toBeVisible();

    console.log("success")



}
)