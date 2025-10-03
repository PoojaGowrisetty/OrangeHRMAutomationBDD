import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import {test} from '../fixtures/fixtures';
import 'dotenv/config'; 


const { Given, When, Then } = createBdd(test);

Given('the user is on the login page', async ({basePage}) => {
    console.log('Base URL:', process.env.BASE_URL);
    console.log('Username:', process.env.APP_USER_NAME);
    console.log('Password:', process.env.APP_PASSWORD);
    await basePage.navigate(); 
});

When('the user enters valid credentials', async ({loginPage}) => {
  await loginPage.enterUsername(process.env.APP_USER_NAME);
  await loginPage.enterPassword(process.env.APP_PASSWORD); 
   
});

Then('the user should be redirected to the dashboard', async ({ page }) => {
    await expect(page).toHaveURL(new URL('dashboard/index', process.env.BASE_URL).toString());
    await expect(page).toHaveTitle('OrangeHRM');
});

When('clicks the login button', async ({ loginPage }) => {
    await loginPage.clickLogin();
});

When('the user enters invalid credentials', async ({loginPage}) => {
   await loginPage.enterUsername('Test');
   await loginPage.enterPassword('password');
  
});

Then('an error message should be displayed', async ({loginPage}) => {
     const errorMessage = await loginPage.getErrorMessage();
     expect(errorMessage).toBe("Invalid credentials");
});

Given('I am logged in as an admin user', async function () {
  // Implement login logic here, for example:
    await this.basePage.navigate();
    await this.loginPage.enterUsername(process.env.APP_USER_NAME);
    await this.loginPage.enterPassword(process.env.APP_PASSWORD);
    await this.loginPage.clickLogin();
    await expect(this.page).toHaveURL(new URL('dashboard/index', process.env.BASE_URL).toString());
    await expect(this.page).toHaveTitle('OrangeHRM');
});


