const{test,expect}=require('playwright/test')
test('table',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator('#productTable').scrollIntoViewIfNeeded()
    const table=await page.locator('#productTable')
    const column=await table.locator('thead tr th')
    console.log('Number of columns:',await column.count())
    expect(await column.count()).toBe(4)

    const row=await table.locator('tbody tr')
    console.log('Number of rows:',await row.count())
    expect(await row.count()).toBe(5)

    
    /*const matchedRow=row.filter({
        has: page.locator('td'),
        hasText:'Laptop'
    })*/
    
    
    
    async function selectProduct(rows,page,name)
    {
        const matchedRow=row.filter({
        has: page.locator('td'),
        hasText: name
    })
    await matchedRow.locator('input').check()
    }
    await selectProduct(row,page,'Laptop');
    await selectProduct(row,page,'Tablet');
    
    await page.waitForTimeout(5000)
})