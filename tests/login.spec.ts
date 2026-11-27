import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import loginScenarios from '../data/loginData.json';

interface ValidLoginTestCase {
    scenarioName: string;
    username: string;
    password: string;
}

interface InvalidLoginTestCase {
    scenarioName: string;
    username: string;
    password: string;
    expectedErrorMessage: string;
}

interface LoginData {
    validUsers: ValidLoginTestCase[];
    invalidUsers: InvalidLoginTestCase[];
}

const testData: LoginData = loginScenarios;

test.describe('Login Scenarios from JSON Data', () => {

    for (const user of testData.validUsers){
        test(`Scenario: ${user.scenarioName}`, async ({ page, baseURL }) => {
            const loginPage = new LoginPage(page);
            await loginPage.init();
            await loginPage.login(user.username, user.password);

            await expect(page).toHaveURL(`${baseURL}/inventory.html`);
            await expect(page.getByText('Products')).toBeVisible();
            console.log(`Login successful for scenario: ${user.scenarioName}`);

        });
    }

    for (const user of testData.invalidUsers){
        test(`Scenario: ${user.scenarioName}`, async ({ page, baseURL }) => {
            const loginPage = new LoginPage(page);
            await loginPage.init();
            await loginPage.login(user.username, user.password);

            await expect(page).toHaveURL(`${baseURL}/`);
            await loginPage.verifyErrorMessage(user.expectedErrorMessage);
            console.log(`Login failed for scenario: ${user.scenarioName} with expected error message: ${user.expectedErrorMessage}`);
            });
    }
});