const {test,expect}=require('playwright/test')
test('uploadfiles',async({page})=>{
    await page.goto('https://filebin.net/')
    await page.waitForSelector('#fileField')
    await page.locator('#fileField').click()

    await page.locator('#fileField').setInputFiles('tests\UploadFiles\chndrsme.pdf')
    await page.waitForTimeout(5000)
})

test.only('uploadmultiplefiles',async({page})=>{

    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')
    await page.locator('#filesToUpload').setInputFiles(['tests/UploadFiles/chndrsme.pdf',
                                                        'tests/UploadFiles/CRsm.pdf'])
        
        await page.waitForTimeout(3000)                                               
    expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('chndrsme.pdf')
    expect(await page.locator('#fileList li:nth-child(2)')).toHaveText('CRsm.pdf')  
    await page.waitForTimeout(3000)

    //Removing files
    await page.locator('#filesToUpload').setInputFiles([])
    await page.waitForTimeout(3000)
    expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('No Files Selected')  
    await page.waitForTimeout(3000)
})                                                                                  
                                                                                       

