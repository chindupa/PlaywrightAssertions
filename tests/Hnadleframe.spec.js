const{test,expect}=require('playwright/test')
test('Alert with OK',async({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/')
    const allframes=await page.frames()
    console.log("Number of frames:",allframes.length)
    //const fname=await page.frame('name')//if name present
    const frame1=page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
    await frame1.fill("[name='mytext1']",'Hello')
    await page.waitForTimeout(5000)
})