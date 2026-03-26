const{test,expect}=require('playwright/test')

test.beforeAll(async()=>{

    console.log('This is before all hooks..')
})
test.afterAll(async()=>{

    console.log('This is after all hooks..')
})
test.beforeEach(async()=>{

    console.log('This is beforeEach hooks..')
})
test.afterEach(async()=>{

    console.log('This is afterEach hooks..')
})

test.describe('Group 1',()=>{
test('Test1',async({page})=>{

    console.log("this is test 1")
})

test('Test2',async({page})=>{

    console.log("this is test 2")
})
})

test.describe('Group 2',()=>{
test('Test3',async({page})=>{

    console.log("this is test 3")
})

test('Test4',async({page})=>{

    console.log("this is test 4")
})
})