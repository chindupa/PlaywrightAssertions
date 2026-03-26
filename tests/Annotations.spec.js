const{test,expect, chromium}=require('playwright/test')

/*test.only('test1',async({page})=>{
    console.log('This is test1')

})

//skip
test.skip('test2',async({page})=>{
    console.log('This is test2')

})

test('test3',async({page,browserName})=>{
    console.log('This is test3')
    if(browserName==='chromium')
    {
        test.skip()
    }
})
// fixme  

test('test4',async({page})=>{
    
    test.fixme()
    console.log('This is test4')

})

//fail

test('test5',async({page})=>{
    
    test.fail() //exp
    console.log('This is test5')
    expect(1).toBe(3)// If both expected and actual is failed, then only the test will pass

}) 

test('test6',async({page,browserName})=>{
    
    console.log('This is test6')

    if(browserName==='firefox')
    {
    test.fail() 
    }
    
    

}) 
*/
test('test7',async({page})=>{
    
    test.slow()
    await page.goto('https://www.demoblaze.com/')
    console.log('This is test7')
    

}) 