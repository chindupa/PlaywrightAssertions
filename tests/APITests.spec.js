const{test,expect}=require('@playwright/test')

test("Get User", async({request})=>{// for api testing we use request fixture 

    const response=await request.get('https://jsonplaceholder.typicode.com/posts/1')
    console.log(await response.json())
    console.log(response.status());
    expect(response.status()).toBe(200)


})

test.only('Create Auth',async({request})=>{

    const authData={
                    "username":"admin",
                    "password":"password123"

                    }

    const req=await request.post("https://restful-booker.herokuapp.com/auth",{headers:{"Content-Type":"application/json"},data:authData})
    console.log(req.status())
    const jresp=await req.json()
    const authtoken=jresp.token
    console.log("token is "+authtoken)

})

/*test("Create User", async({reuest})=>{

})

test("Update User", async({reuest})=>{

})

test("Delete User", async({reuest})=>{

})*/