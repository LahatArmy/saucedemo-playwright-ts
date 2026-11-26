import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import loginScenarios from '../data/loginData.json';

interface LoginTestCase {
    scenarioName: string;
    username: string;
    password: string;
    isSuccess: boolean;
    expectedErrorMessage: string;
}

const testCases: LoginTestCase[] = loginScenarios;

test.describe('Login Scenarios from JSON Data', () => {

    for (const testCase of testCases) {
        test(`Scenario: ${testCase.scenarioName}`, async ({ page }) => {
            const loginPage = new LoginPage(page);
            await loginPage.init();
            await loginPage.login(testCase.username, testCase.password);

            if(testCase.isSuccess){
                await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
                await expect(page.getByText('Products')).toBeVisible();
                console.log(`Login successful for scenario: ${testCase.scenarioName}`);
            } else {
                await expect(page).toHaveURL('https://www.saucedemo.com');
                await loginPage.verifyErrorMessage(testCase.expectedErrorMessage);
                console.log(`Login failed for scenario: ${testCase.scenarioName} with expected error message: ${testCase.expectedErrorMessage}`);
            }
        });
    }
});