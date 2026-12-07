const {test}=require("playwright/test")
test("dialog",async({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
// await page.goto("https://www.google.com/")
// await page.goBack()
// await page.goForward()
await page.on("dialog",dialog=>dialog.accept())
await page.locator("#confirmbtn").click()
await page.locator("#mousehover").hover()




})