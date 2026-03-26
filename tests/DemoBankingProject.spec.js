const {test,expect}=require('@playwright/test')
test('Banking Application', async({page})=>{
    await page.goto('https://bakkappan.github.io/Testers-Talk-Practice-Site/index.html');
    await page.getByPlaceholder('Username').fill('TestersTalk');
    await page.getByPlaceholder('Password').fill('TestersTalk');
    await page.locator('#appName').selectOption('Banking');
    await page.locator('//*[@id="loginDiv"]/div/button').click();
    //await page.waitForTimeout(10000);
    await expect(page).toHaveURL('https://bakkappan.github.io/Testers-Talk-Practice-Site/Banking-Project-Demo.html');
    await expect(page.locator('//html/body/div[3]/div[1]/p')).toHaveText('Welcome to the Testers Talk Banking Application')
    
    //Quick Transaction
    await page.locator('//*[@id="transfers-tab"]/div/div/div[1]/nav/a[2]').click();
    await page.locator('id=transactionType').selectOption('Transfer')
    await page.getByPlaceholder('Enter amount').fill('500')
    await page.getByPlaceholder('Enter account number').fill('546789567')
    await page.getByPlaceholder('Transaction description').fill('Test')
    await page.locator('//*[@id="transactions-section"]/div/button').click();
    await page.locator('//*[@id="confirmation-section"]/div/div[2]/button[2]').click()
    //await page.waitForTimeout(8000);

    //Successful Transaction 
    const refNumber=await page.locator('id=successReference').textContent()
    await console.log('Ref number '+refNumber)
    await page.locator('//*[@id="success-section"]/div/div[2]/button[2]').click()
    const expRefnum=await page.locator('//*[@id="transactionHistory"]/div[1]/div[1]/small[2]').textContent()
    await console.log('Ex Ref number '+expRefnum)
    await expect(page.locator('//*[@id="transactionHistory"]/div[1]/div[1]/small[2]')).toContainText(refNumber)
    //await page.waitForTimeout(5000);
})