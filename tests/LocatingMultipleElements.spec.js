const{test,expect}=require('playwright/test');
test('LocateMultipleElements',async({page})=>{

    await page.goto('https://www.demoblaze.com/')
    //  const links=await page.$$('a');
    //  for(const link of links)
    //  {
    //     const linktext= await link.textContent();
    //     console.log(linktext)
    //  }
    //page.waitForSelector("//*[@id='tbodyid']/div[1]/div/div/h4/a")
    const products=await page.$$("//*[@id='tbodyid']/div[1]/div/div/h4/a");
    for(const product of products)
    {
        const productText=await product.textContent();
        console.log(productText)
    }

})