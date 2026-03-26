const{test,expect}=require('playwright/test')
test('Alert with OK',async({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/')
    const frame3=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})
    //await frame3.locator("//*[@id='id3']/div/input").fill('welcome')

    //nested frame

    const childframes=await frame3.childFrames()
    await childframes[0].locator("//*[@id='i9']/div[3]/div").check()

    await page.waitForTimeout(5000)
})