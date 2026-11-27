import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import loginScenarios from '../data/loginData.json';

interface ValidUserAccount {
    scenarioName: string;
    username: string;
    password: string;
}

interface LoginData {
    validUsers: ValidUserAccount[];
}

const validLogin: LoginData = loginScenarios; 

test.describe('Auth SauceDemo ', () => {
    for(const user of validLogin.validUsers){
        test(`Scenario: ${user.scenarioName}`, async ({ page, baseURL }) => {
       const loginPage = new LoginPage(page);
        await loginPage.init();
        await loginPage.login(user.username, user.password);

        await expect(page).toHaveURL(`${baseURL}/inventory.html`);
        await expect(page.getByText('Products')).toBeVisible();
        console.log(`Login successful for scenario: ${user.scenarioName}`);
    });
    }
});


