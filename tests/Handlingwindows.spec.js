const{test,expect,chromium}=require('@playwright/test')
test('Handle/pages or windows',async()=>{

    const browser=await chromium.launch();
    const content=await browser.newContext();
    const page1= await content.newPage()
    const page2= await content.newPage()

    const allPages=content.pages()
    console.log("Number of pages created:",allPages.length)

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page1).toHaveTitle('OrangeHRM')

    await page2.goto('https://www.orangehrm.com/')
    await expect(page2).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM')
})

test.only('Handle/multiple pages or windows',async()=>{

    const browser=await chromium.launch();
    const content=await browser.newContext();
    const page1= await content.newPage()

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page1).toHaveTitle('OrangeHRM')

    const pagePromise=content.waitForEvent('page')
    await page1.locator('//*[@id="app"]/div[1]/div/div[1]/div/div[2]/div[3]/div[2]/p[2]/a').click()
    const newPage=await pagePromise;

    await expect(newPage).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM')
    await page1.waitForTimeout(3000);
    await newPage.waitForTimeout(3000);
    await browser.close();


})