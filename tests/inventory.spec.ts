import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Inventory & Cart Flow', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;

    test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.init();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.verifyPageLoaded();
    console.log('Logged in and navigated to Inventory Page');
  });

  test('User can add a single product to the cart', async () => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.verifyCartItemCount(1);
    console.log('Single product added to cart successfully');
  });

  test('User can add multiple products to the cart', async () => {
    const productsToBuy: string[] = [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt'
    ];

    await inventoryPage.addMultipleProductsToCart(productsToBuy);
    await inventoryPage.verifyCartItemCount(productsToBuy.length);
    console.log('Multiple products added to cart successfully');
    });

});
