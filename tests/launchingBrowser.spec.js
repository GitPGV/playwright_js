import{test,expect} from '@playwright/test'

test("launching browser", async({page})=>{

await page.goto("https://www.google.com/")

await page.getByTitle('Search').fill("rajini");
await page.waitForTimeout(3000)
await page.keyboard.press('Enter');

await page.getByTitle('Search').press('Enter');

//await page.waitForTimeout(3000)


})