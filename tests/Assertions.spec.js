const{test,expect}=require('playwright/test')
test('Assertions',async({page})=>{
    await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2F')
    await expect(page).toHaveURL('https://demo.nopcommerce.com/register?returnUrl=%2F');
    await expect(page).toHaveTitle('nopCommerce demo store. Register');

    const logoElement=await page.getByAltText('nopCommerce demo store')
    await expect(logoElement).toBeVisible()

    const searchStorebox=await page.locator('#small-searchterms')
    await expect(searchStorebox).toBeEnabled()

    const maleRadioButton= await page.locator('#gender-male')
    await maleRadioButton.click()
    await expect(maleRadioButton).toBeChecked()

    const newsletterCheckbox=await page.locator('#NewsLetterSubscriptions_0__IsActive')
    await expect(newsletterCheckbox).toBeChecked()

    const regButton=await page.locator('#register-button')
    await expect(regButton).toHaveAttribute('type','submit')

    await expect(await page.locator('.page-title h1')).toHaveText('Register')

    await expect(await page.locator('.page-title h1')).toContainText('Reg')

    const emailInput=await page.locator('#Email')
    await emailInput.fill('abcd')
    await expect(emailInput).toHaveValue('abcd')


})