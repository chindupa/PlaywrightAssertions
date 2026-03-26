const {test,expect}=require('playwright/test')
test('doubleclick',async({page})=>{
    await page.goto('https://codepen.io/EpsilonDeltaCriterion/pen/jLoPgE')

    const washington=await page.locator('#box3')
    const us=await page.locator('#box101')

    await washington.dragTo(us)
    await page.waitForTimeout(5000)
})