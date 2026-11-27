import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { checkoutTestData } from '../data/checkoutData';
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

test.describe('Inventory & Cart Flow', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;

    test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.init();
    await loginPage.login(validLogin.validUsers[0].username, validLogin.validUsers[0].password);
    await inventoryPage.verifyPageLoaded();
    console.log('Logged in and navigated to Inventory Page');
  });

  test('User can add a single product to the cart', async () => {
    await inventoryPage.addProductToCart(checkoutTestData.products[0]);
    await inventoryPage.verifyCartItemCount(1);
    console.log('Single product added to cart successfully');
  });

  test('User can add multiple products to the cart', async () => {

    await inventoryPage.addMultipleProductsToCart(checkoutTestData.products);
    await inventoryPage.verifyCartItemCount(checkoutTestData.products.length);
    console.log('Multiple products added to cart successfully');
    });

});
