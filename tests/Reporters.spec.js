const{test,expect}=require ('@playwright/test')
test('test 1', async({page})=>{

    await page.goto('https://www.demoblaze.com/')
    await expect(page).toHaveTitle('STORE')
})
test('test 2', async({page})=>{

    await page.goto('https://demo.nopcommerce.com/')
    await expect(page).toHaveTitle('nopCommerce demo store. Home page title')
})