import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';

interface UserAccount {
  username: string;
  password: string;
}

test.describe('Auth SauceDemo ', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.init();
    });

    test('Login with valid credentials', async ({ page }) => {
        const standardUser: UserAccount = {
            username: 'standard_user',
            password: 'secret_sauce'
        };

        await loginPage.login(standardUser.username, standardUser.password);

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.getByText('Products')).toBeVisible();

        console.log('Login successful with valid credentials');
    });

    test('Login with invalid credentials', async ({ page }) => {
        const invalidUser: UserAccount = {
            username: 'standard_user',
            password: 'invalid_password'
        };

        await loginPage.login(invalidUser.username, invalidUser.password);
        await loginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');

    });

});

