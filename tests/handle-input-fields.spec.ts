import{test, expect} from "@playwright/test";

test("Handle Input Fields", async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com");
    await page.getByRole("link", {name: "Admin"}).click();
    await page.getByRole('textbox').nth(1).fill('Prasannakumar');
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(page.locator('#app')).toContainText('No Records Found');
})