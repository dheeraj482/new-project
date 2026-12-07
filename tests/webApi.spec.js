import {test,expect,request} from "@playwright/test"
const LoginPayLoad={userEmail: "dheerajkr040@gmail.com", userPassword: "Sonu*2026"}

let token
test.beforeAll(async()=>{
const ApiContext =await request.newContext()
const loginresponse=await ApiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{data:LoginPayLoad})
expect(loginresponse.ok()).toBeTruthy();
const loginresponsejason=await loginresponse.json()
const token=loginresponsejason.token
console.log(token)
})
test("API Login", async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/client")
    await page.locator("input#userEmail").fill("dheerajkr040@gmail.com")
    await page.locator("input#userPassword").fill("Sonu*2026")
    await page.locator("input#login")
     ApiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{data:})

})