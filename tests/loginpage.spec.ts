import {test, expect } from "@playwright/test"
test("open banking website", async  ({page}) => {
    await page.goto('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/customer')
    
     // Manager Login

  await page.getByRole('button',{name: 'Bank Manager Login' }).click();

  await expect(page).toHaveURL(/ manager/);

  // Add Customer
  await page.locator('button:has-text("Add Customer")').click();

  await page.locator('input[placeholder="First Name"]').fill('Sujal');
  await page.locator('input[placeholder="Last Name"]').fill('Katkar');
  await page.locator('input[placeholder="Post Code"]').fill('415001');

  page.once('dialog', async dialog => {
    console.log(dialog.message());
    await dialog.accept();
  });

  await page.locator('button[type="submit"]').click();

})     